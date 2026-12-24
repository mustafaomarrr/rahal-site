/**
 * What a regional eSIM covers, in words: how many countries ("32 دولة") and their names, sorted. The regional page,
 * the results, the plan page and checkout all show this. The global plan lists no names: it covers every country.
 */
import { GLOBAL, REGIONS, countriesOf, esimName } from '../data/esim-destinations'
import { regionalPlans } from '../data/search-sample'
import { esimRegional } from '../i18n/pages/esim-regional'
import { formatNumber, pick, type Locale } from './i18n'

export function regionCovers(code: string, locale: Locale): { codes: string[]; count: string; names: string[] } | null {
  const r = [...REGIONS, GLOBAL].find((x) => x.code === code)
  if (!r) return null
  const t = pick(esimRegional, locale, 'esim-regional')
  const coll = new Intl.Collator(locale === 'ku' ? 'ckb' : locale)
  const codes = countriesOf(r)
  const n = codes.length
  return {
    codes,
    count: (locale === 'ar' && n >= 3 && n <= 10 ? t.plans.coversFew : t.plans.covers).replace('{n}', formatNumber(n, locale)),
    names: r.countries.length ? codes.map((c) => esimName(c, locale)).sort((a, b) => coll.compare(a, b)) : [],
  }
}

/** Region code to "32 دولة", for every region that has plans. */
export const regionCounts = (locale: Locale): Record<string, string> => Object.fromEntries(Object.keys(regionalPlans).map((c) => [c, regionCovers(c, locale)?.count ?? '']))
