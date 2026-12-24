/**
 * "Your recent searches" copy (Dec 17 2026; design phase). NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'آخر عمليات البحث',
  again: 'دوّر مرة ثانية',
}

export type RecentSearchesCopy = typeof ar

const en: Localized<RecentSearchesCopy>['en'] = {
  title: 'Your recent searches',
  again: 'Search again',
}

const ku: Localized<RecentSearchesCopy>['ku'] = {
  title: 'دوایین گەڕانەکانت',
  again: 'دووبارە بگەڕێ',
}

export const recentSearches: Localized<RecentSearchesCopy> = { ar, en, ku }
