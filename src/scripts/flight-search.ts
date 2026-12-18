/**
 * Flight search panel on the flight results page (FlightSearch.astro): round trip, one way or multi-city.
 * "Change search" in the summary opens it under the summary; it starts from the search in the address and sends
 * the new one to the same page. Multi-city keeps 2 to 4 flights; a new flight starts where the last one landed,
 * a few days later (Skyscanner, Google Flights). Nothing is booked here.
 */
import { checkLegs, formatLegs, parseLegs, type Leg, type LegIssue } from '../lib/multi-city'
import { isoDay, parseDay } from '../lib/day-price'
import { dateLocale } from '../lib/date-locale'

type Trip = 'round' | 'oneway' | 'multi'
type Cfg = {
  intl: string
  max: number
  min: number
  gap: number
  days: number
  w: Record<'flightN' | 'remove' | 'errTo' | 'errSame' | 'errDate' | 'errOrder' | 'errReturn' | 'fix' | 'added' | 'removed', string>
}

const DAY = 86_400_000
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '')
const addDays = (iso: string, n: number) => isoDay(new Date((parseDay(iso) ?? new Date()).getTime() + n * DAY))

export function initFlightSearch() {
  const root = document.querySelector<HTMLElement>('[data-fsearch]')
  if (!root) return
  const cfg = JSON.parse(root.dataset.fsearch!) as Cfg
  const form = root.querySelector<HTMLFormElement>('[data-fs-form]')!
  const legsEl = root.querySelector<HTMLOListElement>('[data-fs-legs]')!
  const tpl = root.querySelector<HTMLTemplateElement>('template[data-fs-leg]')!
  const more = root.querySelector<HTMLElement>('[data-fs-more]')!
  const addBtn = root.querySelector<HTMLButtonElement>('[data-fs-add]')!
  const err = root.querySelector<HTMLElement>('[data-fs-err]')!
  const live = root.querySelector<HTMLElement>('[data-fs-live]')!
  const radios = [...root.querySelectorAll<HTMLInputElement>('[data-fs-trip]')]
  const openers = [...document.querySelectorAll<HTMLButtonElement>('[data-fs-open]')]
  const nf = new Intl.NumberFormat(cfg.intl)
  const longDay = new Intl.DateTimeFormat(dateLocale(cfg.intl), { day: 'numeric', month: 'long', year: 'numeric' })
  const say = (text: string) => {
    live.textContent = ''
    window.setTimeout(() => (live.textContent = text), 50)
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const min = isoDay(today)
  const max = isoDay(new Date(today.getTime() + cfg.days * DAY))

  /* ── State, from the address ── */
  let trip: Trip = 'round'
  let legs: Leg[] = []
  let ret = ''
  const fromUrl = () => {
    const q = new URLSearchParams(location.search)
    const multi = q.get('trip') === 'multi' ? parseLegs(q.get('legs'), cfg.max) : []
    if (multi.length >= cfg.min) {
      trip = 'multi'
      legs = multi
      ret = ''
      return
    }
    const [d1, d2] = (q.get('dates') ?? '').split('_')
    const start = parseDay(d1) && d1 >= min ? d1 : addDays(min, 7)
    trip = q.get('trip') === 'oneway' || (!!d1 && !d2) ? 'oneway' : 'round'
    legs = [{ from: q.get('from') || 'BGW', to: q.get('to') || 'IST', date: start }]
    ret = parseDay(d2) && d2 > start ? d2 : addDays(start, 7)
  }

  /* ── Drawing the flights ── */
  const n = (i: number) => nf.format(i + 1)
  const rowOf = (i: number) => legsEl.children[i] as HTMLLIElement | undefined
  const draw = () => {
    radios.forEach((r) => (r.checked = r.value === trip))
    const multi = trip === 'multi'
    legsEl.replaceChildren()
    legs.forEach((leg, i) => {
      const li = tpl.content.firstElementChild!.cloneNode(true) as HTMLLIElement
      const msgId = `${root.id}-msg-${i}`
      li.querySelector<HTMLElement>('[data-fs-n]')!.textContent = multi ? fill(cfg.w.flightN, { n: n(i) }) : ''
      li.querySelector<HTMLElement>('legend')!.classList.toggle('sr-only', !multi)
      const rm = li.querySelector<HTMLButtonElement>('[data-fs-remove]')!
      rm.hidden = !multi || legs.length <= cfg.min
      rm.setAttribute('aria-label', fill(cfg.w.remove, { n: n(i) }))
      const from = li.querySelector<HTMLSelectElement>('[data-fs-from]')!
      const to = li.querySelector<HTMLSelectElement>('[data-fs-to]')!
      const date = li.querySelector<HTMLInputElement>('[data-fs-date]')!
      const back = li.querySelector<HTMLInputElement>('[data-fs-ret]')!
      const label = li.querySelector<HTMLElement>('[data-fs-date-l]')!
      from.value = leg.from
      to.value = leg.to
      // A code the list doesn't have (an old link) falls back to the first airport, or to "Choose".
      if (from.value !== leg.from) from.selectedIndex = 0
      leg.from = from.value
      leg.to = to.value
      date.value = leg.date
      date.min = multi && i > 0 && legs[i - 1].date ? legs[i - 1].date : min
      date.max = max
      label.textContent = trip === 'round' ? label.dataset.round! : label.dataset.one!
      li.querySelector<HTMLElement>('[data-fs-ret-wrap]')!.hidden = trip !== 'round'
      back.value = ret
      back.min = leg.date || min
      back.max = max
      li.querySelector<HTMLElement>('[data-fs-msg]')!.id = msgId
      for (const field of [from, to, date, back]) {
        field.removeAttribute('aria-invalid')
        field.removeAttribute('aria-describedby')
      }
      from.addEventListener('change', () => (legs[i].from = from.value))
      to.addEventListener('change', () => {
        legs[i].to = to.value
        // The next flight usually leaves from where this one lands.
        const next = legs[i + 1]
        if (multi && next && !next.from) next.from = to.value
      })
      date.addEventListener('change', () => {
        legs[i].date = date.value
        const later = rowOf(i + 1)?.querySelector<HTMLInputElement>('[data-fs-date]')
        if (later) later.min = date.value || min
        back.min = date.value || min
      })
      back.addEventListener('change', () => (ret = back.value))
      li.querySelector('[data-fs-swap]')!.addEventListener('click', () => {
        if (!to.value) return
        ;[legs[i].from, legs[i].to] = [to.value, from.value]
        from.value = legs[i].from
        to.value = legs[i].to
      })
      rm.addEventListener('click', () => {
        legs.splice(i, 1)
        draw()
        say(fill(cfg.w.removed, { n: n(i) }))
        // Keep the keyboard nearby: the same row's remove button, else the one before, else Add.
        const near = rowOf(Math.min(i, legs.length - 1))?.querySelector<HTMLButtonElement>('[data-fs-remove]:not([hidden])')
        ;(near ?? addBtn).focus()
      })
      legsEl.append(li)
    })
    more.hidden = !multi
    addBtn.disabled = legs.length >= cfg.max
    addBtn.hidden = legs.length >= cfg.max
    err.textContent = ''
  }

  /* ── Trip type ── */
  for (const r of radios) {
    r.addEventListener('change', () => {
      const next = r.value as Trip
      if (next === trip) return
      const first = legs[0]
      if (next === 'multi') {
        // Round trip to multi-city: the way back becomes flight 2 (Google Flights).
        legs = [first, { from: first.to, to: trip === 'round' ? first.from : '', date: trip === 'round' && ret ? ret : addDays(first.date, cfg.gap) }]
      } else {
        legs = [first]
        if (trip === 'multi') ret = legs[0].date ? addDays(legs[0].date, 7) : ''
      }
      trip = next
      draw()
    })
  }
  addBtn.addEventListener('click', () => {
    if (legs.length >= cfg.max) return
    const last = legs[legs.length - 1]
    legs.push({ from: last.to || last.from, to: '', date: last.date ? addDays(last.date, cfg.gap) : '' })
    draw()
    say(fill(cfg.w.added, { n: n(legs.length - 1) }))
    rowOf(legs.length - 1)?.querySelector<HTMLSelectElement>('[data-fs-to]')?.focus()
  })

  /* ── Check and send ── */
  const message = (issue: LegIssue, i: number) =>
    issue === 'to' ? cfg.w.errTo : issue === 'same' ? cfg.w.errSame : issue === 'order' ? fill(cfg.w.errOrder, { n: n(i - 1) }) : fill(cfg.w.errDate, { date: longDay.format(parseDay(max)!) })
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const issues: (LegIssue | 'ret' | null)[] = checkLegs(legs, min, max)
    if (trip === 'round' && !issues[0] && (!ret || ret < legs[0].date || ret > max)) issues[0] = 'ret'
    let firstBad: HTMLElement | null = null
    issues.forEach((issue, i) => {
      const li = rowOf(i)!
      const msg = li.querySelector<HTMLElement>('[data-fs-msg]')!
      const field =
        issue === 'to' || issue === 'same'
          ? li.querySelector<HTMLElement>('[data-fs-to]')
          : issue === 'ret'
            ? li.querySelector<HTMLElement>('[data-fs-ret]')
            : issue
              ? li.querySelector<HTMLElement>('[data-fs-date]')
              : null
      li.querySelectorAll('select, input').forEach((el) => {
        el.removeAttribute('aria-invalid')
        el.removeAttribute('aria-describedby')
      })
      msg.textContent = !issue ? '' : issue === 'ret' ? cfg.w.errReturn : message(issue, i)
      if (field) {
        field.setAttribute('aria-invalid', 'true')
        field.setAttribute('aria-describedby', msg.id)
        firstBad ??= field
      }
    })
    if (firstBad) {
      err.textContent = cfg.w.fix
      ;(firstBad as HTMLElement).focus()
      return
    }
    const q = new URLSearchParams(location.search)
    const first = legs[0]
    q.set('from', first.from)
    q.set('to', first.to)
    q.set('trip', trip)
    if (trip === 'multi') {
      q.set('legs', formatLegs(legs))
      q.set('dates', first.date)
    } else {
      q.delete('legs')
      q.set('dates', trip === 'round' ? `${first.date}_${ret}` : first.date)
    }
    location.assign(`${location.pathname}?${q}`)
  })

  /* ── Open and close ── */
  let back: HTMLElement | null = null
  const open = (on: boolean, from?: HTMLElement) => {
    if (on === !root.hidden) return
    if (on) {
      back = from ?? null
      fromUrl()
      draw()
    }
    root.hidden = !on
    openers.forEach((b) => b.setAttribute('aria-expanded', String(on)))
    if (on) (radios.find((r) => r.checked) ?? radios[0])?.focus({ preventScroll: true })
    else (back ?? openers[0])?.focus({ preventScroll: true })
  }
  openers.forEach((b) => b.addEventListener('click', () => open(!!root.hidden, b)))
  root.querySelector('[data-fs-close]')!.addEventListener('click', () => open(false))
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      open(false)
    }
  })
}
