/**
 * Homepage banner row (the one banner area, right under the Flights / Hotels / eSIM search). The design team swaps banners here.
 *
 * Each banner is a finished image from the designers (CTA baked in), in three landscape sizes:
 *   lg  1920 × 640  (3:1)   laptops and desktops
 *   md  1536 × 768  (2:1)   tablets
 *   sm  1080 × 608  (16:9)  phones
 * Put the files in src/assets/live/banners/ and set `images` to their paths (e.g. 'live/banners/eid-lg.webp').
 * With `images: null` the slot shows a placeholder frame (design phase).
 * `link` is where the banner's button goes: the offer's page on this site or a deep link, set here per banner
 * (the offers page until each offer has its own). The whole banner is the button.
 */
export interface HomeBanner {
  id: string
  link: string
  alt: { ar: string; en?: string; ku?: string }
  images: { lg: string; md: string; sm: string } | null
  /** Placeholder colour only (ignored once images are set). */
  tone: 'mint' | 'forest' | 'volt' | 'paper'
}

export const homeBanners: HomeBanner[] = [
  { id: 'deal-1', link: '/blog/offers', alt: { ar: 'عرض رحّال 1', en: 'Rahal deal 1', ku: 'ئۆفەری ڕەحال 1' }, images: null, tone: 'mint' },
  { id: 'deal-2', link: '/blog/offers', alt: { ar: 'عرض رحّال 2', en: 'Rahal deal 2', ku: 'ئۆفەری ڕەحال 2' }, images: null, tone: 'forest' },
  { id: 'deal-3', link: '/blog/offers', alt: { ar: 'عرض رحّال 3', en: 'Rahal deal 3', ku: 'ئۆفەری ڕەحال 3' }, images: null, tone: 'volt' },
  { id: 'deal-4', link: '/blog/offers', alt: { ar: 'عرض رحّال 4', en: 'Rahal deal 4', ku: 'ئۆفەری ڕەحال 4' }, images: null, tone: 'paper' },
]
