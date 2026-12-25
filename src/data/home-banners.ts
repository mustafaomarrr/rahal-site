/**
 * Homepage banners: the one banner row under the Flights / Hotels / eSIM search.
 * This file is the only place to change them. The page reads it and builds the carousel.
 *
 *  - Add a banner: add one entry below. Order on the page = order in this list.
 *  - Hide a banner without deleting it: set `on: false`.
 *  - Change where it goes: edit `link` (a page on this site like '/services/esim', or a full deep link).
 *  - Images are the design team's finished banners (CTA baked in), in ONE size for phones, tablets and laptops:
 *      2:1, export 2400 × 1200 → `image` (picked Dec 25 2026).
 *    Keep words, logo and button 120 from every edge. Smallest words: 100 tall type, because a phone draws the banner
 *    about 350 wide, where 100 becomes 14 to 15. Aim for 250 KB or less (WebP or JPG); the site makes the smaller copies
 *    each screen downloads. Put the files in src/assets/live/banners/ and write their paths. The build stops if a file
 *    has the wrong shape (the SuperQi app banner, 3:1, needs its own 2:1 version here).
 *    `image` is used for every language; add `byLocale` for a language that has its own version.
 *  - A banner can still have its own picture for one screen (`phone` or `tablet`: { image }), in that screen's shape
 *    in BANNER_SIZES. BANNER_SETTINGS.missingArt decides what a screen shows while a picture in its shape is missing.
 *  - `image: null` shows an empty placeholder frame in `tone` (design phase).
 *  - Button (optional, off by default): most banners already have their button drawn in the image, so
 *    this stays `on: false`. Turn it on for a banner whose image has no button, and the site draws a real,
 *    clickable button on top of it: set `on: true`, the label in each language, where it sits and its colour.
 *    `link` is optional: without it the button goes where the banner goes.
 *  - Offer (optional): a banner that advertises a promo code sets `offer` to its id in src/data/offers.ts, and
 *    usually links to '/offers#offer-<id>'. The build stops if a code written in `alt` has no running offer.
 *  - How the whole row behaves is in BANNER_SETTINGS just below (banners per screen, auto-play).
 *
 * Current images (banners/2x1/) are stand-ins, cut and extended from the Rahal AI Brand Kit's 3:1 SuperQi banners
 * (December 2026), until the design team's own 2400 × 1200 versions are in.
 */
import type { Locale } from '../lib/i18n'
import type { BannerPictures, BannerScreen, BannerSize, MissingArt } from '../lib/banners'

/**
 * The banner's shape on each screen, and the size to export it at (twice the size it is drawn at, so it stays sharp).
 * Phones: under 768px. Tablets: 768 to 1023px. Laptops: 1024px and wider.
 * All three share one shape, so every banner needs only its `image`.
 */
export const BANNER_SIZES: Record<BannerScreen, BannerSize> = {
  phone: { width: 2400, height: 1200 },
  tablet: { width: 2400, height: 1200 },
  laptop: { width: 2400, height: 1200 },
}
/** Widths made for each banner picture; the browser downloads the one that fits the slot on that screen. */
export const BANNER_WIDTHS = [480, 720, 960, 1200, 1600, 2400] as const

/**
 * Settings for the whole banner row.
 *  - perView: how many banners fit on one screen, per screen size. With 1, a banner fills the page column on laptops
 *    (nothing shows past the column) and the next one peeks in on phones and tablets (laptop was 2 until Dec 23).
 *  - autoplay: move to the next banner by itself every `autoplaySeconds` (it pauses on hover, touch,
 *    keyboard focus, a hidden tab, the pause button under the row, and for people who turned on reduced motion).
 *    Off by default.
 *  - missingArt: what phones and tablets show while a banner has no picture in their shape. 'placeholder' = a plain frame
 *    with the size to export (design phase). 'wide' = the whole row on that screen shows the laptop pictures, small but
 *    complete. Use 'wide' if the site goes live before every banner has its phone picture.
 */
export const BANNER_SETTINGS: {
  perView: { phone: number; tablet: number; laptop: number }
  autoplay: boolean
  autoplaySeconds: number
  missingArt: MissingArt
} = {
  perView: { phone: 1, tablet: 1, laptop: 1 },
  autoplay: false,
  autoplaySeconds: 6,
  missingArt: 'wide',
}

export type BannerButtonPosition = 'bottom-start' | 'bottom-center' | 'bottom-end' | 'middle-start' | 'middle-end'

export interface BannerButton {
  on: boolean
  label: Partial<Record<Locale, string>> & { ar: string }
  /** Where the button goes; leave out to use the banner's own link. */
  link?: string
  /** Start = the reading start (right in Arabic and Kurdish, left in English). Default 'bottom-start'. */
  position?: BannerButtonPosition
  /** 'volt' (green), 'forest' (dark) or 'paper' (white). Default 'volt'. */
  style?: 'volt' | 'forest' | 'paper'
}

export interface HomeBanner extends BannerPictures {
  id: string
  on: boolean
  link: string
  alt: Partial<Record<Locale, string>> & { ar: string }
  /** Placeholder colour, only used while a picture is missing. */
  tone?: 'mint' | 'forest' | 'volt' | 'paper'
  /** Optional button drawn by the site on top of the banner (off by default). */
  button?: BannerButton
  /** The offer this banner advertises (an id in src/data/offers.ts). The build checks it, and any promo code in `alt`. */
  offer?: string
}

export const homeBanners: HomeBanner[] = [
  {
    id: 'esim-winter',
    on: true,
    link: '/services/esim',
    alt: { ar: 'eSIM رحّال: أكثر من 190 دولة', en: 'Rahal eSIM: 190+ countries', ku: 'eSIMی ڕەحاڵ: زیاتر لە 190 وڵات' },
    image: 'live/banners/2x1/esim-ar.webp',
    byLocale: { en: 'live/banners/2x1/esim-en.webp', ku: 'live/banners/2x1/esim-ku.webp' },
    button: { on: false, label: { ar: 'شوف الباقات', en: 'See plans', ku: 'پاکێجەکان ببینە' }, position: 'bottom-start', style: 'volt' },
  },
  {
    id: 'aqsati-zero',
    on: true,
    link: '/services/payments',
    alt: { ar: 'سافر بالأقساط بدون فوائد', en: 'Travel in instalments with 0% interest', ku: 'بە قیست گەشت بکە بەبێ سوود' },
    image: 'live/banners/2x1/aqsati-ar.webp',
    button: { on: false, label: { ar: 'اعرف أكثر', en: 'Learn more', ku: 'زیاتر بزانە' }, position: 'bottom-start', style: 'forest' },
  },
  {
    id: 'hello27',
    on: false, // The offer has ended (December plan, Dec 16 2026). Off also moves it to ended on the offers page and stops its code at checkout.
    link: '/offers#offer-hello27',
    offer: 'hello27',
    alt: { ar: 'ودّع 2026 بسفرة متنسي: خصم لحد 35 ألف بكود HELLO27', en: 'End 2026 somewhere new: up to 35K IQD off with code HELLO27', ku: 'داشکانی تا 35 هەزار دینار بە کۆدی HELLO27' },
    image: 'live/banners/2x1/hello27-ar.webp',
    byLocale: { en: 'live/banners/2x1/hello27-en.webp' },
  },
]
