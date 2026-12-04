/** Site-wide facts and switches (live rahal.net values; see docs/content-inventory.md). */
export const SITE_URL = 'https://rahal.net'

export const CONTACT = {
  phone: { label: '+964 780 502 2222', href: 'tel:+9647805022222' },
  email: { label: 'hello@rahal.net', href: 'mailto:hello@rahal.net' },
  whatsapp: '9647805022222',
} as const

/** Socials as linked from the live header/footer. Instagram handle: Q16 (default @rahal.online). */
export const SOCIALS = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/rahal.online' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/rahal.online' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/rahalonline/' },
] as const

/** Same tags as the live site (V2-05, Q24). Only emitted when PUBLIC_ANALYTICS=1 at build time. */
export const ANALYTICS = { ga4: 'G-PTFPLJHC1J', googleAds: 'AW-16896468145' } as const

/** WhatsApp deep link with a pre-filled message. */
export const whatsappLink = (text?: string) => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/** Live data endpoints (same-origin; proxied in dev/preview — V2-11). */
export const API = { flights: '/api/flights' } as const
