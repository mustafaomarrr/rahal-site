/**
 * Footer content in one place: which columns show, in what order, and the links in each.
 * Labels live in src/i18n/pages/footer.ts (matched by `label`); hrefs are site paths (the locale prefix is
 * added for you) or full https links. `on: false` hides a link or a whole column without deleting it.
 * Keep it short: five links a column at most, the pages people really look for down here. The ones that are off are
 * reached from the header, the eSIM and About pages, the homepage or the phone's bottom bar.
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
export interface FooterColumn { id: 'book' | 'help' | 'company'; links: FooterLink[]; on?: boolean }

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: 'book',
    links: [
      { label: 'flights', href: '/services/flights' },
      { label: 'hotels', href: '/services/hotels' },
      { label: 'esimPlans', href: '/services/esim' },
      { label: 'visa', href: '/visa' },
      { label: 'offers', href: '/offers' },
      { label: 'guide', href: '/travel-guide', on: false },
      { label: 'explore', href: '/explore', on: false },
      { label: 'esimBuy', href: '/search/esim', on: false },
      { label: 'esimCountries', href: '/services/esim/destinations', on: false },
    ],
  },
  {
    id: 'help',
    links: [
      { label: 'help', href: '/help' },
      { label: 'bookings', href: '/bookings' },
      { label: 'paymentMethods', href: TRUST_PAGES.paymentMethods.path, on: TRUST_PAGES.paymentMethods.on },
      { label: 'aqsati', href: TRUST_PAGES.aqsati.path, on: TRUST_PAGES.aqsati.on },
      { label: 'esimCheck', href: '/services/esim/check' },
      { label: 'instalments', href: '/services/payments', on: false },
      { label: 'contact', href: '/help#contact-us', on: false },
      { label: 'travellers', href: '/travellers', on: false },
      { label: 'app', href: '/app', on: false },
    ],
  },
  {
    id: 'company',
    links: [
      { label: 'about', href: '/about' },
      { label: 'whyRahal', href: TRUST_PAGES.whyRahal.path, on: TRUST_PAGES.whyRahal.on },
      { label: 'facts', href: '/facts' },
      { label: 'careers', href: '/careers' },
      { label: 'blog', href: '/blog' },
      { label: 'maktab', href: '/maktab-rahal', on: false },
    ],
  },
]

export const FOOTER_LEGAL: FooterLink[] = [
  { label: 'privacy', href: '/privacy' },
  { label: 'sitemap', href: '/sitemap.xml', on: false },
]

/** Store links already on rahal.net (they open SuperQi, where Rahal lives). Empty string = shows a placeholder. */
export const APP_LINKS = {
  appStore: site.app.appStoreUrl ?? '',
  googlePlay: site.app.googlePlayUrl ?? '',
}

/** Show the SuperQi store links, the payment row, the social icons, and the large logo. */
export const FOOTER_SHOW = { app: true, payments: true, socials: true, wordmark: true }
