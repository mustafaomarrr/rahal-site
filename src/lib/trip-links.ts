/**
 * Builds the links between one destination's pages (travel guide, flights, hotels, eSIM) from data.
 * Settings: src/data/trip-links.ts. Links to search results are marked `search` (those pages carry noindex,
 * so links to them get rel="nofollow"); links to route pages respect each route's own index flag the same way.
 */
import { TRIP_LINKS, GUIDE_COUNTRY } from '../data/trip-links'
import { COUNTRY_CODES } from '../data/countries'
import { places, say, type Place } from '../data/places'
import guides from '../data/guides.json'
import { routePages } from './route-pages'
import { fold } from './search'
import { tr, type Locale } from './i18n'
import { esimCountryPages } from './esim-country-pages'

export type TripKind = 'flights' | 'hotels' | 'esim' | 'guide'
/** One link. `path` is unprefixed (wrap it in localePath). `follow: false` = the target carries noindex. */
export type TripLink = { kind: TripKind; path: string; follow: boolean }
export type Trip = { iso: string; country: string; city: string | null; links: TripLink[] }

type GuideRow = { slug: string; country: { ar: string; en?: string | null; ku?: string | null } }
const guideList = guides as GuideRow[]
const cities = places.filter((p): p is Place & { country: string } => p.kind === 'city' && Boolean(p.country))
const esimCountries = new Set(COUNTRY_CODES)

export const guideCountry = (slug: string): string | null => GUIDE_COUNTRY[slug] ?? null
const guideOf = (iso: string) => guideList.find((g) => GUIDE_COUNTRY[g.slug] === iso) ?? null

/** Main city of a country: the one with a route page first, else the first in places.ts. */
function cityOf(iso: string) {
  const inCountry = cities.filter((c) => c.country === iso)
  const routes = routePages().filter((r) => r.from === TRIP_LINKS.from)
  return inCountry.find((c) => routes.some((r) => r.to === c.code)) ?? inCountry[0] ?? null
}

function countryName(iso: string, locale: Locale): string {
  const g = guideOf(iso)
  if (g) return tr(g.country, locale)
  const esim = places.find((p) => p.kind === 'esim' && p.code === iso)
  if (esim) return say(esim.name, locale)
  try {
    return new Intl.DisplayNames([locale === 'ku' ? 'ckb' : locale], { type: 'region' }).of(iso) ?? iso
  } catch {
    return iso
  }
}

/** Links for a country, leaving out the page you are on (`skip`). */
export function tripFor(iso: string | null | undefined, locale: Locale, skip: TripKind[] = []): Trip | null {
  if (!TRIP_LINKS.on || !iso) return null
  const city = cityOf(iso)
  const guide = guideOf(iso)
  const links: TripLink[] = []
  if (city) {
    const route = routePages().find((r) => r.from === TRIP_LINKS.from && r.to === city.code)
    links.push(route ? { kind: 'flights', path: route.path, follow: route.index } : { kind: 'flights', path: `/search/flights?from=${TRIP_LINKS.from}&to=${city.code}`, follow: false })
    links.push({ kind: 'hotels', path: `/search/hotels?dest=${city.code}`, follow: false })
  }
  if (esimCountries.has(iso)) {
    const own = TRIP_LINKS.esimCountryPath?.(iso.toLowerCase())
    const page = own ? null : esimCountryPages().find((p) => p.code === iso && p.locales.includes(locale))
    links.push(own ? { kind: 'esim', path: own, follow: true } : page ? { kind: 'esim', path: page.path, follow: page.index } : { kind: 'esim', path: `/search/esim?country=${iso}`, follow: false })
  }
  if (guide) links.push({ kind: 'guide', path: `/travel-guide/${guide.slug}`, follow: true })
  return { iso, country: countryName(iso, locale), city: city ? say(city.name, locale) : null, links: links.filter((l) => !skip.includes(l.kind)) }
}

/** Every way a place can be written (city and country names in all languages, URL words), folded for matching. */
const names: { iso: string; words: string[] }[] = [
  ...cities.map((c) => ({ iso: c.country, words: [c.name.ar, c.name.en, c.name.ku] })),
  ...guideList.map((g) => ({ iso: GUIDE_COUNTRY[g.slug], words: [g.country.ar, g.country.en, g.country.ku, g.slug.replace(/-/g, ' ')] })),
]
  .filter((n) => n.iso)
  .map((n) => ({ iso: n.iso, words: n.words.filter((w): w is string => Boolean(w)).map(fold).filter((w) => w.length > 2) }))

/** The one country a blog post is about, from its title and URL (or set by hand); null when none or several. */
export function postCountry(post: { slug: string; category?: string | null; title: { ar?: string | null; en?: string | null; ku?: string | null } }): string | null {
  if (!TRIP_LINKS.on || !TRIP_LINKS.blogBox || TRIP_LINKS.blogSkip.includes(post.category ?? '')) return null
  if (post.slug in TRIP_LINKS.postCountry) return TRIP_LINKS.postCountry[post.slug] || null
  const text = ` ${fold([post.title.ar, post.title.en, post.title.ku, post.slug.replace(/-/g, ' ')].filter(Boolean).join(' '))} `
  const found = new Set(names.filter((n) => n.words.some((w) => text.includes(` ${w} `))).map((n) => n.iso))
  return found.size === 1 ? [...found][0] : null
}
