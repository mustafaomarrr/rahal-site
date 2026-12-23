/**
 * Flexible dates for the flights and hotels results pages.
 * 1. Date strip: every day from today to about 11 months ahead, each with its demo price and a small price
 *    bar (a quick price graph). Swipe on phones, drag with a mouse (drag-scroll.ts), or use the arrows.
 *    Tapping a day moves the trip to it and keeps its length. A round trip or a hotel stay shows as a band.
 * 2. Price calendar: the full calendar with a price under every day, for picking any start and end date.
 *    Two months side by side from tablets up, a scrolling year in a bottom sheet on phones. It stays open
 *    until Done (or close / Esc, which keep the old dates).
 * Patterns: Kiwi and Expedia date strips, Google Flights price calendar, Kayak price graph.
 */
import { ICONS } from '../lib/icons'
import { dateLocale } from '../lib/date-locale'
import { dayFactor, isoDay, parseDay, round1000 } from '../lib/day-price'
import { leadCells, pageWeekStart, weekColumn, weekdayNames } from '../lib/calendar'
import { listSep } from '../lib/sr-join'

export type DatesLabels = {
  title: string
  legend: string
  done: string
  close: string
  a: string
  b: string
  pickB: string
  round?: string
  oneway?: string
  cheapest: string
  low: string
  prevMonth: string
  nextMonth: string
}
export type DatesOpts = {
  kind: 'flights' | 'hotels'
  intl: string
  seed: string
  /** Cheapest base price (per person, or per night). */
  base: number
  start: Date
  end: Date | null
  oneway: boolean
  labels: DatesLabels
  onChange: (start: Date, end: Date | null, oneway: boolean) => void
}

const DAY = 86_400_000
const SPAN = 330
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const diffDays = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY)
const svg = (name: keyof typeof ICONS, cls = 'size-5') => `<svg viewBox="0 0 256 256" class="${cls}" fill="currentColor" aria-hidden="true"><path d="${ICONS[name].d}"/></svg>`
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const wide = matchMedia('(min-width: 48rem)')

