/**
 * The three trust pages (Dec 18 2026), the kind every big booking site has: how instalments work, how paying is
 * kept safe, and why book with Rahal. Turn a page off with `on`: its page and every link to it (footer, checkout,
 * help centre) go away together. Copy: src/i18n/pages/trust-pages.ts. Facts come from copy that already lives on
 * the site (payments page, about page, app page, payment FAQ); nothing on these pages is new information.
 */
import { payOn } from './payments'

export type TrustPageId = 'aqsati' | 'paymentMethods' | 'whyRahal'

export const TRUST_PAGES: Record<TrustPageId, { on: boolean; path: string }> = {
  aqsati: { on: payOn('aqsati'), path: '/aqsati' }, // goes with the payment method (src/data/payments.ts)
  paymentMethods: { on: true, path: '/payment-methods' },
  whyRahal: { on: true, path: '/why-rahal' },
}

/** The page's path, or null when the page is off (callers then leave the link out). */
export const trustPath = (id: TrustPageId): string | null => (TRUST_PAGES[id].on ? TRUST_PAGES[id].path : null)

/**
 * The amount the /aqsati calculator starts with. An example to show the maths, not a price or an offer:
 * the page says so next to it. Change it freely.
 */
export const AQSATI_EXAMPLE_TOTAL = 1_500_000

/** Highest amount the calculator accepts, so a stray extra zero doesn't print a silly schedule. */
export const AQSATI_MAX_TOTAL = 100_000_000

/**
 * Live payment FAQ answer (src/data/faq.json, by id) that /payment-methods quotes: how refunds work. The answer
 * keeps its FAQ markup on its help centre page; this page only shows the text.
 */
export const PAYMENT_FAQ_IDS = { refunds: 'bbbbbbbb-0001-0001-0001-000000000009' } as const
