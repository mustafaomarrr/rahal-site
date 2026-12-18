/**
 * eSIM country pages (/services/esim/<slug>): which countries get one, their URL word, travel guide and flight
 * routes. Settings: src/data/esim-country-pages.ts.
 */
import { ESIM_COUNTRY_PAGES } from '../data/esim-country-pages'
import { esimCountries } from '../data/esim-destinations'
import guides from '../data/guides.json'
import { routePages, type RoutePage } from './route-pages'

export type EsimCountryPage = { code: string; slug: string; path: string; index: boolean; guide: string | null; routes: RoutePage[] }

/** Paths under /services/esim that are pages of their own, so no country may take them. */
const TAKEN = new Set(['check', 'data', 'destinations', 'help', 'install', 'regional'])

/** "Côte d’Ivoire" → "cote-d-ivoire": ASCII, lower case, words joined by "-". */
export const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const guideList = guides as { slug: string; country: { en?: string | null } }[]

function guideFor(code: string, enName: string): string | null {
  const set = ESIM_COUNTRY_PAGES.guides[code]
  if (set) return set
  const s = slugify(enName)
  return guideList.find((g) => g.slug === s || slugify(g.country.en ?? '') === s)?.slug ?? null
}

let cache: EsimCountryPage[] | null = null

export function esimCountryPages(): EsimCountryPage[] {
  if (!ESIM_COUNTRY_PAGES.on) return []
  if (cache) return cache
  const routes = routePages()
  const seen = new Set<string>()
  cache = esimCountries('en').flatMap(({ code, name }) => {
    const guide = guideFor(code, name)
    const slug = ESIM_COUNTRY_PAGES.slugs[code] ?? guide ?? slugify(name)
    if (!slug || TAKEN.has(slug) || seen.has(slug)) return []
    seen.add(slug)
    return [{ code, slug, path: `/services/esim/${slug}`, index: ESIM_COUNTRY_PAGES.index.includes(code), guide, routes: routes.filter((r) => r.esim === code) }]
  })
  return cache
}

/** Path of a country's eSIM page, or null when it has none (regions, the global plan, pages turned off). */
export const esimCountryPath = (code: string): string | null => esimCountryPages().find((p) => p.code === code)?.path ?? null
