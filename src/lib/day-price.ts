/**
 * Demo price curve for the results pages (design only, no booking API yet).
 * Gives every date a steady "price factor" so the date strip, the price calendar and the result cards
 * agree with each other and the same day always shows the same price. Weekends and holidays cost a bit more,
 * dates far ahead a bit less. Replace with real fares from the API later.
 */
import { exploreDests, exploreOrigins } from '../data/explore'
import { sampleFlights } from '../data/search-sample'

export const hash = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 10_000) / 10_000
}

/** ISO date (yyyy-mm-dd) in local time. */
export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const parseDay = (s: string | null | undefined): Date | null => {
  const m = s ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(s) : null
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null
}

/** Cheapest sample flight: a route's own fare (src/data/explore.ts) is what this one costs on it. */
export const CHEAPEST_FLIGHT = Math.min(...sampleFlights.map((x) => x.price))

/** How a route compares with the sample flights, so results, fare page, checkout and Explore show one price. */
export function routeFactor(from: string, to: string): number {
  const dest = exploreDests.find((d) => d.code === to) ?? exploreDests.find((d) => d.code === from)
  const origin = exploreOrigins.find((o) => o.code === from) ?? exploreOrigins.find((o) => o.code === to)
  return ((dest?.fare ?? 400_000) / CHEAPEST_FLIGHT) * (origin?.factor ?? 1)
}

/** Factor around 1.0 (about 0.82 to 1.3) for a date on a route; `seed` = a city code, or a route ("BGW-IST"), which also brings the route's own price level. */
export function dayFactor(date: Date, seed = ''): number {
  const wd = date.getDay() // Thu (4) and Fri (5) are the Iraqi weekend rush
  const weekend = wd === 4 || wd === 5 ? 0.09 : wd === 2 || wd === 3 ? -0.04 : 0
  const holiday = date.getMonth() === 11 && date.getDate() >= 20 ? 0.1 : 0
  const ahead = Math.max(0, Math.min(1, (date.getTime() - Date.now()) / (86_400_000 * 120)))
  const day = 0.84 + hash(`${seed}|${isoDay(date)}`) * 0.3 + weekend + holiday - ahead * 0.06
  const [from, to] = seed.split('-')
  return to ? day * routeFactor(from, to) : day
}

/** Round a price to the nearest 1,000 IQD. */
export const round1000 = (n: number) => Math.round(n / 1000) * 1000
