/** Site-wide switches. Change here, not inside components. */

/**
 * Rahal mini app inside SuperQi. Taken from the live rahal.net App Store / Google Play
 * buttons (they both point here). link.qi.iq opens SuperQi on a phone, falls back to the
 * store if SuperQi is not installed, and shows a QR code on desktop.
 */
const superQiMiniApp = 'https://link.qi.iq/app/3488020199034012/h5/'

/** Where a handoff started. Sent as utm_source so the team can see which CTA works. */
export type HandoffSource = 'hero' | 'sticky' | 'menu' | 'header' | 'app' | `service_${string}`

export const config = {
  superQiMiniApp,

  /**
   * Lenis smooth scrolling. OFF by default: on phones and inside in-app webviews
   * it can fight native scrolling. Turn on only after testing on real devices.
   */
  smoothScroll: false,

  /**
   * Number locale. The live site writes every number in Latin digits (24/7, 190, +964…),
   * so the components match it: 'ar-IQ-u-nu-latn' → 123. Use 'ar-IQ' for ١٢٣.
   */
  numberLocale: 'ar-IQ-u-nu-latn',
} as const

/** Deep link into Rahal in SuperQi, tagged with where the visitor tapped. */
export const superQiHref = (source: HandoffSource) =>
  superQiMiniApp + encodeURIComponent(`/index.html?utm_source=website_${source}`)

/** Shared number formatter (respects config.numberLocale). */
export const formatNumber = (n: number, opts?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(config.numberLocale, opts).format(n)
