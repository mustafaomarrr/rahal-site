import { MINI_APP_BASE, utmSource, utmToken } from "@/lib/engine"

/**
 * Home promo banners (MERGE-PLAN §4). One entry in src/data/banners.json per banner; the image goes in
 * assets/banners/. How to add one: assets/banners/README.md. After approval the file moves to the site's
 * src/data/banners.json unchanged.
 */
export type Banner = {
  id: string
  /** Desktop image, 3:1, a file name in assets/banners/. */
  image: string
  /** Optional phone image, 2:1 (a taller crop), a file name in assets/banners/. */
  mobileImage?: string
  /** All the Arabic text that is in the image. */
  alt: string
  /** SuperQi deep link (link.qi.iq). */
  link: string
  utm_campaign: string
  /** Baghdad dates, YYYY-MM-DD, both days included. */
  startDate: string
  endDate: string
  locale: "ar" | "en" | "ku"
}

/** Today's date in Baghdad as YYYY-MM-DD (campaign days start and end at Baghdad midnight). */
export function baghdadDay(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Baghdad", year: "numeric", month: "2-digit", day: "2-digit" }).format(now)
}

/** Only banners for this locale whose dates include today. */
export function activeBanners(list: readonly Banner[], { locale = "ar", now = new Date() }: { locale?: Banner["locale"]; now?: Date } = {}) {
  const day = baghdadDay(now)
  return list.filter((b) => b.locale === locale && b.startDate <= day && day <= b.endDate)
}

/**
 * The banner's link with the live UTM convention (src/lib/handoff.ts): utm_source=website_banner_<page>_<id>_<locale>
 * plus the entry's utm_campaign. For a SuperQi mini-app link both go inside the encoded h5 path, where the mini-app
 * reads them, exactly as superQiLink() does.
 */
export function bannerHref(b: Banner, page: string) {
  const source = utmSource({ page, placement: "banner", detail: b.id, locale: b.locale })
  const campaign = utmToken(b.utm_campaign)
  if (b.link.startsWith(MINI_APP_BASE)) {
    const inner = new URL(decodeURIComponent(b.link.slice(MINI_APP_BASE.length)) || "/index.html", "https://h5.invalid")
    inner.searchParams.set("utm_source", source)
    inner.searchParams.set("utm_campaign", campaign)
    return MINI_APP_BASE + encodeURIComponent(inner.pathname + inner.search + inner.hash)
  }
  const url = new URL(b.link)
  url.searchParams.set("utm_source", source)
  url.searchParams.set("utm_campaign", campaign)
  return url.toString()
}
