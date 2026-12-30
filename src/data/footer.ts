/**
 * Footer links in one place (Dec 30 2026), grouped as on rahal.net: services, quick links, and the contacts (from
 * src/lib/site.ts). To swap a link, change it here: labels live in src/i18n/pages/footer.ts (matched by `label`, more are
 * ready there than are used), hrefs are site paths (the locale prefix is added for you) or full https links, and
 * `on: false` hides one.
 */
export type FooterLabel =
  | 'flights' | 'hotels' | 'visa' | 'instalments' | 'offers' | 'guide' | 'explore'
  | 'esimPlans' | 'esimBuy' | 'esimCountries' | 'esimCheck'
  | 'help' | 'contact' | 'bookings' | 'travellers' | 'facts' | 'app'
  | 'about' | 'maktab' | 'careers' | 'blog'
  | 'aqsati' | 'paymentMethods' | 'whyRahal'
  | 'privacy' | 'sitemap'

export interface FooterLink { label: FooterLabel; href: string; on?: boolean }

export const FOOTER_LINKS: { services: FooterLink[]; quick: FooterLink[]; legal: FooterLink[] } = {
  services: [
    { label: 'flights', href: '/services/flights' },
    { label: 'hotels', href: '/services/hotels' },
    { label: 'esimPlans', href: '/services/esim' },
    { label: 'visa', href: '/visa' },
    { label: 'offers', href: '/offers' },
  ],
  quick: [
    { label: 'bookings', href: '/bookings' },
    { label: 'about', href: '/about' },
    { label: 'maktab', href: '/maktab-rahal' },
    { label: 'careers', href: '/careers' },
    { label: 'help', href: '/help' },
    { label: 'paymentMethods', href: '/payment-methods' },
  ],
  legal: [
    { label: 'app', href: '/app' },
    { label: 'privacy', href: '/privacy' },
  ],
}
