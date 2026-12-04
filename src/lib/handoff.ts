/**
 * Deep-link builder for the one core path: website → Rahal mini-app inside SuperQi.
 *
 * Canonical pattern (V2-xx in DECISIONS): link.qi.iq, exactly as the live site links to it.
 *   https://link.qi.iq/app/3488020199034012/h5/%2Findex.html%3Futm_source%3D<source>
 * link.qi.iq opens SuperQi on a phone, falls back to the store when SuperQi is missing,
 * and shows a QR code on desktop.
 *
 * UTM convention copied from the live site (single utm_source, underscores):
 *   website_<placement>_<page>[_<detail>]_<locale>
 *   live examples: website_app_showcase_home_appstore, website_esim_guide_blog_ar, website_aqsati_blog_ar
 *
 * Intent (destination, dates…) is NOT passed: nothing confirms the mini-app reads parameters
 * (QUESTIONS: deep-link parameters). The handoff sheet shows the summary instead.
 */

export const MINI_APP_ID = '3488020199034012'
export const MINI_APP_BASE = `https://link.qi.iq/app/${MINI_APP_ID}/h5/`

/** Store links from the live /api/ui-content?section=app_showcase payload and /openapp/rahal. */
export const STORES = {
  appstore: 'https://apps.apple.com/iq/app/superqi/id6450545056',
  playstore: 'https://play.google.com/store/apps/details?id=iq.qicard.qipay.prod',
} as const

export type Locale = 'ar' | 'en' | 'ku'

export type HandoffTarget = {
  /** Page id, e.g. "home", "esim", "flights", "offers", "guide_turkey". */
  page: string
  /** Where on the page, e.g. "hero_planner", "app_band", "sticky", "offer_card". */
  placement: string
  locale: Locale
  /** Optional extra token, e.g. an offer code ("ahlan31") or a store ("appstore"). */
  detail?: string
}

/** Lowercase ASCII token: letters, digits and underscores only. */
export function utmToken(value: string): string {
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40)
}

export function utmSource({ page, placement, locale, detail }: HandoffTarget): string {
  const parts = ['website', placement, page, detail, locale].filter(Boolean).map((p) => utmToken(String(p)))
  return parts.filter(Boolean).join('_')
}

/** The link that opens Rahal in SuperQi, tagged with where the visitor tapped. */
export function superQiLink(target: HandoffTarget): string {
  return MINI_APP_BASE + encodeURIComponent(`/index.html?utm_source=${utmSource(target)}`)
}

/** Store links with the same UTM pattern the live /openapp/rahal page uses. */
export function storeLink(store: keyof typeof STORES, target: HandoffTarget): string {
  const source = utmSource({ ...target, detail: target.detail ? `${target.detail}_${store}` : store })
  if (store === 'appstore') return `${STORES.appstore}?utm_source=${source}`
  return `${STORES.playstore}&utm_source=${source}&referrer=${encodeURIComponent(`utm_source=${source}`)}`
}

/** Reads the target encoded in a link's data attributes (static CTAs in Astro pages). */
export function targetFromDataset(ds: DOMStringMap, locale: Locale): HandoffTarget {
  return {
    page: ds.handoffPage || 'site',
    placement: ds.handoffPlacement || 'cta',
    detail: ds.handoffDetail || undefined,
    locale,
  }
}

/** True for any URL that should go through the handoff sheet (live content links included). */
export function isAppLink(href: string): boolean {
  return /^https:\/\/link\.qi\.iq\/app\/\d+\//.test(href) || /^(https:\/\/(www\.)?rahal\.net)?\/openapp\/rahal/.test(href)
}
