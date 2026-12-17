/** Route landing pages (/flights/<from>-<to>): the list of pages and city names per language. Data: src/data/route-pages.ts. */
import { ROUTE_PAGES } from '../data/route-pages'
import { homeFinder } from '../i18n/pages/home-finder'
import { pick, type Locale } from './i18n'

export type RoutePage = { from: string; to: string; slug: string; path: string; guide: string; esim: string | null }

export function routePages(): RoutePage[] {
  if (!ROUTE_PAGES.on) return []
  return ROUTE_PAGES.from.flatMap((from) => {
    const fromSlug = ROUTE_PAGES.fromSlugs[from]
    if (!fromSlug) return []
    return ROUTE_PAGES.places.map((p) => ({ from, to: p.to, slug: `${fromSlug}-${p.slug}`, path: `/flights/${fromSlug}-${p.slug}`, guide: p.guide, esim: p.esim }))
  })
}

/** City name for an airport or destination code in this language (Sorani from the route data, else the shared search). */
export function cityName(code: string, locale: Locale): string {
  if (locale === 'ku' && ROUTE_PAGES.ku[code]) return ROUTE_PAGES.ku[code]
  const f = pick(homeFinder, locale, 'home-finder')
  return [...f.airports, ...f.places].find((o) => o.code === code)?.city ?? code
}
