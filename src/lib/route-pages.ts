/** Route landing pages (/flights/<from>-<to>): the list of pages and city names per language. Data: src/data/route-pages.ts. */
import { ROUTE_PAGES } from '../data/route-pages'
import { placeName } from '../data/places'
import type { Locale } from './i18n'

export type RoutePage = { from: string; to: string; slug: string; path: string; guide: string; esim: string | null; index: boolean }

export function routePages(): RoutePage[] {
  if (!ROUTE_PAGES.on) return []
  return ROUTE_PAGES.from.flatMap((from) => {
    const fromSlug = ROUTE_PAGES.fromSlugs[from]
    if (!fromSlug) return []
    return ROUTE_PAGES.places.map((p) => ({ from, to: p.to, slug: `${fromSlug}-${p.slug}`, path: `/flights/${fromSlug}-${p.slug}`, guide: p.guide, esim: p.esim, index: Boolean((p as { index?: boolean }).index) }))
  })
}

/** City name for an airport or destination code in this language, from src/data/places.ts. */
export const cityName = (code: string, locale: Locale): string => placeName(code, locale)
