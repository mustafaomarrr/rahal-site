/**
 * Browsers often ship without Kurdish Sorani (ckb) date data and quietly fall back to English
 * ("Dec 24", "Mon"). Use Iraqi Arabic month names there instead, which Sorani readers in Iraq know.
 */
export function dateLocale(intl: string): string {
  const base = intl.split('-u-')[0]
  const lang = base.split('-')[0]
  const has = new Intl.DateTimeFormat(base).resolvedOptions().locale.split('-')[0] === lang
  return `${has ? base : lang === 'ckb' ? 'ar-IQ' : base}-u-nu-latn-ca-gregory`
}

/** Kurdish (Sorani) month names as Iraq uses them, spelled as on the rest of the site. */
const CKB_MONTHS = ['کانوونی دووەم', 'شوبات', 'ئازار', 'نیسان', 'ئایار', 'حوزەیران', 'تەمووز', 'ئاب', 'ئەیلوول', 'تشرینی یەکەم', 'تشرینی دووەم', 'کانوونی یەکەم']

/** A full date, "1 January 2027". Kurdish is written out here, so it reads the same in browsers without Sorani data. */
export function longDate(intl: string): (d: Date) => string {
  if (intl.startsWith('ckb')) return (d) => `${d.getDate()}ی ${CKB_MONTHS[d.getMonth()]}ی ${d.getFullYear()}`
  const f = new Intl.DateTimeFormat(dateLocale(intl), { day: 'numeric', month: 'long', year: 'numeric' })
  return (d) => f.format(d)
}
