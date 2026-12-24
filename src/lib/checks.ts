/**
 * What the checkout forms accept. Pure checks, no page: each field answers with the name of its problem (the words
 * are in src/i18n/pages/account.ts) or null when it is fine. Digits may be typed in Arabic or Kurdish.
 */
import { cleanName, validName } from '../scripts/account-store'
import { parseDay } from './day-price'
import { toLatinDigits } from './digits'

export type TravellerType = 'adult' | 'child' | 'infant'
export type Problem = 'required' | 'name' | 'phone' | 'email' | 'passport' | 'expiry' | 'age'
export type TripDays = { type: TravellerType; /** The day they travel. */ travel: Date; /** The trip's last day. */ last: Date; now?: Date }

/** Copied numbers often carry invisible direction marks. */
const tidy = (s: string) => toLatinDigits(s).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim()

/** Iraqi mobiles as people write them (+964, 00964, 0770…, 770…), or any other country's number with its code. */
export function validPhone(raw: string) {
  const s = tidy(raw).replace(/[\s().-]/g, '')
  return /^(?:(?:\+|00)?964)?0?7\d{9}$/.test(s) || /^(?:\+|00)(?!964)[1-9]\d{6,14}$/.test(s)
}
export const validEmail = (raw: string) => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(raw.trim())
/** 6 to 9 English letters and digits, with at least one digit. */
export const validPassport = (raw: string) => /^(?=.*\d)[A-Za-z0-9]{6,9}$/.test(tidy(raw).replace(/\s/g, ''))

/** Full years on a day; negative when born after it. */
export function ageOn(born: Date, day: Date) {
  const before = day.getMonth() < born.getMonth() || (day.getMonth() === born.getMonth() && day.getDate() < born.getDate())
  return day.getFullYear() - born.getFullYear() - (before ? 1 : 0)
}
/** Airline ages on the travel day: infants under 2, children 2 to 11, adults 12 and over. */
export const ageFits = (age: number, type: TravellerType) => (type === 'infant' ? age >= 0 && age < 2 : type === 'child' ? age >= 2 && age < 12 : age >= 12)

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

/** One checkout field: `k` is its data-k, dates come as yyyy-mm-dd. */
export function fieldProblem(k: string, value: string, trip: TripDays): Problem | null {
  const v = value.trim()
  if (!v) return 'required'
  if (k === 'first' || k === 'last') return validName(cleanName(v)) ? null : 'name'
  if (k === 'phone') return validPhone(v) ? null : 'phone'
  if (k === 'email') return validEmail(v) ? null : 'email'
  if (k === 'passport') return validPassport(v) ? null : 'passport'
  if (k === 'expiry') {
    const d = parseDay(v)
    return d && d > startOfDay(trip.last) ? null : 'expiry'
  }
  if (k === 'dob') {
    const d = parseDay(v)
    return d && d < startOfDay(trip.now ?? new Date()) && ageFits(ageOn(d, trip.travel), trip.type) ? null : 'age'
  }
  return null
}

/** Card expiry as MM/YY: a real month, not over yet, and not decades away. */
export function validCardExpiry(raw: string, now = new Date()) {
  const m = /^(\d{2})\/(\d{2})$/.exec(raw)
  if (!m) return false
  const month = Number(m[1])
  const months = (2000 + Number(m[2]) - now.getFullYear()) * 12 + month - 1 - now.getMonth()
  return month >= 1 && month <= 12 && months >= 0 && months <= 20 * 12
}
