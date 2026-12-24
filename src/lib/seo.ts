/**
 * SEO + GEO helpers (Dec 17 2026): the site-wide JSON-LD graph (Organization/TravelAgency + WebSite), schema
 * builders for pages (Article, Service, FAQPage), meta-description clipping, and which locales an editorial
 * page really exists in (a post with no English or Kurdish body is an Arabic page shown under /en or /ku; its
 * canonical points at the Arabic URL and it stays out of hreflang and the sitemap).
 *
 * Facts only from the live site and src/lib/site.ts: name, contact, Baghdad, IATA accreditation, SuperQi.
 */
import { LOCALES, LOCALE_META, hasLocale, localePath, pick, type Locale } from './i18n'
import { CONTACT, SITE_URL, SOCIALS } from './site'
import type { Guide, Post } from './editorial'
import { paymentMethods } from '../data/payments'
import { account } from '../i18n/pages/account'
import { methodName } from '../data/glossary'
import { ui } from '../i18n/ui'

export const ORG_ID = `${SITE_URL}/#org`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const LOGO_URL = `${SITE_URL}/favicon.svg`
export const DEFAULT_OG = { path: '/og-default.jpg', width: 1200, height: 630 }

/** BCP 47 language for schema.org inLanguage (Kurdish Sorani = ckb). */
export const inLang = (locale: Locale) => LOCALE_META[locale].hreflang

export const absUrl = (locale: Locale, path: string) => SITE_URL + localePath(locale, path)

/** Alt text for the default share image (public/og-default.jpg). */
export const defaultOgAlt: Record<Locale, string> = {
  ar: 'مدينة عراقية على ضفاف نهر عند الغروب وطائرة في السماء',
  en: 'An Iraqi city on a river at sunset, with a plane in the sky',
  ku: 'شارێکی عێراقی لە کەناری ڕووبار لە کاتی خۆرئاوابوون و فڕۆکەیەک لە ئاسمان',
}

/** One-line organisation description per locale (live footer tagline + IATA + SuperQi). */
const orgDescription: Record<Locale, string> = {
  ar: 'رحّال للسياحة والسفر: وكيل سفر معتمد من IATA في بغداد، وجزء من منظومة SuperQi. حجز طيران وفنادق، شرائح eSIM للسفر، والدفع بالدينار العراقي أو بالأقساط.',
  en: 'Rahal Tourism & Travel: an IATA accredited travel agent in Baghdad, part of the SuperQi ecosystem. Flights, hotels, travel eSIM, and payment in Iraqi dinars or in installments.',
  ku: 'ڕەحاڵ بۆ گەشت و گوزار: بریکاری گەشتی بڕوانامەدار لە IATA لە بەغدا، بەشێک لە سیستەمی SuperQi. فڕین، هوتێل، eSIM ی گەشت، و پارەدان بە دیناری عێراقی یان بە قیست.',
}

/** Site-wide graph, emitted once on every page by Base.astro. */
export function siteGraph(locale: Locale) {
  const u = pick(ui, locale, 'ui')
  // The checkout's own methods (src/data/payments.ts), named in the page's language.
  const methods = paymentMethods(pick(account, locale, 'account').checkout.pay.methods).map((m) => methodName(m.id, locale))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'TravelAgency'],
        '@id': ORG_ID,
        name: 'Rahal',
        alternateName: ['رحّال', 'Rahal Tourism & Travel', 'رحّال للسياحة والسفر'],
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: LOGO_URL, width: 64, height: 64 },
        image: SITE_URL + DEFAULT_OG.path,
        description: orgDescription[locale],
        telephone: CONTACT.phone.label.replace(/\s/g, ''),
        email: CONTACT.email.label,
        address: { '@type': 'PostalAddress', addressLocality: 'Baghdad', addressCountry: 'IQ' },
        areaServed: { '@type': 'Country', name: 'Iraq' },
        contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', telephone: CONTACT.phone.label.replace(/\s/g, ''), email: CONTACT.email.label, availableLanguage: ['ar', 'en', 'ckb'] }],
        sameAs: SOCIALS.map((s) => s.href),
        knowsAbout: ['Flight booking', 'Hotel booking', 'Travel eSIM', 'Installment payments for travel'],
        currenciesAccepted: 'IQD',
        paymentAccepted: methods,
        // What Rahal sells, as a catalogue AI answers and rich results can read (facts from the service pages).
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: u.nav.services,
          // Service names in the page's language (the same words as the menu).
          itemListElement: [
            [u.nav.flights, '/services/flights'],
            [u.nav.hotels, '/services/hotels'],
            [u.nav.esim, '/services/esim'],
            [u.nav.payments, '/services/payments'],
          ].map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: absUrl(locale, path), provider: { '@id': ORG_ID } } })),
        },
        parentOrganization: { '@type': 'Organization', name: 'SuperQi' },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'Rahal',
        alternateName: 'رحّال',
        url: SITE_URL,
        inLanguage: LOCALES.map(inLang),
        publisher: { '@id': ORG_ID },
      },
    ],
  }
}

