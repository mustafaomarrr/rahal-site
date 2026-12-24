/**
 * Offers page (/offers, Dec 18 2026): every running offer and promo code in one place, Booking/Klook style.
 * The page reads only this file. Offers come from two places:
 *  1. src/data/offers.json: offers imported from live rahal.net (don't edit it, the importer rewrites it).
 *  2. A homepage banner (src/data/home-banners.ts) that sets `offer`: when no imported offer carries its code,
 *     add it to BANNER_OFFERS below and the card takes its title and picture from the banner itself.
 *
 * OFFER_EXTRAS adds what the import doesn't carry, per offer id (the slug in offers.json):
 *  - Title and short line in English or Kurdish (`title` / `summary`), only for languages the live offer has none in.
 *  - Valid dates: `from` / `until` as 'YYYY-MM-DD' (Baghdad date). Leave them out when Rahal hasn't published them.
 *    A card shows while the offer is running and today is between `from` and `until`. On the day after `until` it
 *    hides by itself, in the browser too, with no rebuild.
 *  - Image: a path under src/assets/live/, drawn 3:1. Without one the card shows a placeholder frame.
 *  - Button (optional, off by default): `on`, the label in each language and where it goes. Without it the card
 *    links to the offer's own page when there is one.
 *
 * The build stops when a banner's `offer`, or a promo code written in a banner's text, has no running offer here.
 */
import type { Locale } from '../lib/i18n'
import imported from './offers.json'
import { homeBanners } from './home-banners'

export type OfferService = 'flights' | 'hotels' | 'esim'
export const OFFER_SERVICES: OfferService[] = ['flights', 'hotels', 'esim']

type Text = Partial<Record<Locale, string | null>> & { ar: string }

export interface OfferButton {
  on: boolean
  label: Text
  /** A page on this site ('/services/hotels') or a full link. */
  link: string
}

export interface OfferExtra {
  title?: Partial<Record<Locale, string>>
  summary?: Partial<Record<Locale, string>>
  from?: string
  until?: string
  image?: string
  byLocale?: Partial<Record<Locale, string>>
  button?: OfferButton
}

/** Offers known only from a homepage banner. `banner` is the banner's id; the code must match the banner text. */
export interface BannerOffer {
  id: string
  banner: string
  codes: string[]
  services: OfferService[]
}

export const BANNER_OFFERS: BannerOffer[] = [
  // Services are not stated on the banner, so it shows under "All" only until the Rahal team confirms them.
  { id: 'hello27', banner: 'hello27', codes: ['HELLO27'], services: [] },
]

export const OFFER_EXTRAS: Record<string, OfferExtra> = {
  // The card draws its picture 3:1; the homepage banner is 2:1, so the card keeps the 3:1 version.
  hello27: { image: 'live/banners/hello27-ar.webp', byLocale: { en: 'live/banners/hello27-en.webp' } },
  // The final draw date comes from the offer's own post (see statusNote in offers.json).
  'rahal-november-draw-win-million-dinar': { until: '2026-11-30' },
  // Live in Arabic only. English and Sorani translated from its Arabic title and line (Sorani: DRAFT for Rahal team review).
  'rahal-payday40-promo-code': {
    title: {
      en: 'Payday offer: up to 40,000 IQD off flights and hotels with codes PAYDAY40 and LOYAL40',
      ku: 'ئۆفەری مووچە: تا 40 هەزار دینار داشکاندن لەسەر فڕین و هوتێل بە کۆدی PAYDAY40 و LOYAL40',
    },
    summary: {
      en: 'The payday offer from Rahal inside SuperQi: use code PAYDAY40 if you are a new user or LOYAL40 if you are an existing one, and get up to 40,000 IQD off your flight and hotel booking.',
      ku: 'ئۆفەری مووچە لە ڕەحاڵەوە لە ناو SuperQi: بەکارهێنەری نوێ کۆدی PAYDAY40 و بەکارهێنەری ئێستا کۆدی LOYAL40 بەکاربهێنە، و تا 40 هەزار دینار داشکاندن لەسەر حجزی فڕین و هوتێل وەربگرە.',
    },
  },
}

