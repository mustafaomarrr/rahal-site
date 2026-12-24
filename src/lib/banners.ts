/**
 * Which picture and which shape each homepage banner gets on each screen (HomeBanners.astro draws the result).
 * Pure functions, no Astro imports, so they are tested in tests/unit/banners.test.ts.
 */
import type { Locale } from './i18n'

export type BannerScreen = 'phone' | 'tablet' | 'laptop'
export const BANNER_SCREENS: BannerScreen[] = ['phone', 'tablet', 'laptop']

export interface BannerSize {
  width: number
  height: number
}
/** One picture, with an optional version per language. */
export interface BannerArt {
  image: string | null
  byLocale?: Partial<Record<Locale, string>>
}
/** The wide picture for laptops, plus optional pictures for tablets and phones. */
export interface BannerPictures extends BannerArt {
  tablet?: BannerArt
  phone?: BannerArt
}
/** 'placeholder' = a plain frame with the size to export; 'wide' = that screen shows the laptop pictures, whole. */
export type MissingArt = 'placeholder' | 'wide'

const file = (art: BannerArt | undefined, locale: Locale) => art?.byLocale?.[locale] ?? art?.image ?? null
export const sameShape = (a: BannerSize, b: BannerSize) => Math.abs(a.width / a.height - b.width / b.height) < 0.02 * (b.width / b.height)

/** The picture made for this screen: its own, else one from another screen that has the same shape. */
export function bannerFile(b: BannerPictures, screen: BannerScreen, sizes: Record<BannerScreen, BannerSize>, locale: Locale): string | null {
  const own: Record<BannerScreen, BannerArt | undefined> = { laptop: b, tablet: b.tablet, phone: b.phone }
  const order = [screen, ...BANNER_SCREENS.filter((s) => s !== screen && sameShape(sizes[s], sizes[screen]))]
  for (const s of order) {
    const f = file(own[s], locale)
    if (f) return f
  }
  return null
}

/**
 * The row on one screen: its shape and each banner's picture (null = placeholder frame). All banners on a screen
 * share one shape, so the row never jumps in height. A picture is never put in a slot of another shape, so no
 * words are cut off: with missing = 'wide', one missing picture moves that whole screen to the laptop shape.
 */
export function bannerRow(banners: BannerPictures[], screen: BannerScreen, sizes: Record<BannerScreen, BannerSize>, locale: Locale, missing: MissingArt) {
  const files = banners.map((b) => bannerFile(b, screen, sizes, locale))
  if (missing === 'wide' && screen !== 'laptop' && files.includes(null)) {
    return { size: sizes.laptop, files: banners.map((b) => bannerFile(b, 'laptop', sizes, locale)) }
  }
  return { size: sizes[screen], files }
}
