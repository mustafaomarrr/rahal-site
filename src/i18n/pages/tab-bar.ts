/**
 * Bottom menu bar on phones and tablets (src/components/astro/BottomNav.astro). NEW MICROCOPY – review.
 * Kurdish (ku) is a DRAFT for review. Labels stay short: five sit side by side on a 320px screen.
 * The trips label is the site-wide name (src/data/bookings-name.ts).
 */
import { bookingsName } from '../../data/bookings-name'
import type { Localized } from '../../lib/i18n'

const ar = {
  nav: 'القائمة الرئيسية',
  home: 'الرئيسية',
  trips: bookingsName.ar,
  travellers: 'المسافرين',
  help: 'المساعدة',
  account: 'حسابي',
}
type Copy = typeof ar

const en: Copy = {
  nav: 'Main menu',
  home: 'Home',
  trips: bookingsName.en,
  travellers: 'Travellers',
  help: 'Help',
  account: 'Account',
}

const ku: Copy = {
  nav: 'لیستی سەرەکی',
  home: 'سەرەتا',
  trips: bookingsName.ku,
  travellers: 'گەشتیارەکان',
  help: 'یارمەتی',
  account: 'هەژمار',
}

export const tabBar: Localized<Copy> = { ar, en, ku }
