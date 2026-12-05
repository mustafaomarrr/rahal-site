/** Calendar helpers for the date sheet: Gregorian months, Saturday-first weeks (Iraq), local ISO days. */
import { addDays, fromISO, toISO } from './planner'

export type Locale = 'ar' | 'en' | 'ku'
const intlLocale = (l: Locale) => (l === 'ar' ? 'ar-IQ-u-nu-latn-ca-gregory' : l === 'ku' ? 'ckb-IQ-u-nu-latn-ca-gregory' : 'en-GB')

/** Saturday = 0 … Friday = 6 */
export const weekIndex = (d: Date) => (d.getDay() + 1) % 7

export function monthGrid(year: number, month: number): (string | null)[] {
  const first = new Date(year, month, 1)
  const days = new Date(year, month + 1, 0).getDate()
  const cells: (string | null)[] = Array.from({ length: weekIndex(first) }, () => null)
  for (let d = 1; d <= days; d++) cells.push(toISO(new Date(year, month, d)))
  while (cells.length % 7) cells.push(null)
  return cells
}

export function monthLabel(year: number, month: number, l: Locale) {
  return new Intl.DateTimeFormat(intlLocale(l), { month: 'long', year: 'numeric' }).format(new Date(year, month, 15))
}

/** Narrow weekday headers starting on Saturday. */
export function weekdayHeaders(l: Locale) {
  const sat = new Date(2027, 0, 2) // a Saturday
  return Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(intlLocale(l), { weekday: 'narrow' }).format(new Date(sat.getFullYear(), 0, 2 + i)))
}

export function longDate(iso: string, l: Locale) {
  return new Intl.DateTimeFormat(intlLocale(l), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(fromISO(iso))
}

export function shortDate(iso: string, l: Locale) {
  return new Intl.DateTimeFormat(intlLocale(l), { day: 'numeric', month: 'short' }).format(fromISO(iso))
}

/** Compact range: «14–21 كانون الأول» in one month, «28 كانون الأول – 4 كانون الثاني» across months. */
export function dateRange(a: string, b: string, l: Locale) {
  const f = new Intl.DateTimeFormat(intlLocale(l), { day: 'numeric', month: 'short' })
  try {
    return f.formatRange(fromISO(a), fromISO(b))
  } catch {
    return `${f.format(fromISO(a))} – ${f.format(fromISO(b))}`
  }
}

export const todayISO = () => toISO(new Date())
export { addDays }
