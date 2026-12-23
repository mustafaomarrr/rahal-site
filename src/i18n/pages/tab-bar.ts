/**
 * Bottom menu bar on phones and tablets (src/components/astro/BottomNav.astro). NEW MICROCOPY – review.
 * Kurdish (ku) is a DRAFT for review. Labels stay short: five sit side by side on a 320px screen.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  nav: 'القائمة الرئيسية',
  home: 'الرئيسية',
  flights: 'طيران',
  hotels: 'فنادق',
  esim: 'eSIM',
  bookings: 'حجوزاتي',
}
type Copy = typeof ar

const en: Copy = {
  nav: 'Main menu',
  home: 'Home',
  flights: 'Flights',
  hotels: 'Hotels',
  esim: 'eSIM',
  bookings: 'Bookings',
}

const ku: Copy = {
  nav: 'لیستی سەرەکی',
  home: 'سەرەتا',
  flights: 'فڕین',
  hotels: 'هوتێل',
  esim: 'eSIM',
  bookings: 'حجزەکانم',
}

export const tabBar: Localized<Copy> = { ar, en, ku }
