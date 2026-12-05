/**
 * Build-time props for the Trip Planner island: localized places/countries with small thumbnails,
 * Iraqi origin airports and the planner copy. Keeps the island payload small (only one locale).
 */
import { getImage } from 'astro:assets'
import guides from '../data/guides.json'
import { COUNTRY_CODES } from '../data/countries'
import { IRAQI_AIRPORTS, PLACES } from '../data/places'
import { ui } from '../i18n/ui'
import { localePath, pick, type Locale } from './i18n'
import { liveImage } from './images'
import { packPlaces } from './pack'
import type { Service } from './planner'

const dnLocale = (l: Locale) => (l === 'ku' ? 'ckb' : l)

export async function guideThumbs(width = 96) {
  const out = new Map<string, string>()
  for (const g of guides) {
    const img = liveImage(g.photo ?? g.hero)
    if (img) out.set(g.slug, (await getImage({ src: img, width, format: 'webp', quality: 70 })).src)
  }
  return out
}

export async function plannerProps(locale: Locale, page: string, variant: 'compact' | 'full' = 'compact', defaultService: Service = 'flights') {
  const t = pick(ui, locale, 'ui')
  const names = { ar: new Intl.DisplayNames(['ar'], { type: 'region' }), en: new Intl.DisplayNames(['en'], { type: 'region' }), ku: new Intl.DisplayNames(['ckb'], { type: 'region' }) }
  const dn = new Intl.DisplayNames([dnLocale(locale)], { type: 'region' })
  const thumbs = await guideThumbs()
  const ccGuide = new Map<string, string>()
  for (const p of PLACES) if (p.guide && !ccGuide.has(p.cc)) ccGuide.set(p.cc, p.guide)
  const popularCc = new Set(PLACES.filter((p) => p.popular).map((p) => p.cc))
  const places = PLACES.map((p) => ({
    id: p.id,
    iata: p.iata,
    name: p.name[locale],
    country: dn.of(p.cc) ?? p.cc,
    thumb: p.guide ? thumbs.get(p.guide) : undefined,
    popular: p.popular,
    keywords: [p.name.ar, p.name.en, p.name.ku, names.ar.of(p.cc) ?? '', names.en.of(p.cc) ?? '', names.ku.of(p.cc) ?? ''],
  }))
  const countries = COUNTRY_CODES.map((cc) => ({
    id: cc,
    name: dn.of(cc) ?? cc,
    country: '',
    thumb: ccGuide.has(cc) ? thumbs.get(ccGuide.get(cc)!) : undefined,
    popular: popularCc.has(cc),
    keywords: [names.ar.of(cc) ?? '', names.en.of(cc) ?? '', names.ku.of(cc) ?? '', cc],
  })).sort((a, b) => a.name.localeCompare(b.name, dnLocale(locale)))
  return {
    locale,
    page,
    variant,
    defaultService,
    copy: { ...t.planner, close: t.a11y.close },
    origins: IRAQI_AIRPORTS.map((o) => ({ id: o.id, iata: o.iata, name: o.name[locale], note: 'note' in o ? o.note : undefined })),
    places: packPlaces(places),
    countries: packPlaces(countries),
    esimHref: localePath(locale, '/services/esim') + '#checker',
  }
}
