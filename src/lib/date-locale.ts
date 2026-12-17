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
