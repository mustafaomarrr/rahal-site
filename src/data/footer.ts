/**
 * Footer links in one place. The footer is one quiet line, as in Rahal Corporate (Dec 24 2026): the small logo and the
 * company's name on one side, these links on the other. No ways to pay here: those are on the checkout and on
 * /payment-methods. Social links are in the phone menu; careers is on /about, contact on /help, the blog in the header.
 * To swap a link, change it here: labels live in src/i18n/pages/footer.ts (matched by `label`, more are ready there
 * than are used), hrefs are site paths (the locale prefix is added for you) or full https links, and `on: false` hides
 * one.
 */
export type FooterLabel =
  | 'flights' | 'hotels' | 'visa' | 'instalments' | 'offers' | 'guide' | 'explore'
  | 'esimPlans' | 'esimBuy' | 'esimCountries' | 'esimCheck'
  | 'help' | 'contact' | 'bookings' | 'travellers' | 'facts' | 'app'
  | 'about' | 'maktab' | 'careers' | 'blog'
  | 'aqsati' | 'paymentMethods' | 'whyRahal'
  | 'privacy' | 'sitemap'

export interface FooterLink { label: FooterLabel; href: string; on?: boolean }

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'about', href: '/about' },
  { label: 'help', href: '/help' },
  { label: 'privacy', href: '/privacy' },
]