export function initDates(root: HTMLElement, o: DatesOpts) {
  // No strip on the page (flight results): the strip is built off-page and only the calendar shows.
  const track = root.querySelector<HTMLElement>('[data-rail-track]') ?? document.createElement('div')
  const monthOut = root.querySelector<HTMLElement>('[data-rail-month]')
  const cheapBtn = root.querySelector<HTMLButtonElement>('[data-rail-cheap]')
  const loc = dateLocale(o.intl)
  const fWd = new Intl.DateTimeFormat(loc, { weekday: 'short' })
  const fWdN = new Intl.DateTimeFormat(loc, { weekday: 'narrow' })
  const fMonth = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric' })
  const fMonthOnly = new Intl.DateTimeFormat(loc, { month: 'long' })
  const fShort = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short' })
  const fFull = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long' })
  const nf = new Intl.NumberFormat(o.intl)
  const compact = new Intl.NumberFormat(o.intl, { notation: 'compact', maximumFractionDigits: 0 })
  const weekStart = pageWeekStart()
  const sep = listSep()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  let start = o.start
  let end = o.end
  let oneway = o.oneway
  const ranged = () => o.kind === 'hotels' || !oneway
  const len = () => (end ? Math.max(1, diffDays(start, end)) : 0)

  /** Price for a strip day: the whole trip if it started on that day (same length), as on the cards. */
  const tripPrice = (d: Date) => {
    if (o.kind === 'flights' && ranged() && end) return round1000(o.base * ((dayFactor(d, o.seed) + dayFactor(addDays(d, len()), o.seed)) / 2))
    return round1000(o.base * dayFactor(d, o.seed))
  }
  const dayPrice = (d: Date) => round1000(o.base * dayFactor(d, o.seed))

  /* ── Strip ────────────────────────────────────────── */
  // Prices are worked out for the whole year (cheap maths), but only about a month either side of the
  // chosen day is drawn. More days are added as the strip scrolls towards either end.
  const days = Array.from({ length: SPAN + 1 }, (_, i) => addDays(today, i))
  const WIN = 30
  let prices: number[] = []
  let cut = new Map<string, number>()
  let min = 0
  let max = 0
  let from = 0
  let to = -1
  let buttons: HTMLButtonElement[] = []
  const idx = (d: Date) => diffDays(today, d)
  const btnAt = (i: number) => (i >= from && i <= to ? buttons[i - from] : undefined)

  const dayHtml = (i: number) => {
    const d = days[i]
    const low = prices[i] <= cut.get(`${d.getFullYear()}-${d.getMonth()}`)!
    const h = 0.25 + (0.75 * (prices[i] - min)) / (max - min || 1)
    const first = d.getDate() === 1 && i > 0
    return `<button type="button" class="rd${low ? ' is-low' : ''}${first ? ' is-first' : ''}" data-iso="${isoDay(d)}" aria-pressed="false" aria-label="${fFull.format(d)}${sep}${nf.format(prices[i])}">${first ? `<span class="rd-m">${fMonthOnly.format(d)}</span>` : ''}<span class="rd-wd">${fWd.format(d)}</span><span class="rd-n">${nf.format(d.getDate())}</span><span class="rd-bar" aria-hidden="true"><i style="--h:${h.toFixed(3)}"></i></span><span class="rd-p">${compact.format(prices[i])}</span><span class="rd-tag" aria-hidden="true"></span></button>`
  }
  const range = (a: number, b: number) => {
    let html = ''
    for (let i = a; i <= b; i++) html += dayHtml(i)
    return html
  }

  /** Draw the strip again, around the start day. */
  const build = () => {
    prices = days.map(tripPrice)
    // "Lower price" = cheapest fifth of its month, so the green bars stand out month by month.
    const byMonth = new Map<string, number[]>()
    days.forEach((d, i) => {
      const k = `${d.getFullYear()}-${d.getMonth()}`
      const list = byMonth.get(k)
      if (list) list.push(prices[i])
      else byMonth.set(k, [prices[i]])
    })
    cut = new Map([...byMonth].map(([k, v]) => [k, [...v].sort((x, y) => x - y)[Math.floor(v.length / 5)]]))
    min = Math.min(...prices)
    max = Math.max(...prices)
    const c = Math.max(0, Math.min(SPAN, idx(start)))
    from = Math.max(0, c - WIN)
    to = Math.min(SPAN, c + WIN)
    track.innerHTML = range(from, to)
    buttons = [...track.querySelectorAll<HTMLButtonElement>('.rd')]
    watch()
  }

  /** Add days so the strip covers a..b. Days added before the first one keep the view still. */
  const grow = (a: number, b: number) => {
    a = Math.max(0, a)
    b = Math.min(SPAN, b)
    if (a >= from && b <= to) return
    if (b > to) {
      track.insertAdjacentHTML('beforeend', range(to + 1, b))
      to = b
    }
    if (a < from) {
      const ref = buttons[0]
      const x0 = ref.getBoundingClientRect().left
      track.insertAdjacentHTML('afterbegin', range(a, from - 1))
      from = a
      track.scrollBy({ left: ref.getBoundingClientRect().left - x0, behavior: 'auto' })
    }
    buttons = [...track.querySelectorAll<HTMLButtonElement>('.rd')]
    paint()
    watch()
  }

  const paint = () => {
    const s = start.getTime()
    const e = ranged() && end ? end.getTime() : s
    buttons.forEach((b, n) => {
      const t = days[from + n].getTime()
      const isS = t === s
      const isE = ranged() && !!end && t === e
      b.classList.toggle('is-start', isS)
      b.classList.toggle('is-end', isE && !isS)
      b.classList.toggle('in-range', t > s && t < e)
      b.setAttribute('aria-pressed', String(isS || isE))
      const tag = b.querySelector<HTMLElement>('.rd-tag')!
      tag.textContent = isS ? o.labels.a : isE ? o.labels.b : ''
    })
    // Cheapest day within two weeks either side of the current start.
    if (cheapBtn) {
      let best: Date | null = null
      let bp = Infinity
      for (let n = -14; n <= 14; n++) {
        const d = addDays(start, n)
        if (d < today || idx(d) > SPAN) continue
        const p = tripPrice(d)
        if (p < bp) [best, bp] = [d, p]
      }
      if (best) {
        cheapBtn.dataset.iso = isoDay(best)
        cheapBtn.querySelector('[data-cheap-day]')!.textContent = `${fWd.format(best)} ${fShort.format(best)}`
        cheapBtn.querySelector('[data-cheap-price]')!.textContent = compact.format(bp)
        cheapBtn.disabled = isoDay(best) === isoDay(start)
      }
    }
  }

  const centre = (smooth: boolean) => {
    const b = btnAt(idx(start))
    if (!b) return
    const tr = track.getBoundingClientRect()
    const br = b.getBoundingClientRect()
    track.scrollBy({ left: br.left + br.width / 2 - (tr.left + tr.width / 2), behavior: smooth && !reduce.matches ? 'smooth' : 'auto' })
  }

  // Month name for the first day in view. No layout reads while scrolling: an observer watches a thin
  // line just inside the start edge (the right side in RTL) and the earliest day on it names the month.
  const rtl = () => getComputedStyle(track).direction === 'rtl'
  const onLine = new Set<HTMLElement>()
  const showMonth = () => {
    if (!monthOut) return
    let iso: string | undefined
    for (const b of onLine) if (!iso || b.dataset.iso! < iso) iso = b.dataset.iso
    iso ??= isoDay(start)
    monthOut.textContent = fMonth.format(parseDay(iso)!)
  }
  let lineIo: IntersectionObserver | null = null
  let edgeIo: IntersectionObserver | null = null
  const makeObservers = () => {
    lineIo?.disconnect()
    edgeIo?.disconnect()
    onLine.clear()
    const w = track.clientWidth
    if (monthOut && w > 0) {
      const cutEnd = `-${Math.max(0, w - 28)}px`
      const margin = rtl() ? `0px -16px 0px ${cutEnd}` : `0px ${cutEnd} 0px -16px`
      lineIo = new IntersectionObserver(
        (es) => {
          for (const en of es) {
            if (en.isIntersecting) onLine.add(en.target as HTMLElement)
            else onLine.delete(en.target as HTMLElement)
          }
          showMonth()
        },
        { root: track, rootMargin: margin },
      )
    }
    // When the first or last drawn day comes near the view, draw another month on that side.
    edgeIo = new IntersectionObserver(
      (es) => {
        for (const en of es) {
          if (!en.isIntersecting) continue
          const i = from + buttons.indexOf(en.target as HTMLButtonElement)
          if (i === from && from > 0) grow(from - WIN, to)
          else if (i === to && to < SPAN) grow(from, to + WIN)
        }
      },
      { root: track, rootMargin: '0px 100% 0px 100%' },
    )
  }
  const watch = () => {
    if (!lineIo && !edgeIo) makeObservers()
    lineIo?.disconnect()
    onLine.clear()
    for (const b of buttons) lineIo?.observe(b)
    edgeIo?.disconnect()
    if (buttons.length) {
      edgeIo?.observe(buttons[0])
      edgeIo?.observe(buttons[buttons.length - 1])
    }
  }
  // The line's place depends on the strip's width, so rebuild the observers when it changes.
  let lastW = 0
  new ResizeObserver(() => {
    if (track.clientWidth === lastW) return
    lastW = track.clientWidth
    makeObservers()
    watch()
  }).observe(track)

  const moveTo = (d: Date) => {
    const keep = ranged() && end ? len() : 0
    start = d
    if (keep) end = addDays(d, keep)
    // A stay or return can't run past the strip's last day.
    if (end && diffDays(today, end) > SPAN + 30) end = addDays(today, SPAN + 30)
    grow(idx(start) - WIN, idx(start) + WIN)
    paint()
    centre(true)
    o.onChange(start, ranged() ? end : null, oneway)
  }

  track.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('.rd')
    if (b) moveTo(parseDay(b.dataset.iso)!)
  })
  cheapBtn?.addEventListener('click', () => cheapBtn.dataset.iso && moveTo(parseDay(cheapBtn.dataset.iso)!))
  // Arrows: one screen of days at a time; "next" (later days) runs towards the end edge, which is left in RTL.
  root.querySelectorAll<HTMLButtonElement>('[data-rail-step]').forEach((b) =>
    b.addEventListener('click', () => {
      const dir = Number(b.dataset.railStep) * (rtl() ? -1 : 1)
      track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reduce.matches ? 'auto' : 'smooth' })
    }),
  )

  /* ── Price calendar ───────────────────────────────── */
  const layer = document.createElement('div')
  layer.className = 'pc-layer'
  layer.hidden = true
  const tid = `pc-title-${o.kind}`
  layer.innerHTML = `
    <div class="pc-scrim" data-pc-close></div>
    <div class="pc-panel" role="dialog" aria-modal="true" aria-labelledby="${tid}" tabindex="-1">
      <span class="pc-handle" aria-hidden="true"></span>
      <div class="pc-head">
        <p class="pc-title" id="${tid}">${o.labels.title}</p>
        <button type="button" class="pc-x" data-pc-close aria-label="${o.labels.close}">${svg('close')}</button>
      </div>
      ${o.kind === 'flights' ? `<div class="pc-trip" role="group"><button type="button" data-pc-trip="round">${o.labels.round}</button><button type="button" data-pc-trip="oneway">${o.labels.oneway}</button></div>` : ''}
      <div class="pc-sel">
        <div class="pc-box" data-pc-a><span>${o.labels.a}</span><b></b></div>
        <div class="pc-box" data-pc-b><span>${o.labels.b}</span><b></b></div>
      </div>
      <div class="pc-body" data-pc-body></div>
      <div class="pc-foot">
        <p class="pc-legend"><i aria-hidden="true"></i>${o.labels.low} · ${o.labels.legend}</p>
        <p class="pc-hint" data-pc-hint aria-live="polite"></p>
        <button type="button" class="btn btn-forest pc-done" data-pc-done>${o.labels.done}</button>
      </div>
    </div>`
  document.body.append(layer)
  const panel = layer.querySelector<HTMLElement>('.pc-panel')!
  const body = layer.querySelector<HTMLElement>('[data-pc-body]')!
  const hint = layer.querySelector<HTMLElement>('[data-pc-hint]')!
  const doneBtn = layer.querySelector<HTMLButtonElement>('[data-pc-done]')!
  const boxA = layer.querySelector<HTMLElement>('[data-pc-a]')!
  const boxB = layer.querySelector<HTMLElement>('[data-pc-b]')!

  // Draft state while the calendar is open; applied on Done only.
  let dS: Date | null = null
  let dE: Date | null = null
  let dOne = oneway
  let offset = 0
  let opener: HTMLElement | null = null
  /** The one day in the grid that takes the Tab stop (roving tabindex); arrows move it. */
  let fIso: string | null = null
  const dRanged = () => o.kind === 'hotels' || !dOne
  const monthIndex = (d: Date) => (d.getFullYear() - today.getFullYear()) * 12 + d.getMonth() - today.getMonth()
  const dayBtn = (iso: string | null) => (iso ? body.querySelector<HTMLButtonElement>(`.pc-d[data-iso="${iso}"]:not([disabled])`) : null)
  const rove = (focus = false) => {
    const days = [...body.querySelectorAll<HTMLButtonElement>('.pc-d:not([disabled])')]
    const el = dayBtn(fIso) ?? days.find((b) => b.classList.contains('is-start')) ?? days[0]
    for (const b of days) b.tabIndex = b === el ? 0 : -1
    if (!el) return
    fIso = el.dataset.iso!
    if (focus) el.focus({ preventScroll: wide.matches })
  }

  const monthHtml = (first: Date) => {
    const n = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
    const ps: number[] = []
    for (let d = 1; d <= n; d++) {
      const date = new Date(first.getFullYear(), first.getMonth(), d)
      if (date >= today) ps.push(dayPrice(date))
    }
    const cut = ps.length ? [...ps].sort((a, b) => a - b)[Math.floor(ps.length / 5)] : 0
    let h = `<div class="pc-month"><p class="pc-mt">${fMonth.format(first)}</p><div class="pc-grid" role="group" aria-label="${fMonth.format(first)}">`
    for (const w of weekdayNames(fWdN, weekStart)) h += `<span class="pc-wd" aria-hidden="true">${w}</span>`
    const lead = leadCells(first, weekStart)
    for (let i = 0; i < lead; i++) h += '<span></span>'
    const s = dS?.getTime()
    const e = dRanged() ? dE?.getTime() : undefined
    for (let d = 1; d <= n; d++) {
      const date = new Date(first.getFullYear(), first.getMonth(), d)
      const t = date.getTime()
      const past = date < today || diffDays(today, date) > SPAN + 30
      const p = past ? 0 : dayPrice(date)
      const cls = [
        'pc-d',
        t === today.getTime() && 'is-today',
        t === s && 'is-start',
        t === e && 'is-end',
        s && e && e > s && (t === s || t === e) && 'has-range',
        s && e && t > s && t < e && 'in-range',
        !past && p <= cut && 'is-low',
      ]
        .filter(Boolean)
        .join(' ')
      h += `<button type="button" class="${cls}" data-iso="${isoDay(date)}" tabindex="-1" aria-pressed="${t === s || t === e}" aria-label="${fFull.format(date)}${past ? '' : `${sep}${nf.format(p)}`}" ${past ? 'disabled' : ''}><span class="pc-n">${nf.format(d)}</span>${past ? '' : `<span class="pc-p">${nf.format(Math.round(p / 1000))}</span>`}</button>`
    }
    return h + '</div></div>'
  }

  const render = () => {
    const paged = wide.matches
    const r = getComputedStyle(panel).direction === 'rtl'
    let html = ''
    if (paged) {
      html += `<div class="pc-nav"><button type="button" class="pc-arrow" data-pc-step="-1" aria-label="${o.labels.prevMonth}" ${offset === 0 ? 'disabled' : ''}>${svg(r ? 'chevron' : 'chevronBack')}</button><button type="button" class="pc-arrow" data-pc-step="1" aria-label="${o.labels.nextMonth}" ${offset >= 9 ? 'disabled' : ''}>${svg(r ? 'chevronBack' : 'chevron')}</button></div>`
    }
    html += '<div class="pc-months">'
    const count = paged ? 2 : 11
    for (let m = 0; m < count; m++) html += monthHtml(new Date(today.getFullYear(), today.getMonth() + (paged ? offset : 0) + m, 1))
    body.innerHTML = html + '</div>'
    // Boxes, hint and Done
    boxA.querySelector('b')!.textContent = dS ? fShort.format(dS) : '—'
    boxB.hidden = !dRanged()
    boxB.querySelector('b')!.textContent = dE ? fShort.format(dE) : '—'
    boxA.classList.toggle('is-active', !dS || (dRanged() && !!dE))
    boxB.classList.toggle('is-active', dRanged() && !!dS && !dE)
    const ok = dRanged() ? !!(dS && dE) : !!dS
    doneBtn.disabled = !ok
    hint.textContent = dRanged() && dS && !dE ? o.labels.pickB : ''
    layer.querySelectorAll<HTMLButtonElement>('[data-pc-trip]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.pcTrip === 'oneway') === dOne)))
    rove()
  }

  const open = (from: HTMLElement | null) => {
    opener = from
    dS = start
    dE = ranged() ? end : null
    dOne = oneway
    offset = Math.max(0, (start.getFullYear() - today.getFullYear()) * 12 + start.getMonth() - today.getMonth())
    offset = Math.min(offset, 9)
    fIso = isoDay(start)
    render()
    layer.hidden = false
    document.documentElement.classList.add('pc-lock')
    requestAnimationFrame(() => {
      layer.classList.add('is-open')
      panel.focus({ preventScroll: true })
      // On phones the year scrolls: bring the start month into view.
      if (!wide.matches) body.querySelector<HTMLElement>('.pc-d.is-start')?.closest<HTMLElement>('.pc-month')?.scrollIntoView({ block: 'start' })
    })
  }
  const close = () => {
    layer.classList.remove('is-open')
    document.documentElement.classList.remove('pc-lock')
    setTimeout(() => (layer.hidden = true), reduce.matches ? 0 : 240)
    opener?.focus({ preventScroll: true })
  }

  layer.addEventListener('click', (e) => {
    const t = e.target as Element
    if (t.closest('[data-pc-close]')) return close()
    const step = t.closest<HTMLElement>('[data-pc-step]')
    if (step) {
      const dir = step.dataset.pcStep!
      offset = Math.max(0, Math.min(9, offset + Number(dir)))
      render()
      // The arrows are rebuilt: keep focus on the same arrow, or the other one at the end of the year.
      const again = body.querySelector<HTMLButtonElement>(`[data-pc-step="${dir}"]:not([disabled])`) ?? body.querySelector<HTMLButtonElement>('[data-pc-step]:not([disabled])')
      again?.focus({ preventScroll: true })
      return
    }
    const trip = t.closest<HTMLElement>('[data-pc-trip]')
    if (trip) {
      dOne = trip.dataset.pcTrip === 'oneway'
      if (dOne) dE = null
      render()
      ;(trip as HTMLElement).focus({ preventScroll: true })
      return
    }
    const day = t.closest<HTMLButtonElement>('.pc-d')
    if (day && !day.disabled) {
      const d = parseDay(day.dataset.iso)!
      if (!dRanged()) dS = d
      else if (!dS || dE || d <= dS) [dS, dE] = [d, null]
      else dE = d
      const keep = body.scrollTop
      fIso = day.dataset.iso!
      render()
      body.scrollTop = keep
      dayBtn(fIso)?.focus({ preventScroll: true })
      return
    }
    if (t.closest('[data-pc-done]') && dS) {
      start = dS
      end = dRanged() ? dE : null
      oneway = dOne
      build()
      paint()
      centre(false)
      showMonth()
      o.onChange(start, end, oneway)
      close()
    }
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !layer.hidden) close()
  })
  // Arrow keys move between days (the grid is one Tab stop). Left and right follow the page direction.
  body.addEventListener('keydown', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('.pc-d')
    if (!b) return
    const r = getComputedStyle(panel).direction === 'rtl'
    const from = parseDay(b.dataset.iso)!
    const col = weekColumn(from, weekStart)
    const steps: Record<string, number> = { ArrowRight: r ? -1 : 1, ArrowLeft: r ? 1 : -1, ArrowDown: 7, ArrowUp: -7, Home: -col, End: 6 - col }
    let d: Date
    if (e.key in steps) d = addDays(from, steps[e.key])
    else if (e.key === 'PageDown' || e.key === 'PageUp') {
      const m = e.key === 'PageDown' ? 1 : -1
      const last = new Date(from.getFullYear(), from.getMonth() + m + 1, 0).getDate()
      d = new Date(from.getFullYear(), from.getMonth() + m, Math.min(from.getDate(), last))
    } else return
    e.preventDefault()
    const hi = addDays(today, SPAN + 30)
    if (d < today) d = new Date(today)
    if (d > hi) d = hi
    fIso = isoDay(d)
    if (!dayBtn(fIso) && wide.matches) {
      // Page the two-month view so the day is on screen.
      const mi = monthIndex(d)
      offset = Math.max(0, Math.min(9, mi < offset ? mi : mi - 1))
      render()
    }
    rove(true)
  })
  // Keep Tab inside the open calendar.
  layer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return
    const f = [...panel.querySelectorAll<HTMLElement>('button, [href], input, [tabindex]')].filter((el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0)
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    const at = document.activeElement
    if (e.shiftKey && (at === first || at === panel)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (at === last || !panel.contains(at))) {
      e.preventDefault()
      first.focus()
    }
  })
  wide.addEventListener('change', () => !layer.hidden && render())
  root.querySelectorAll<HTMLElement>('[data-cal-open]').forEach((b) => b.addEventListener('click', () => open(b)))
  document.querySelectorAll<HTMLElement>('[data-cal-open-outside]').forEach((b) => b.addEventListener('click', () => open(b)))

  build()
  paint()
  centre(false)
  showMonth()
  /** Dates changed outside the strip and the calendar (the trip bar): follow without calling onChange. */
  const set = (s: Date, e: Date | null) => {
    start = s
    end = e
    oneway = o.kind === 'flights' && !e
    build()
    paint()
  }
  return { open, moveTo, set }
}
