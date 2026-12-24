/**
 * eSIM country pages (/services/esim/<slug>): which countries get one, their URL word, travel guide and flight
 * routes. Settings: src/data/esim-country-pages.ts.
 */
import { ESIM_COUNTRY_PAGES } from '../data/esim-country-pages'
import { POPULAR, esimCountries } from '../data/esim-destinations'
import { samplePlans } from '../data/search-sample'
import guides from '../data/guides.json'
import { LOCALES, type Locale } from './i18n'
import { routePages, type RoutePage } from './route-pages'

export type EsimCountryPage = { code: string; slug: string; path: string; index: boolean; locales: readonly Locale[]; guide: string | null; routes: RoutePage[] }

/**
 * The plans on every country page and in My eSIMs, with the price and address of the same plan on /esim/plan/<id>.
 * One price list for all of them: src/data/search-sample.ts. A size that isn't sold there stops the build.
 */
export const countryPlans = ESIM_COUNTRY_PAGES.plans.map((x) => {
  const i = samplePlans.findIndex((s) => s.gb === x.gb && s.days === x.days)
  if (i < 0) throw new Error(`eSIM country pages: no ${x.gb} GB / ${x.days} days plan in search-sample.ts`)
  return { ...samplePlans[i], id: i + 1 }
})
export const planPath = (id: number, country: string) => `/esim/plan/${id}?country=${country}`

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

/** Languages a country's page is built in: Arabic always; English and Kurdish for popular countries (see the settings file). */
const popular = new Set<string>([...POPULAR, ...ESIM_COUNTRY_PAGES.popular])
const localesFor = (code: string, linked: boolean): readonly Locale[] => (ESIM_COUNTRY_PAGES.allLanguages || linked || popular.has(code) ? LOCALES : ['ar'])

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
    const own = routes.filter((r) => r.esim === code)
    return [{ code, slug, path: `/services/esim/${slug}`, index: ESIM_COUNTRY_PAGES.index.includes(code), locales: localesFor(code, Boolean(guide) || own.length > 0), guide, routes: own }]
  })
  return cache
}

/** Path of a country's eSIM page in a language, or null when it has none (regions, the global plan, a language it isn't built in, pages turned off). */
export const esimCountryPath = (code: string, locale: Locale): string | null => esimCountryPages().find((p) => p.code === code && p.locales.includes(locale))?.path ?? null

/** Where the language switch goes: the same page, or the country's eSIM results when its page isn't built in that language. */
export function switchPath(locale: Locale, path: string): string {
  if (!path.startsWith('/services/esim/')) return path
  const page = esimCountryPages().find((p) => p.path === path)
  return !page || page.locales.includes(locale) ? path : `/search/esim?country=${page.code}`
}
