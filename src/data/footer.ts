/**
 * Footer content in one place. The footer is short on purpose (Dec 24 2026): the logo, a handful of links, four icons
 * and one last line. To swap a link, change it here: labels live in src/i18n/pages/footer.ts (matched by `label`, more
 * are ready there than are used), hrefs are site paths (the locale prefix is added for you) or full https links, and
 * `on: false` hides one. Everything else has its place in the header menu, on the homepage or on its own page.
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
  { label: 'contact', href: '/help#contact-us' },
  { label: 'careers', href: '/careers' },
  { label: 'blog', href: '/blog' },
]

export const FOOTER_LEGAL: FooterLink[] = [
  { label: 'privacy', href: '/privacy' },
]
