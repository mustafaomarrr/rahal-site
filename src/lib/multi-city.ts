/**
 * Multi-city trips in the URL and their sample times and fares (pure functions, tested in tests/unit).
 * URL: `trip=multi&legs=BGW.IST.2027-01-10~IST.DXB.2027-01-14` (from.to.date, joined by ~, all URL-safe).
 */
import { flightCoords, multiCity } from '../data/multi-city'
import { dayFactor, hash, parseDay, round1000 } from './day-price'

export type Leg = { from: string; to: string; date: string }

const CODE = /^[A-Z]{2,3}$/

export function parseLegs(s: string | null | undefined, max = multiCity.maxLegs): Leg[] {
  if (!s) return []
  return s
    .split('~')
    .map((p) => p.split('.'))
    .filter(([from, to, date]) => CODE.test(from ?? '') && CODE.test(to ?? '') && from !== to && !!parseDay(date))
    .slice(0, max)
    .map(([from, to, date]) => ({ from, to, date }))
}

export const formatLegs = (legs: Leg[]) => legs.map((l) => `${l.from}.${l.to}.${l.date}`).join('~')

/** Great-circle distance in km, or null when a place has no coordinates. */
export function km(a: string, b: string): number | null {
  const p = flightCoords[a]
  const q = flightCoords[b]
  if (!p || !q) return null
  const r = Math.PI / 180
  const dLat = (q[1] - p[1]) * r
  const dLng = (q[0] - p[0]) * r
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(p[1] * r) * Math.cos(q[1] * r) * Math.sin(dLng / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

const five = (n: number) => Math.max(5, Math.round(n / 5) * 5)

/** Sample flight time in minutes, longer with a stop. */
export function legMinutes(from: string, to: string, stops: 0 | 1): number {
  const d = km(from, to) ?? 1650
  const direct = (d / multiCity.kmh) * 60 + multiCity.groundMin
  return five(stops ? direct * multiCity.stopFactor + multiCity.stopMin : direct)
}

/** Sample departure (minutes after midnight, 05:00 to 22:55), steady per airline and route. */
export const legDeparture = (air: string, from: string, to: string) => 5 * 60 + Math.floor(hash(`${air}|${from}|${to}`) * 216) * 5

/** Sample fare for one flight, from the airline's round-trip sample fare for Baghdad to Istanbul. */
export function legFare(roundTrip: number, from: string, to: string, date: Date): number {
  const ref = km('BGW', 'IST') ?? 1650
  const scale = Math.min(multiCity.maxScale, Math.max(multiCity.minScale, ((km(from, to) ?? ref) / ref) ** 0.7))
  return round1000(roundTrip * multiCity.legShare * scale * dayFactor(date, `${from}-${to}`))
}

export type LegIssue = 'to' | 'same' | 'date' | 'order'
/** What's wrong with each flight, if anything (dates as yyyy-mm-dd; `min`/`max` the allowed range). */
export function checkLegs(legs: Leg[], min: string, max: string): (LegIssue | null)[] {
  return legs.map((l, i) => {
    if (!l.to) return 'to'
    if (l.from === l.to) return 'same'
    if (!parseDay(l.date) || l.date < min || l.date > max) return 'date'
    if (i > 0 && legs[i - 1].date && l.date < legs[i - 1].date) return 'order'
    return null
  })
}
