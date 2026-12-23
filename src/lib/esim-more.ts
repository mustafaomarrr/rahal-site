/**
 * Every eSIM country and bundle that the search box's country list doesn't show at first (about 190 of them).
 * They reach the page as a small JSON file (src/pages/data/esim-more.[locale].json.ts), fetched the first time
 * someone types in the list, so the ~190 rows don't sit in the HTML of every page that has the search box.
 */
import { placesFor, places, say } from '../data/places'
import { REGIONS, GLOBAL, esimCountries, esimSearchWords } from '../data/esim-destinations'
import type { Locale } from './i18n'

/** [code, name, line, globe (1) or country (0), search words] */
export type EsimMoreRow = [code: string, name: string, line: string, globe: 0 | 1, hay: string]

export function esimMore(locale: Locale): EsimMoreRow[] {
  const shown = new Set(placesFor('esim', locale).map((c) => c.code))
  const localLine = say(places.find((p) => p.code === 'TR')!.line, locale)
  const hay = (code: string) => esimSearchWords(code).join(' ')
  return [
    ...esimCountries(locale).map((c): EsimMoreRow => [c.code, c.name, c.regions[0] ?? localLine, 0, hay(c.code)]),
    ...[...REGIONS, GLOBAL].map((r): EsimMoreRow => [r.code, say(r.name, locale), say(r.line, locale), 1, hay(r.code)]),
  ].filter((r) => !shown.has(r[0]))
}
