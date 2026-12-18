/**
 * Hotel results: what each night of the stay costs (Booking and Airbnb price breakdowns, Google Hotels'
 * cheaper-dates tip). A bar per night (Thursday and Friday nights tagged), the stay total and the average night,
 * and, when moving check-in up to a week either way makes the same stay cheaper, an offer to use those dates.
 * Prices are the cheapest hotel's sample night price on the shared day curve (src/lib/day-price.ts).
 */
import { dayFactor, round1000 } from '../lib/day-price'
import { dateLocale } from '../lib/date-locale'

type Words = { night: string; weekend: string; cheaper: string; used: string }
type Cfg = { intl: string; currency: string; base: number; w: Words }

const DAY = 86_400_000
const WINDOW = 7
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '')
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

export function initHotelNights(root: HTMLElement, seed: string, onUse: (start: Date, end: Date) => void) {
  const cfg = JSON.parse(root.dataset.nights!) as Cfg
  const nf = new Intl.NumberFormat(cfg.intl)
  const compact = new Intl.NumberFormat(cfg.intl, { notation: 'compact', maximumFractionDigits: 0 })
  const dl = dateLocale(cfg.intl)
  const wd = new Intl.DateTimeFormat(dl, { weekday: 'short' })
  const full = new Intl.DateTimeFormat(dl, { weekday: 'long', day: 'numeric', month: 'long' })
  const short = new Intl.DateTimeFormat(dl, { day: 'numeric', month: 'short' })
  const money = (n: number) => `${nf.format(n)} ${cfg.currency}`
  const bars = root.querySelector<HTMLOListElement>('[data-n-bars]')!
  const deal = root.querySelector<HTMLElement>('[data-n-deal]')!
  const dealText = root.querySelector<HTMLElement>('[data-n-deal-text]')!
  const useBtn = root.querySelector<HTMLButtonElement>('[data-n-use]')!
  const best = root.querySelector<HTMLElement>('[data-n-best]')!
  const heading = root.querySelector<HTMLElement>('h2')!
  const live = root.querySelector<HTMLElement>('[data-n-live]')!
  const scope = [...bars.attributes].filter((a) => a.name.startsWith('data-astro-cid')).map((a) => a.name)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const night = (d: Date) => round1000(cfg.base * dayFactor(d, seed))
  const stayTotal = (s: Date, n: number) => Array.from({ length: n }, (_, k) => night(addDays(s, k))).reduce((a, b) => a + b, 0)
  let offer: { start: Date; end: Date } | null = null

  const update = (start: Date, end: Date | null) => {
    if (!end) {
      root.hidden = true
      return
    }
    const n = Math.max(1, Math.round((end.getTime() - start.getTime()) / DAY))
    const prices = Array.from({ length: n }, (_, k) => night(addDays(start, k)))
    const max = Math.max(...prices)
    const min = Math.min(...prices)
    bars.replaceChildren(
      ...prices.map((p, k) => {
        const d = addDays(start, k)
        const weekend = d.getDay() === 4 || d.getDay() === 5
        const li = document.createElement('li')
        scope.forEach((a) => li.setAttribute(a, ''))
        li.className = `n-bar${weekend ? ' is-wkd' : ''}${p === min && min !== max ? ' is-low' : ''}`
        li.style.setProperty('--h', (0.3 + (0.7 * (p - min)) / (max - min || 1)).toFixed(3))
        // Read as one sentence; the parts below are for the eye.
        li.setAttribute('aria-label', `${fill(cfg.w.night, { date: full.format(d) })}: ${money(p)}${weekend ? `, ${cfg.w.weekend}` : ''}`)
        li.innerHTML = `<span class="n-p" aria-hidden="true"></span><span class="n-col" aria-hidden="true"><i></i></span><span class="n-d" aria-hidden="true"></span>`
        li.querySelector('.n-p')!.textContent = compact.format(p)
        li.querySelector('.n-d')!.textContent = `${wd.format(d)} ${nf.format(d.getDate())}`
        li.querySelectorAll('span, i').forEach((x) => scope.forEach((a) => x.setAttribute(a, '')))
        return li
      }),
    )
    const total = prices.reduce((a, b) => a + b, 0)
    root.querySelector('[data-n-total]')!.textContent = money(total)
    root.querySelector('[data-n-avg]')!.textContent = money(round1000(total / n))

    // Same number of nights, check-in up to a week earlier or later.
    let pick: { start: Date; total: number } | null = null
    for (let off = -WINDOW; off <= WINDOW; off++) {
      const s = addDays(start, off)
      if (!off || s < today) continue
      const t = stayTotal(s, n)
      if (!pick || t < pick.total) pick = { start: s, total: t }
    }
    const worth = pick && pick.total <= total * 0.97
    offer = worth ? { start: pick!.start, end: addDays(pick!.start, n) } : null
    deal.hidden = !offer
    best.hidden = !!offer || !pick || pick.total < total
    if (offer) dealText.textContent = fill(cfg.w.cheaper, { date: full.format(offer.start), amount: money(total - pick!.total) })
    root.hidden = false
  }

  useBtn.addEventListener('click', () => {
    if (!offer) return
    const { start, end } = offer
    onUse(start, end)
    live.textContent = ''
    window.setTimeout(() => (live.textContent = fill(cfg.w.used, { range: short.formatRange(start, end) })), 50)
    // The offer goes once it's used, so the keyboard lands on the section's heading.
    heading.focus({ preventScroll: true })
  })

  return { update }
}
