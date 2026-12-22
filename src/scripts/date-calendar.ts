/**
 * The price calendar of the flexible dates (date-rail.ts), loaded the first time someone opens it so the results
 * page starts lighter. The full calendar with a price under every day, for picking any start and end date.
 * Two months side by side from tablets up, a scrolling year in a bottom sheet on phones. It stays open until Done
 * (or close / Esc, which keep the old dates). Hotels: while check-out is being picked, days show the stay's total.
 */
import { ICONS } from '../lib/icons'
import { dateLocale } from '../lib/date-locale'
import { dayFactor, isoDay, parseDay, round1000 } from '../lib/day-price'
import { listSep } from '../lib/sr-join'
import type { DatesOpts } from './date-rail'

const SPAN = 330
const DAY = 86_400_000
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const diffDays = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY)
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '')
const svg = (name: keyof typeof ICONS, cls = 'size-5') => `<svg viewBox="0 0 256 256" class="${cls}" fill="currentColor" aria-hidden="true"><path d="${ICONS[name].d}"/></svg>`
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const wide = matchMedia('(min-width: 48rem)')

export type CalendarCtx = {
  get: () => { start: Date; end: Date | null; oneway: boolean }
  apply: (start: Date, end: Date | null, oneway: boolean) => void
}

export function createCalendar(o: DatesOpts, ctx: CalendarCtx) {
  const loc = dateLocale(o.intl)
  const fWdN = new Intl.DateTimeFormat(loc, { weekday: 'narrow' })
  const fMonth = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric' })
  const fShort = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short' })
  const fFull = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long' })
  const nf = new Intl.NumberFormat(o.intl)
  const weekStart = document.documentElement.lang.startsWith('en') ? 1 : 6
  const sep = listSep()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dayPrice = (d: Date) => round1000(o.base * dayFactor(d, o.seed))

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
  let dOne = ctx.get().oneway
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
    for (let i = 0; i < 7; i++) h += `<span class="pc-wd" aria-hidden="true">${fWdN.format(new Date(2024, 0, 7 + ((weekStart + i) % 7)))}</span>`
    const lead = (first.getDay() - weekStart + 7) % 7
    for (let i = 0; i < lead; i++) h += '<span></span>'
    const s = dS?.getTime()
    const e = dRanged() ? dE?.getTime() : undefined
    // Hotels, check-in picked: every later day shows what the whole stay would cost (Airbnb, Booking).
    const totals = o.kind === 'hotels' && dS && !dE && o.labels.stay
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
      const stayN = totals && s && t > s ? diffDays(dS!, date) : 0
      const stayTotal = stayN ? Array.from({ length: stayN }, (_, k) => dayPrice(addDays(dS!, k))).reduce((a, b) => a + b, 0) : 0
      const said = stayN ? fill(o.labels.stay!, { n: nf.format(stayN), total: nf.format(stayTotal) }) : nf.format(p)
      const shown = stayN ? stayTotal : p
      h += `<button type="button" class="${cls}${stayN ? ' is-total' : ''}" data-iso="${isoDay(date)}" tabindex="-1" aria-pressed="${t === s || t === e}" aria-label="${fFull.format(date)}${past ? '' : `${sep}${said}`}" ${past ? 'disabled' : ''}><span class="pc-n">${nf.format(d)}</span>${past ? '' : `<span class="pc-p">${nf.format(Math.round(shown / 1000))}</span>`}</button>`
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
    hint.textContent = dRanged() && dS && !dE ? `${o.labels.pickB}${o.kind === 'hotels' && o.labels.stayHint ? ` ${o.labels.stayHint}` : ''}` : ''
    layer.querySelectorAll<HTMLButtonElement>('[data-pc-trip]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.pcTrip === 'oneway') === dOne)))
    rove()
  }

  const open = (from: HTMLElement | null) => {
    const { start, end, oneway } = ctx.get()
    opener = from
    dS = start
    dE = o.kind === 'hotels' || !oneway ? end : null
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
      ctx.apply(dS, dRanged() ? dE : null, dOne)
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
    const col = (from.getDay() - weekStart + 7) % 7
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
  return { open }
}