// ── Page schemas ─────────────────────────────────────────────────────────
export function articleLd(o: {
  locale: Locale
  path: string
  headline: string
  description?: string
  type?: 'BlogPosting' | 'Article'
  published?: string | null
  modified?: string | null
  author?: string | null
  /** Language of the visible body (Arabic when the page fell back). */
  lang?: string
  section?: string
  /** Full address of the page's own picture (default: the site's share image). */
  image?: string | null
  words?: number
  /** Reading time in minutes. */
  minutes?: number
  keywords?: string[]
  /** The country the article is about, in the article's language. */
  about?: string | null
}) {
  const url = absUrl(o.locale, o.path)
  return {
    '@context': 'https://schema.org',
    '@type': o.type ?? 'Article',
    '@id': `${url}#article`,
    headline: o.headline.length > 110 ? `${o.headline.slice(0, 109)}…` : o.headline,
    ...(o.description ? { description: o.description } : {}),
    ...(o.published ? { datePublished: o.published } : {}),
    ...(o.modified || o.published ? { dateModified: o.modified || o.published } : {}),
    inLanguage: o.lang ?? inLang(o.locale),
    ...(o.section ? { articleSection: o.section } : {}),
    author: o.author ? { '@type': 'Person', name: o.author } : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: o.image ?? SITE_URL + DEFAULT_OG.path,
    ...(o.words ? { wordCount: o.words } : {}),
    ...(o.minutes ? { timeRequired: `PT${o.minutes}M` } : {}),
    ...(o.keywords?.length ? { keywords: o.keywords } : {}),
    ...(o.about ? { about: { '@type': 'Country', name: o.about } } : {}),
  }
}

export function serviceLd(o: { locale: Locale; path: string; name: string; serviceType: string; description: string }) {
  const url = absUrl(o.locale, o.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: o.name,
    serviceType: o.serviceType,
    description: o.description,
    url,
    inLanguage: inLang(o.locale),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'Iraq' },
  }
}

/** Strips tags and Markdown emphasis so FAQ answers are plain text. */
export const stripHtml = (s: string) =>
  s
    .replace(/<[^>]*>/g, ' ')
    .replace(/\*\*|__/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export function faqLd(items: { q: string; a: string }[]) {
  const qs = items.map((it) => ({ q: stripHtml(it.q), a: stripHtml(it.a) })).filter((it) => it.q && it.a)
  if (!qs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qs.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  }
}

// ── Meta text ────────────────────────────────────────────────────────────
/** Clips a meta description at a word boundary (search engines show about 155–160 characters). */
export function clipDescription(s: string | undefined, max = 160): string | undefined {
  if (!s) return s
  const t = s.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  const at = cut.lastIndexOf(' ')
  return `${(at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,،.;:؛\-–—]+$/, '')}…`
}

/** Page title for search results: kept whole up to `max` characters, otherwise cut at the last word before it (no ellipsis). */
export function clipTitle(s: string, max = 60): string {
  const t = s.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max)
  const at = cut.lastIndexOf(' ')
  return (at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,،.;:؛|\-–—]+$/, '')
}

/** True when a title already names the brand in any of its spellings (Arabic, English, every Sorani spelling). */
export const hasBrandName = (s: string): boolean => /رحّال|رحال|Rahal|[رڕ]ەحا[لڵ]/i.test(s)

// ── Which locales a page really exists in ─────────────────────────────────
/** A post exists in a locale when it has its own title and body there (Arabic always). */
export const postLocales = (p: Pick<Post, 'title' | 'body'>): Locale[] => LOCALES.filter((l) => l === 'ar' || (hasLocale(p.title, l) && hasLocale(p.body, l)))

type Bodied = { body: Record<Locale, { title?: string | null; sections: unknown[] }> }
/** Guides fall back to Arabic when a locale has no title or sections. */
export const bodyLocales = (g: Guide | Bodied): Locale[] => {
  const b = (g as Bodied).body
  return LOCALES.filter((l) => l === 'ar' || Boolean(b[l]?.title && b[l].sections.length))
}