export interface Offer {
  id: string
  codes: string[]
  title: Text
  summary: Text | null
  /** Arabic terms from the live offer (the live site has them in Arabic only); null = not published yet. */
  terms: string[] | null
  services: OfferService[]
  running: boolean
  from: string | null
  until: string | null
  image: string | null
  byLocale?: Partial<Record<Locale, string>>
  button: OfferButton | null
  /** The offer's own page on this site, when it has one. */
  page: string | null
}

const isService = (s: string): s is OfferService => (OFFER_SERVICES as string[]).includes(s)
/** The live text, with `extra` filling only the languages it leaves empty. */
const filled = (live: Text, extra?: Partial<Record<Locale, string>>): Text => ({ ar: live.ar, en: live.en || extra?.en, ku: live.ku || extra?.ku })
const unique = (xs: string[]) => [...new Set(xs.map((x) => x.trim()).filter(Boolean))]

function fromImport(o: (typeof imported)[number]): Offer {
  const x = OFFER_EXTRAS[o.slug] ?? {}
  return {
    id: o.slug,
    codes: o.codes,
    title: filled(o.title as Text, x.title),
    summary: filled(o.excerpt as Text, x.summary),
    terms: o.bullets.length ? unique(o.bullets) : null,
    services: o.tags.filter(isService),
    running: o.status === 'active',
    from: x.from ?? null,
    until: x.until ?? null,
    image: x.image ?? null,
    byLocale: x.byLocale,
    button: x.button ?? null,
    page: `/blog/offers/${o.slug}`,
  }
}

function fromBanner(b: BannerOffer): Offer {
  const banner = homeBanners.find((h) => h.id === b.banner)
  if (!banner) throw new Error(`offers.ts: banner "${b.banner}" (offer "${b.id}") is not in home-banners.ts`)
  const x = OFFER_EXTRAS[b.id] ?? {}
  return {
    id: b.id,
    codes: b.codes,
    title: banner.alt,
    summary: null,
    terms: null,
    services: b.services,
    running: banner.on,
    from: x.from ?? null,
    until: x.until ?? null,
    image: x.image ?? banner.image,
    byLocale: x.byLocale ?? banner.byLocale,
    button: x.button ?? null,
    page: null,
  }
}

export const OFFERS: Offer[] = [...BANNER_OFFERS.map(fromBanner), ...imported.map(fromImport)]

/** Today's date in Baghdad as 'YYYY-MM-DD'. */
export const baghdadToday = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Baghdad' }).format(d)

/** Running and inside its dates on `today`. */
export const isLive = (o: Pick<Offer, 'running' | 'from' | 'until'>, today: string) => o.running && (!o.from || o.from <= today) && (!o.until || today <= o.until)

/** Promo codes are written in capitals with digits, like HELLO27 or AHLAN31. */
const CODE_RE = /\b[A-Z]{3,}[0-9]{2,}\b/g

/** Every banner's `offer` and every code in a banner's text must belong to a running offer. Returns the problems. */
export function bannerOfferProblems(): string[] {
  const running = OFFERS.filter((o) => o.running)
  const codes = new Set(running.flatMap((o) => o.codes))
  const problems: string[] = []
  for (const b of homeBanners.filter((h) => h.on)) {
    if (b.offer && !running.some((o) => o.id === b.offer)) problems.push(`banner "${b.id}": offer "${b.offer}" is not a running offer`)
    const inText = unique(Object.values(b.alt).flatMap((t) => (t ?? '').match(CODE_RE) ?? []))
    for (const c of inText) if (!codes.has(c)) problems.push(`banner "${b.id}": code ${c} has no running offer`)
  }
  return problems
}
