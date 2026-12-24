/**
 * Help centre content (Dec 17): six topics and the articles under each. Edit here to add, move or reorder articles.
 *
 * An article is either
 * - `faq`: an id from src/data/faq.json (the live /api/faqs answers and blog-post FAQs, all three languages), or
 * - `copy`: a question/answer built in src/lib/help.ts from live copy that the site already shows (payments and hotels
 *   pages). Their question lines are new microcopy in src/i18n/pages/help-center.ts (Kurdish: draft, needs review).
 *
 * FAQ schema: each question is marked up once on the whole site (see `schemaOwner` in src/lib/help.ts): the homepage
 * keeps its six (src/data/home-faq.ts), blog-post FAQs stay on their post, and every other article marks itself up on
 * its own page. The /help index carries no FAQPage.
 * `page` is the service page a topic links to from its articles; `trust` adds the trust pages that fit the topic
 * (src/data/trust-pages.ts; a page that is off is left out). Slugs are shared by all three languages.
 */
import { BOOKINGS_ICON } from './bookings-name'
import type { IconName } from '../lib/icons'
import { payOn } from './payments'
import type { TrustPageId } from './trust-pages'

export type HelpTopicId = 'flights' | 'hotels' | 'esim' | 'payments' | 'bookings' | 'account'
export type HelpCopyId = 'pickHotel' | 'hotelInstalments' | 'aqsatiHow' | 'aqsatiWho' | 'aqsatiCancel'

export const HELP_TOPICS: { id: HelpTopicId; icon: IconName; page: string | null; trust?: TrustPageId[] }[] = [
  { id: 'flights', icon: 'plane', page: '/services/flights' },
  { id: 'hotels', icon: 'hotel', page: '/services/hotels' },
  { id: 'esim', icon: 'sim', page: '/services/esim' },
  { id: 'payments', icon: 'payments', page: '/services/payments', trust: ['aqsati', 'paymentMethods'] },
  { id: 'bookings', icon: BOOKINGS_ICON, page: '/bookings' },
  { id: 'account', icon: 'userCircle', page: '/about', trust: ['whyRahal'] },
]

export type HelpArticleDef = { slug: string; topic: HelpTopicId; on?: boolean } & ({ faq: string } | { copy: HelpCopyId })

export const HELP_ARTICLES: HelpArticleDef[] = [
  // Flights
  { slug: 'how-to-book-a-flight', topic: 'flights', faq: 'bbbbbbbb-0001-0001-0001-000000000004' },
  { slug: 'travel-documents', topic: 'flights', faq: 'bbbbbbbb-0001-0001-0001-000000000006' },
  // Hotels
  { slug: 'choose-a-hotel', topic: 'hotels', copy: 'pickHotel' },
  { slug: 'hotel-in-instalments', topic: 'hotels', copy: 'hotelInstalments', on: payOn('aqsati') },
  // eSIM (FAQs of the blog post /blog/what-is-rahal-esim)
  { slug: 'buy-a-rahal-esim', topic: 'esim', faq: 'what-is-rahal-esim-1' },
  { slug: 'when-to-activate-esim', topic: 'esim', faq: 'what-is-rahal-esim-2' },
  { slug: 'keep-your-sim-with-esim', topic: 'esim', faq: 'what-is-rahal-esim-0' },
  { slug: 'esim-calls-or-data', topic: 'esim', faq: 'what-is-rahal-esim-3' },
  // Payments (the Aqsati ones show while it is on, src/data/payments.ts)
  { slug: 'payment-methods', topic: 'payments', faq: 'bbbbbbbb-0001-0001-0001-000000000007' },
  { slug: 'how-aqsati-works', topic: 'payments', copy: 'aqsatiHow', on: payOn('aqsati') },
  { slug: 'who-can-use-aqsati', topic: 'payments', copy: 'aqsatiWho', on: payOn('aqsati') },
  { slug: 'cancel-an-instalment-booking', topic: 'payments', copy: 'aqsatiCancel', on: payOn('aqsati') },
  { slug: 'is-my-payment-safe', topic: 'payments', faq: 'bbbbbbbb-0001-0001-0001-000000000008' },
  // My bookings
  { slug: 'change-a-booking', topic: 'bookings', faq: 'bbbbbbbb-0001-0001-0001-000000000005' },
  { slug: 'refunds', topic: 'bookings', faq: 'bbbbbbbb-0001-0001-0001-000000000009' },
  { slug: 'help-in-an-emergency', topic: 'bookings', faq: 'bbbbbbbb-0001-0001-0001-000000000011' },
  // Account and Rahal
  { slug: 'what-is-rahal', topic: 'account', faq: 'bbbbbbbb-0001-0001-0001-000000000001' },
  { slug: 'contact-support', topic: 'account', faq: 'bbbbbbbb-0001-0001-0001-000000000010' },
  { slug: 'what-makes-rahal-different', topic: 'account', faq: 'bbbbbbbb-0001-0001-0001-000000000003' },
  { slug: 'travel-insurance', topic: 'account', faq: 'bbbbbbbb-0001-0001-0001-000000000012' },
  { slug: 'become-a-partner', topic: 'account', faq: 'bbbbbbbb-0001-0001-0001-000000000002' },
]

/** Articles shown first on /help ("Popular"), in this order. */
export const HELP_POPULAR = ['how-to-book-a-flight', 'payment-methods', 'buy-a-rahal-esim', 'how-aqsati-works', 'change-a-booking', 'contact-support']

/** How many related articles an answer page lists (same topic first, then popular). */
export const HELP_RELATED = 4
