/**
 * Promo banner chrome (labels around the banners, not the deals themselves).
 * Deal text comes from src/data/offers.json, posts.json and site.json (LIVE).
 * "خصم لحد" and "استخدم كود" are verbatim from the team's AHLAN31 banner art.
 * Everything else is NEW MICROCOPY – review (Q20). Kurdish lines are drafts for review.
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
  upTo: 'خصم لحد',
  useCode: 'استخدم كود',
  endsIn: 'ينتهي خلال',
  ended: 'انتهى العرض',
  units: { d: 'يوم', h: 'ساعة', m: 'دقيقة', s: 'ثانية' },
  forNew: 'للمستخدمين الجدد',
  guide: 'دليل السفر',
  sample: '✎ مثال للعرض فقط',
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
  upTo: 'Up to',
  useCode: 'Use code',
  endsIn: 'Ends in',
  ended: 'Offer ended',
  units: { d: 'd', h: 'h', m: 'm', s: 's' },
  forNew: 'For new users',
  guide: 'Travel Guide',
  sample: '✎ Sample only',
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
  upTo: 'داشکاندن تا',
  useCode: 'کۆد بەکاربهێنە',
  endsIn: 'کۆتایی دێت دوای',
  ended: 'ئۆفەرەکە کۆتایی هات',
  units: { d: 'ڕۆژ', h: 'کاتژمێر', m: 'خولەک', s: 'چرکە' },
  forNew: 'بۆ بەکارهێنەرانی نوێ',
  guide: 'ڕێبەری گەشت',
  sample: '✎ تەنها نموونە',
}

export const bannersCopy: Localized<BannersCopy> = { ar, en, ku }
