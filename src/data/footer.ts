/**
 * Footer content in one place: which columns show, in what order, and the links in each.
 * Labels live in src/i18n/pages/footer.ts (matched by `label`); hrefs are site paths (the locale prefix is
 * added for you) or full https links. `on: false` hides a link or a whole column without deleting it.
 * Trust pages (Aqsati, payment methods, why Rahal) follow their on/off in src/data/trust-pages.ts.
 * Payment methods come from src/data/payments.ts; app store links from src/data/site.json (the links on rahal.net).
 */
import site from './site.json'
import { TRUST_PAGES } from './trust-pages'

export type FooterLabel =
  | 'flights' | 'hotels' | 'visa' | 'instalments' | 'offers' | 'guide' | 'explore'
  | 'esimPlans' | 'esimBuy' | 'esimCountries' | 'esimCheck'
  | 'help' | 'contact' | 'bookings' | 'travellers' | 'facts' | 'app'
  | 'about' | 'maktab' | 'careers' | 'blog'
  | 'aqsati' | 'paymentMethods' | 'whyRahal'
  | 'privacy' | 'sitemap'

export interface FooterLink { label: FooterLabel; href: string; on?: boolean }
export interface FooterColumn { id: 'book' | 'esim' | 'help' | 'company'; links: FooterLink[]; on?: boolean }

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: 'book',
    links: [
      { label: 'flights', href: '/services/flights' },
      { label: 'hotels', href: '/services/hotels' },
      { label: 'visa', href: '/visa' },
      { label: 'instalments', href: '/services/payments' },
      { label: 'aqsati', href: TRUST_PAGES.aqsati.path, on: TRUST_PAGES.aqsati.on },
      { label: 'offers', href: '/offers' },
      { label: 'guide', href: '/travel-guide' },
      { label: 'explore', href: '/explore' },
    ],
  },
  {
    id: 'esim',
    links: [
      { label: 'esimPlans', href: '/services/esim' },
      { label: 'esimBuy', href: '/search/esim' },
      { label: 'esimCountries', href: '/services/esim/destinations' },
      { label: 'esimCheck', href: '/services/esim/check' },
    ],
  },
  {
    id: 'help',
    links: [
      { label: 'help', href: '/help' },
      { label: 'contact', href: '/help#contact-us' },
      { label: 'bookings', href: '/bookings' },
      { label: 'travellers', href: '/travellers' },
      { label: 'paymentMethods', href: TRUST_PAGES.paymentMethods.path, on: TRUST_PAGES.paymentMethods.on },
      { label: 'facts', href: '/facts' },
      { label: 'app', href: '/app' },
    ],
  },
  {
    id: 'company',
    links: [
      { label: 'about', href: '/about' },
      { label: 'whyRahal', href: TRUST_PAGES.whyRahal.path, on: TRUST_PAGES.whyRahal.on },
      { label: 'maktab', href: '/maktab-rahal' },
      { label: 'careers', href: '/careers' },
      { label: 'blog', href: '/blog' },
    ],
  },
]

export const FOOTER_LEGAL: FooterLink[] = [
  { label: 'privacy', href: '/privacy' },
  { label: 'sitemap', href: '/sitemap.xml' },
]

/** Store links already on rahal.net (they open SuperQi, where Rahal lives). Empty string = shows a placeholder. */
export const APP_LINKS = {
  appStore: site.app.appStoreUrl ?? '',
  googlePlay: site.app.googlePlayUrl ?? '',
}

/** Show the strip above the footer, and the payment row. */
export const FOOTER_SHOW = { appStrip: true, payments: true, socials: true }
