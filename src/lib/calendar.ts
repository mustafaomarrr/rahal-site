/**
 * One calendar rule for every date picker on the site: where the week starts and what its days are called.
 */
export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6
type Week = { start: WeekStart; days: string[]; full?: string[] }

/**
 * Per language: the first day of the week (6 = Saturday, as in Iraq) and the day names, Sunday first like getDay().
 * Arabic is written the way Rahal's app writes it. Kurdish has short names for the narrow columns of a calendar, and
 * `full` for where a name stands alone. Written here and not taken from the browser, which often has no Kurdish.
 */
const WEEK = {
  ar: { start: 6, days: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] },
  en: { start: 6, days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] },
  ku: {
    start: 6,
    days: ['یەک', 'دوو', 'سێ', 'چوار', 'پێنج', 'هەینی', 'شەممە'],
    full: ['یەکشەممە', 'دووشەممە', 'سێشەممە', 'چوارشەممە', 'پێنجشەممە', 'هەینی', 'شەممە'],
  },
} satisfies Record<string, Week>

const weekOf = (lang: string): Week => {
  const l = lang.toLowerCase().split('-')[0]
  return WEEK[l === 'en' ? 'en' : l === 'ku' || l === 'ckb' ? 'ku' : 'ar']
}

/** First day of the week for a page language (ar, en, ku, ckb or a full tag like en-GB). */
export const weekStart = (lang: string): WeekStart => weekOf(lang).start

/** Week start for the current page, read from <html lang>. */
export const pageWeekStart = (): WeekStart => weekStart(document.documentElement.lang || 'ar')

/** Empty cells before day 1 of the month that `first` falls in. */
export const leadCells = (first: Date, ws: WeekStart): number => (first.getDay() - ws + 7) % 7

/** Column (0–6) a date sits in. */
export const weekColumn = (d: Date, ws: WeekStart): number => (d.getDay() - ws + 7) % 7

/** Days in the month that `first` falls in. */
export const monthDays = (first: Date): number => new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()

/** The seven day names in column order, for the top of a calendar. */
export const weekdayNames = (lang: string): string[] => {
  const { start, days } = weekOf(lang)
  return days.map((_, i) => days[(start + i) % 7])
}

/** One day's name where it stands next to its date ("جمعة 25"). */
export const dayName = (d: Date, lang: string): string => {
  const { days, full = days } = weekOf(lang)
  return full[d.getDay()]
}
