/**
 * "Popular flights" links copy (Dec 17 2026; design phase). {from}/{to} = city names. NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'رحلات رائجة من {from}',
  line: 'افتح أي خط وشوف المواعيد وطرق الدفع والأقساط.',
  route: '{from} إلى {to}',
  kind: 'طيران',
}

export type PopularRoutesCopy = typeof ar

const en: Localized<PopularRoutesCopy>['en'] = {
  title: 'Popular flights from {from}',
  line: 'Open any route to see times, ways to pay and instalments.',
  route: '{from} to {to}',
  kind: 'Flights',
}

const ku: Localized<PopularRoutesCopy>['ku'] = {
  title: 'فڕینە بەناوبانگەکانی {from}',
  line: 'هەر هێڵێک بکەرەوە بۆ بینینی کات و ڕێگاکانی پارەدان و قیست.',
  route: '{from} بۆ {to}',
  kind: 'فڕین',
}

export const popularRoutes: Localized<PopularRoutesCopy> = { ar, en, ku }
