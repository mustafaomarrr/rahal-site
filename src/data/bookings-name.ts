/**
 * The one name and icon for the place that holds everything a person booked: flights, hotels, eSIMs and visas.
 * To rename it, change it here: the phone bar, header, footer, page title, help, checkout and eSIM guides all read this.
 * The page itself stays at /bookings, so old links keep working. Kurdish (ku) is a DRAFT for review.
 * Not covered on purpose: answers about the Rahal app inside SuperQi (faq.json, site.json), which name the app's own tab.
 */
import type { IconName } from '../lib/icons'
import type { Locale } from '../lib/i18n'

export const bookingsName: Record<Locale, string> = { ar: 'سفراتي', en: 'My trips', ku: 'سەفەرەکانم' }
export const BOOKINGS_ICON: IconName = 'suitcase'
