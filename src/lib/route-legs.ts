/**
 * Flight times worked out from real airport positions: distance, usual jet speed, and each city's own clock.
 * They are close estimates, not a timetable: departure times stay sample ones until a flight supplier is connected.
 */
import { airlineHubs, airports } from '../data/airports'
import { exploreDests } from '../data/explore'
import { toMin } from './flight-time'
import type { SampleFlight, SampleLeg } from '../data/search-sample'

/** Minutes on the ground and climbing, then km per hour in the air. */
const GROUND = 40
const SPEED = 780

const rad = (d: number) => (d * Math.PI) / 180
export function airKm(a: string, b: string): number {
  const p = airports[a]
  const q = airports[b]
  if (!p || !q) return 1600
  const h = Math.sin(rad(q.at[0] - p.at[0]) / 2) ** 2 + Math.cos(rad(p.at[0])) * Math.cos(rad(q.at[0])) * Math.sin(rad(q.at[1] - p.at[1]) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}
/** Gate to gate, to the nearest five minutes. */
export const airMinutes = (a: string, b: string) => Math.round((GROUND + (airKm(a, b) / SPEED) * 60) / 5) * 5

/** Minutes ahead of UTC at an airport on a day. */
export function clockAt(code: string, day: Date): number {
  const tz = airports[code]?.tz
  if (!tz) return 180
  const noon = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), 12)
  const part = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(noon).map((x) => [x.type, Number(x.value)]))
  const days = part.day === new Date(noon).getUTCDate() ? 0 : 1
  return days * 1440 + part.hour * 60 + part.minute - 720
}

const sameCity = (a: string, b: string) => (airports[a]?.city ?? a) === (airports[b]?.city ?? b)
export const cityOf = (code: string) => airports[code]?.city ?? code

/** Sample direct routes (src/data/explore.ts), either way round. Sulaymaniyah follows Erbil. */
function isDirect(from: string, to: string): boolean {
  const iraqi = (c: string) => (c === 'ISU' ? 'EBL' : c)
  return exploreDests.some((d) => (d.code === to && d.direct.includes(iraqi(from))) || (d.code === from && d.direct.includes(iraqi(to))))
}

/** Iraqi airlines only show on routes with a direct flight; the others connect through their own hub. */
export const flies = (air: string, from: string, to: string) => air in airlineHubs || isDirect(from, to)

export type LegPlan = SampleLeg & {
  /** Arrival on the clock of the city you land in, in minutes from the departure day's midnight. */
  arr: number
  wait: number
  /** A = start, V = the stop, B = end; times on each city's own clock. */
  segs: { a: number; b: number; from: 'A' | 'V'; to: 'V' | 'B'; len: number }[]
}

export function planLeg(air: string, leg: SampleLeg, from: string, to: string, day: Date): LegPlan {
  const a = toMin(leg.dep)
  const home = clockAt(from, day)
  const away = clockAt(to, day)
  const hub = airlineHubs[air] ?? 'DXB'
  if (sameCity(hub, from) || sameCity(hub, to) || (!(air in airlineHubs) && isDirect(from, to))) {
    const dur = airMinutes(from, to)
    const arr = a + dur + away - home
    return { dep: leg.dep, dur, stops: 0, via: '', arr, wait: 0, segs: [{ a, b: arr, from: 'A', to: 'B', len: dur }] }
  }
  const mid = clockAt(hub, day)
  const one = airMinutes(from, hub)
  const two = airMinutes(hub, to)
  // A sample wait of 70 to 115 minutes, worked out from the departure time so every page shows the same one.
  const wait = 70 + ((a / 5) % 10 | 0) * 5
  const dur = one + wait + two
  const land = a + one + mid - home
  const arr = a + dur + away - home
  return {
    dep: leg.dep, dur, stops: 1, via: hub, arr, wait,
    segs: [
      { a, b: land, from: 'A', to: 'V', len: one },
      { a: land + wait, b: arr, from: 'V', to: 'B', len: two },
    ],
  }
}

/** Both ways of a sample flight on a route. */
export const planFlight = (x: Pick<SampleFlight, 'air' | 'out' | 'back'>, from: string, to: string, out: Date, back: Date | null) => ({
  out: planLeg(x.air, x.out, from, to, out),
  back: planLeg(x.air, x.back, to, from, back ?? out),
})
