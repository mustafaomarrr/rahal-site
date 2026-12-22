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
import { dateLocale } from '../lib/date-locale'
import { dayFactor, isoDay, parseDay, round1000, stayFactor } from '../lib/day-price'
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
  /** Hotels: while check-out is being picked, days show the stay's total; `{n}` nights, `{total}` price. */
  stay?: string
  stayHint?: string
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
const reduce = matchMedia('(prefers-reduced-motion: reduce)')

export function initDates(root: HTMLElement, o: DatesOpts) {
  const track = root.querySelector<HTMLElement>('[data-rail-track]')!
  const monthOut = root.querySelector<HTMLElement>('[data-rail-month]')
  const cheapBtn = root.querySelector<HTMLButtonElement>('[data-rail-cheap]')
  const loc = dateLocale(o.intl)
  const fWd = new Intl.DateTimeFormat(loc, { weekday: 'short' })
  const fMonth = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric' })
  const fMonthOnly = new Intl.DateTimeFormat(loc, { month: 'long' })
  const fShort = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short' })
  const fFull = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long' })
  const nf = new Intl.NumberFormat(o.intl)
  const compact = new Intl.NumberFormat(o.intl, { notation: 'compact', maximumFractionDigits: 0 })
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
    // Hotels: the average night of a stay that long, so the strip agrees with the cards.
    if (o.kind === 'hotels' && end) return round1000(o.base * stayFactor(d, addDays(d, len()), o.seed))
    return round1000(o.base * dayFactor(d, o.seed))
  }

  /* ── Strip ────────────────────────────────────────── */
  const days = Array.from({ length: SPAN + 1 }, (_, i) => addDays(today, i))
  let buttons: HTMLButtonElement[] = []

  const build = () => {
    const prices = days.map(tripPrice)
    // "Lower price" = cheapest fifth of its month, so the green bars stand out month by month.
    const byMonth = new Map<string, number[]>()
    days.forEach((d, i) => {
      const k = `${d.getFullYear()}-${d.getMonth()}`
      byMonth.set(k, [...(byMonth.get(k) ?? []), prices[i]])
    })
    const cut = new Map([...byMonth].map(([k, v]) => [k, [...v].sort((a, b) => a - b)[Math.floor(v.length / 5)]]))
    const min = Math.min(...prices)
    const max = Math.max(...prices)
    let html = ''
    days.forEach((d, i) => {
      const low = prices[i] <= cut.get(`${d.getFullYear()}-${d.getMonth()}`)!
      const h = 0.25 + (0.75 * (prices[i] - min)) / (max - min || 1)
      const first = d.getDate() === 1 && i > 0
      html += `<button type="button" class="rd${low ? ' is-low' : ''}${first ? ' is-first' : ''}" data-iso="${isoDay(d)}" aria-pressed="false" aria-label="${fFull.format(d)}${sep}${nf.format(prices[i])}">${first ? `<span class="rd-m">${fMonthOnly.format(d)}</span>` : ''}<span class="rd-wd">${fWd.format(d)}</span><span class="rd-n">${nf.format(d.getDate())}</span><span class="rd-bar" aria-hidden="true"><i style="--h:${h.toFixed(3)}"></i></span><span class="rd-p">${compact.format(prices[i])}</span><span class="rd-tag" aria-hidden="true"></span></button>`
    })
    track.innerHTML = html
    buttons = [...track.querySelectorAll<HTMLButtonElement>('.rd')]
  }

  const paint = () => {
    const s = start.getTime()
    const e = ranged() && end ? end.getTime() : s
    buttons.forEach((b, i) => {
      const t = days[i].getTime()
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
        if (d < today || diffDays(today, d) > SPAN) continue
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
    const b = buttons[diffDays(today, start)]
    if (!b) return
    const tr = track.getBoundingClientRect()
    const br = b.getBoundingClientRect()
    track.scrollBy({ left: br.left + br.width / 2 - (tr.left + tr.width / 2), behavior: smooth && !reduce.matches ? 'smooth' : 'auto' })
  }

  // Month name for the first day in view (the start edge is the right side in RTL).
  const rtl = () => getComputedStyle(track).direction === 'rtl'
  let raf = 0
  const showMonth = () => {
    raf = 0
    if (!monthOut) return
    const tr = track.getBoundingClientRect()
    const isRtl = rtl()
    // First day (in reading order) whose box reaches past the start edge.
    let el: HTMLElement | undefined
    for (const b of track.querySelectorAll<HTMLElement>('.rd')) {
      const br = b.getBoundingClientRect()
      if (isRtl ? br.left < tr.right - 16 : br.right > tr.left + 16) { el = b; break }
    }
    const iso = el?.dataset.iso ?? (start ? isoDay(start) : undefined)
    if (iso) monthOut.textContent = fMonth.format(parseDay(iso)!)
  }
  track.addEventListener('scroll', () => (raf ||= requestAnimationFrame(showMonth)), { passive: true })

  const moveTo = (d: Date) => {
    const keep = ranged() && end ? len() : 0
    start = d
    if (keep) end = addDays(d, keep)
    // A stay or return can't run past the strip's last day.
    if (end && diffDays(today, end) > SPAN + 30) end = addDays(today, SPAN + 30)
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

  /* ── Price calendar: its own module, loaded on first use (date-calendar.ts) ── */
  type Cal = { open: (from: HTMLElement | null) => void }
  let cal: Promise<Cal> | null = null
  const loadCal = () =>
    (cal ??= import('./date-calendar').then((m) =>
      m.createCalendar(o, {
        get: () => ({ start, end, oneway }),
        apply: (s, e, one) => {
          start = s
          end = e
          oneway = one
          build()
          paint()
          centre(false)
          showMonth()
          o.onChange(start, end, oneway)
        },
      }),
    ))
  const open = (from: HTMLElement | null) => void loadCal().then((c) => c.open(from))
  const openers = [...root.querySelectorAll<HTMLElement>('[data-cal-open]'), ...document.querySelectorAll<HTMLElement>('[data-cal-open-outside]')]
  for (const b of openers) {
    b.addEventListener('click', () => open(b))
    // Start fetching as soon as someone heads for the button, so the calendar opens without a wait.
    for (const ev of ['pointerenter', 'focus', 'touchstart']) b.addEventListener(ev, () => void loadCal(), { once: true, passive: true })
  }

  build()
  paint()
  centre(false)
  showMonth()
  /** Move the trip to new dates from outside (the night-by-night section's cheaper stay). */
  const set = (s: Date, e: Date | null) => {
    start = s
    end = e
    build()
    paint()
    centre(!reduce.matches)
    showMonth()
    o.onChange(start, end, oneway)
  }
  return { open, set }
}
