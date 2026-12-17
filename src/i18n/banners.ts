/**
 * Banner slot chrome (labels around the banners). The banners themselves are the design team's art.
 * NEW MICROCOPY – review (Q20). Kurdish lines are drafts for review.
 */
import type { Localized } from '../lib/i18n'

const ar = {
  region: 'عروض رحّال',
  slide: 'عرض',
  of: 'من',
  prev: 'العرض السابق',
  next: 'العرض التالي',
  goTo: 'روح للعرض',
  pause: 'إيقاف التقليب',
  play: 'تشغيل التقليب',
  frame: '✎ مكان البانر',
}

export type BannersCopy = typeof ar

const en: Localized<BannersCopy>['en'] = {
  region: 'Rahal offers',
  slide: 'Offer',
  of: 'of',
  prev: 'Previous offer',
  next: 'Next offer',
  goTo: 'Go to offer',
  pause: 'Pause slides',
  play: 'Play slides',
  frame: '✎ Banner space',
}

const ku: Localized<BannersCopy>['ku'] = {
  region: 'ئۆفەرەکانی رەحال',
  slide: 'ئۆفەر',
  of: 'لە',
  prev: 'ئۆفەری پێشوو',
  next: 'ئۆفەری داهاتوو',
  goTo: 'بڕۆ بۆ ئۆفەر',
  pause: 'ڕاگرتن',
  play: 'لێدان',
  frame: '✎ شوێنی بانەر',
}

export const bannersCopy: Localized<BannersCopy> = { ar, en, ku }
