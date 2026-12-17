/**
 * Homepage banners: the one banner row under the Flights / Hotels / eSIM search.
 * This file is the only place to change them. The page reads it and builds the carousel.
 *
 *  - Add a banner: add one entry below. Order on the page = order in this list.
 *  - Hide a banner without deleting it: set `on: false`.
 *  - Change where it goes: edit `link` (a page on this site like '/services/esim', or a full deep link).
 *  - Images are the design team's finished banners (CTA baked in), one size for every screen:
 *    3:1, at least 1920 × 640. Put the file in src/assets/live/banners/ and write its path.
 *    `image` is used for every language; add `byLocale` for a language that has its own version.
 *  - `image: null` shows an empty placeholder frame in `tone` (design phase).
 *
 * Current images come from the Rahal AI Brand Kit (SuperQi app banners, December 2026).
 */
import type { Locale } from '../lib/i18n'

export const BANNER_SIZE = { width: 1920, height: 640 } as const

export interface HomeBanner {
  id: string
  on: boolean
  link: string
  alt: Partial<Record<Locale, string>> & { ar: string }
  image: string | null
  byLocale?: Partial<Record<Locale, string>>
  /** Placeholder colour, only used while `image` is null. */
  tone?: 'mint' | 'forest' | 'volt' | 'paper'
}

export const homeBanners: HomeBanner[] = [
  {
    id: 'esim-winter',
    on: true,
    link: '/services/esim',
    alt: { ar: 'eSIM رحّال: أكثر من 190 دولة', en: 'Rahal eSIM: 190+ countries', ku: 'eSIMی ڕەحاڵ: زیاتر لە 190 وڵات' },
    image: 'live/banners/esim-ar.webp',
    byLocale: { en: 'live/banners/esim-en.webp', ku: 'live/banners/esim-ku.webp' },
  },
  {
    id: 'aqsati-zero',
    on: true,
    link: '/services/payments',
    alt: { ar: 'سافر بالأقساط بدون فوائد', en: 'Travel in instalments with 0% interest', ku: 'بە قیست گەشت بکە بەبێ سوود' },
    image: 'live/banners/aqsati-ar.webp',
  },
  {
    id: 'hello27',
    on: true,
    link: '/blog/offers',
    alt: { ar: 'ودّع 2026 بسفرة متنسي: خصم لحد 35 ألف بكود HELLO27', en: 'End 2026 somewhere new: up to 35K IQD off with code HELLO27', ku: 'داشکانی تا 35 هەزار دینار بە کۆدی HELLO27' },
    image: 'live/banners/hello27-ar.webp',
    byLocale: { en: 'live/banners/hello27-en.webp' },
  },
]
