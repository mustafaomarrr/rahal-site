/**
 * Homepage banner slot: turns src/data/banners.json into slides.
 * The site never draws a banner itself. Each banner is the design team's finished image (same idea as
 * the weekly SuperQi app banners), exported in three landscape sizes so it reads well on every screen:
 *
 *   desktop  1920 × 640   3:1    laptops and desktops (1024px and wider)
 *   tablet   1536 × 768   2:1    iPad and large phones on their side (768–1023px)
 *   phone    1080 × 608   16:9   phones (up to 767px)
 *
 * Every banner links to its deal page on the site, /deals/<deal> (rahal.net does its own booking),
 * or to the "link" set on its entry (an offer page or deep link).
 * An entry with no art shows an empty size frame (design phase). Spec for designers: docs/BANNERS.md.
 */
import data from '../data/banners.json'
import { localePath, tr, type Locale } from './i18n'

type Loc = { ar?: string | null; en?: string | null; ku?: string | null }

export type BannerSize = 'desktop' | 'tablet' | 'phone'
/** Paths under src/assets/, e.g. "banners/end-year-ar-desktop.webp". */
export type ArtSet = Record<BannerSize, string>

export type BannerEntry = {
  id: string
  active: boolean
  /** ISO date-time. Hidden before this moment. */
  startsAt?: string
  /** ISO date-time. Hidden after this moment (also re-checked in the browser). */
  endsAt?: string
  /** The deal the banner opens on the site: /deals/<deal> (lowercase letters, digits, dashes). */
  deal: string
  /** Optional: where the banner's button goes (an offer page or deep link). Overrides /deals/<deal>. */
  link?: string
  /** What the banner says, for screen readers. Write the banner's own words. */
  alt: Loc
  /** Arabic art is required for a live banner; English is optional (falls back to Arabic). Kurdish uses Arabic. */
  art?: { ar?: ArtSet; en?: ArtSet }
}

export type Slide = { id: string; startsAt?: string; endsAt?: string; deal: string; alt: string; href: string; art?: ArtSet }

export const BANNER_SIZES: { size: BannerSize; w: number; h: number; ratio: string; media?: string; label: Loc }[] = [
  { size: 'desktop', w: 1920, h: 640, ratio: '3:1', media: '(min-width: 64rem)', label: { ar: 'لابتوب', en: 'Laptop', ku: 'لاپتۆپ' } },
  { size: 'tablet', w: 1536, h: 768, ratio: '2:1', media: '(min-width: 48rem)', label: { ar: 'آيباد', en: 'iPad', ku: 'ئایپاد' } },
  { size: 'phone', w: 1080, h: 608, ratio: '16:9', label: { ar: 'موبايل', en: 'Phone', ku: 'مۆبایل' } },
]

/** True while the entry should be on the page at build time. */
export function isLive(e: Pick<BannerEntry, 'active' | 'startsAt' | 'endsAt'>, now = Date.now()): boolean {
  if (!e.active) return false
  if (e.startsAt && Date.parse(e.startsAt) > now) return false
  if (e.endsAt && Date.parse(e.endsAt) <= now) return false
  return true
}

/** On-site deal page (rahal.net does its own booking). */
export const dealPath = (locale: Locale, deal: string) => localePath(locale, `/deals/${deal}`)

export function resolveSlides(entries: BannerEntry[], locale: Locale): Slide[] {
  return entries.filter((e) => isLive(e)).map((e) => ({
    id: e.id,
    startsAt: e.startsAt,
    endsAt: e.endsAt,
    deal: e.deal,
    alt: tr(e.alt, locale),
    art: (locale === 'en' && e.art?.en) || e.art?.ar,
    href: e.link || dealPath(locale, e.deal),
  }))
}

export const homeBanners = (data.home ?? []) as BannerEntry[]
