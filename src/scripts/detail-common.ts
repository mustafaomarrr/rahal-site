/**
 * Shared bits for the detail pages (hotel, flight fare step, eSIM plan). Static site: the trip comes from the
 * URL the results page passed on, so a detail page shows the same dates, travellers and prices as its card.
 */
import { monthlyPart, SHOWN_MONTHS } from '../lib/aqsati'
import { dateLocale } from '../lib/date-locale'
import { dayFactor, parseDay, round1000 } from '../lib/day-price'
import { hotelPeople, tripPeople } from '../lib/trip-rules'

const DAY = 86_400_000

export type Trip = { start: Date; end: Date | null; nights: number; oneway: boolean; adults: number; children: number; infants: number; rooms: number }

/**
 * Same defaults as the results page (src/scripts/search-results.ts), so both always agree. People are capped at what
 * checkout has forms for (src/lib/trip-rules.ts); a visa needs no adult's lap for each infant.
 */
export function readTrip(q: URLSearchParams, kind: 'flights' | 'hotels' | 'visa'): Trip {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [d1, d2] = (q.get('dates') ?? '').split('_')
  let start = parseDay(d1) ?? new Date(today.getTime() + 7 * DAY)
  if (start < today) start = new Date(today)
  let end = parseDay(d2)
  const oneway = kind !== 'hotels' && (q.get('trip') === 'oneway' || (!!d1 && !d2))
  if (!end && !oneway) end = new Date(start.getTime() + 7 * DAY)
  if (end && end <= start) end = new Date(start.getTime() + DAY)
  const nights = end ? Math.max(1, Math.round((end.getTime() - start.getTime()) / DAY)) : 1
  if (kind !== 'hotels') return { start, end, nights, oneway, ...tripPeople(q.get('people'), kind === 'flights'), rooms: 1 }
  return { start, end, nights, oneway: false, ...hotelPeople(q.get('people')), infants: 0 }
}

/** Price factor for the trip's dates, matching the results cards (flights average both legs). */
export const tripFactor = (t: Trip, seed: string, kind: 'flights' | 'hotels') =>
  kind === 'flights' && t.end && !t.oneway ? (dayFactor(t.start, seed) + dayFactor(t.end, seed)) / 2 : dayFactor(t.start, seed)

export { round1000 }

export function fmt(intl: string, currency: string) {
  const nf = new Intl.NumberFormat(intl)
  const dl = dateLocale(intl)
  const df = new Intl.DateTimeFormat(dl, { weekday: 'short', day: 'numeric', month: 'short' })
  return {
    num: (n: number) => nf.format(n),
    money: (n: number) => `${nf.format(n)} ${currency}`,
    /** Aqsati: the monthly part of the plan shown on cards (src/lib/aqsati.ts, same rule as checkout). */
    monthly: (n: number) => nf.format(monthlyPart(n)),
    /** How many parts that plan has, formatted ("3"). */
    parts: nf.format(SHOWN_MONTHS),
    day: (d: Date) => df.format(d),
    range: (a: Date, b: Date | null) => (b ? df.formatRange(a, b) : df.format(a)),
  }
}

export const setText = (root: ParentNode, sel: string, text: string) => root.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text))

/** Links that carry the trip on: their href gets the page's own query (plus `extra`) on load. */
export function carryQuery(root: ParentNode, extra: Record<string, string> = {}) {
  const q = new URLSearchParams(location.search)
  for (const [k, v] of Object.entries(extra)) q.set(k, v)
  root.querySelectorAll<HTMLAnchorElement>('a[data-carry]').forEach((a) => {
    const base = a.getAttribute('href')!.split('?')[0]
    const own = new URLSearchParams(a.dataset.carry || '')
    const next = new URLSearchParams(q)
    own.forEach((v, k) => next.set(k, v))
    const s = next.toString()
    a.href = s ? `${base}?${s}` : base
  })
}

/** Section tabs that follow the scroll: marks the tab of the section in view (aria-current). */
export function followTabs(nav: HTMLElement | null) {
  if (!nav) return
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
  const map = new Map(links.map((a) => [a.getAttribute('href')!.slice(1), a]))
  const first = document.getElementById(links[0]?.getAttribute('href')!.slice(1) ?? '')
  const io = new IntersectionObserver(
    (entries) => {
      // Back above the first section (a jump to the top of the page): no tab is lit, as when the page opened.
      if (first && first.getBoundingClientRect().top > innerHeight * 0.4) {
        links.forEach((a) => a.removeAttribute('aria-current'))
        return
      }
      for (const e of entries) {
        if (!e.isIntersecting) continue
        links.forEach((a) => a.removeAttribute('aria-current'))
        const a = map.get(e.target.id)
        if (!a) continue
        a.setAttribute('aria-current', 'true')
        // Keep the active tab in view on phones without moving the page.
        const track = nav.querySelector<HTMLElement>('[data-tabs-track]') ?? nav
        const tr = track.getBoundingClientRect()
        const ar = a.getBoundingClientRect()
        if (ar.left < tr.left || ar.right > tr.right) track.scrollBy({ left: ar.left - tr.left - 16, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      }
    },
    { rootMargin: '-35% 0px -60% 0px' },
  )
  map.forEach((_, id) => {
    const el = document.getElementById(id)
    if (el) io.observe(el)
  })
}

/** Save (heart) and share buttons in a detail page's title row. */
export function saveShare(root: ParentNode) {
  root.querySelectorAll<HTMLButtonElement>('[data-save]').forEach((b) =>
    b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))),
  )
  root.querySelectorAll<HTMLButtonElement>('[data-share]').forEach((b) =>
    b.addEventListener('click', async () => {
      const url = location.href
      if (navigator.share) {
        await navigator.share({ title: document.title, url }).catch(() => {})
        return
      }
      await navigator.clipboard?.writeText(url).catch(() => {})
      b.classList.add('is-done')
      setTimeout(() => b.classList.remove('is-done'), 1800)
    }),
  )
}

/**
 * Says a changed total out loud once, through a small polite live region ([data-live] in the page). Rapid
 * changes (several taps on a stepper) are merged, so only the latest total is read.
 */
export function announcer(root: ParentNode) {
  const el = root.querySelector<HTMLElement>('[data-live]')
  let t: number | undefined
  return (text: string) => {
    if (!el) return
    window.clearTimeout(t)
    t = window.setTimeout(() => {
      el.textContent = ''
      // A fresh text node after a tick makes screen readers read the same total again if it repeats.
      window.setTimeout(() => (el.textContent = text), 50)
    }, 350)
  }
}

/** The page's own total, for "Complete your trip" (trip-bundle.ts), which adds what was picked to it. */
export function tripBase(total: number) {
  document.documentElement.dataset.tripBase = String(total)
  document.dispatchEvent(new CustomEvent('trip:base', { detail: total }))
}
