/** Rules every booking step shares: how many people a trip takes and until when a hotel cancels for free. */
import type { People } from './price'

/** Most travellers one booking takes; checkout has this many forms. */
export const MAX_TRAVELLERS = 9

/** "2-1-0" → [2, 1, 0]; a missing or broken part takes its default. */
const counts = (raw: string | null | undefined, defaults: number[]) => {
  const parts = (raw ?? '').split('-')
  return defaults.map((d, i) => {
    const n = parts[i]?.trim() ? Math.floor(Number(parts[i])) : NaN
    return Number.isFinite(n) && n >= 0 ? n : d
  })
}

/** ?people=adults-children-infants. At least one adult, nine people at most; on a flight every infant needs an adult's lap. */
export function tripPeople(raw: string | null | undefined, laps = true): People {
  const [a, c, i] = counts(raw, [1, 0, 0])
  const adults = Math.min(MAX_TRAVELLERS, Math.max(1, a))
  const children = Math.min(MAX_TRAVELLERS - adults, c)
  const infants = Math.min(MAX_TRAVELLERS - adults - children, laps ? Math.min(i, adults) : i)
  return { adults, children, infants }
}

/** ?people=adults-children-rooms for a hotel, with the same limit on guests. */
export function hotelPeople(raw: string | null | undefined): { adults: number; children: number; rooms: number } {
  const [a, c, r] = counts(raw, [2, 0, 1])
  const adults = Math.min(MAX_TRAVELLERS, Math.max(1, a))
  return { adults, children: Math.min(MAX_TRAVELLERS - adults, c), rooms: Math.min(MAX_TRAVELLERS, Math.max(1, r)) }
}

/** Last day to cancel for free (`days` before check-in), or null when that day has already passed. */
export function freeCancelBy(checkIn: Date, days: number, now = new Date()): Date | null {
  const by = new Date(checkIn.getFullYear(), checkIn.getMonth(), checkIn.getDate() - days)
  return by < new Date(now.getFullYear(), now.getMonth(), now.getDate()) ? null : by
}
