/**
 * One calendar rule for every date picker on the site.
 * The week starts on Saturday in Arabic and Kurdish (as in Iraq) and on Monday in English.
 */
export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6

/** First day of the week for a page language (ar, en, ku, ckb or a full tag like en-GB). */
export const weekStart = (lang: string): WeekStart => (lang.toLowerCase().startsWith('en') ? 1 : 6)

/** Week start for the current page, read from <html lang>. */
export const pageWeekStart = (): WeekStart => weekStart(document.documentElement.lang || 'ar')

/** Empty cells before day 1 of the month that `first` falls in. */
export const leadCells = (first: Date, ws: WeekStart): number => (first.getDay() - ws + 7) % 7

/** Column (0–6) a date sits in. */
export const weekColumn = (d: Date, ws: WeekStart): number => (d.getDay() - ws + 7) % 7

/** Days in the month that `first` falls in. */
export const monthDays = (first: Date): number => new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()

/** The seven weekday names in column order. Jan 7 2024 was a Sunday, so Jan 7 + n has getDay() n. */
export const weekdayNames = (fmt: Intl.DateTimeFormat, ws: WeekStart): string[] =>
  Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 0, 7 + ((ws + i) % 7), 12)))
