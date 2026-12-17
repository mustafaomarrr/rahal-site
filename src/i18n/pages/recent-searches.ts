/**
 * "Your recent searches" copy (Dec 17 2026; design phase). NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'آخر عمليات البحث',
  clear: 'امسح',
  clearLabel: 'امسح آخر عمليات البحث',
  again: 'دوّر مرة ثانية',
  cleared: 'انمسحت آخر عمليات البحث',
}

export type RecentSearchesCopy = typeof ar

const en: Localized<RecentSearchesCopy>['en'] = {
  title: 'Your recent searches',
  clear: 'Clear',
  clearLabel: 'Clear your recent searches',
  again: 'Search again',
  cleared: 'Recent searches cleared',
}

const ku: Localized<RecentSearchesCopy>['ku'] = {
  title: 'دوایین گەڕانەکانت',
  clear: 'سڕینەوە',
  clearLabel: 'دوایین گەڕانەکانت بسڕەوە',
  again: 'دووبارە بگەڕێ',
  cleared: 'دوایین گەڕانەکان سڕانەوە',
}

export const recentSearches: Localized<RecentSearchesCopy> = { ar, en, ku }
