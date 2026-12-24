/**
 * Route landing page copy (/flights/<from>-<to>, Dec 17 2026; design phase). NEW MICROCOPY – review.
 * {from}, {to} = city names, {country} = the destination's country (src/data/guides.json).
 * The booking steps, instalments callout and FAQ on these pages reuse the live copy of /services/flights.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: {
    title: 'رحلات من {from} إلى {to} | رحّال',
    description: 'احجز رحلتك من {from} إلى {to} مع رحّال: قارن الخيارات من شركات طيران متعددة، وادفع المبلغ كامل أو بالأقساط.',
  },
  hero: { title: 'رحلات من {from} إلى {to}', lead: 'اختار تاريخك وقارن الرحلات المتاحة على هذا الخط، وادفع المبلغ كامل أو بالأقساط.' },
  facts: { title: 'عن هذا الخط', route: 'الخط', price: 'السعر', pay: 'الدفع', payValue: 'كامل أو أقساط', cta: 'شوف الرحلات' },
  ready: {
    title: 'جهّز رحلتك إلى {to}',
    hotels: 'فنادق في {to}',
    hotelsLine: 'خيارات لكل الميزانيات.',
    esim: 'eSIM لـ{country}',
    esimLine: 'باقات إنترنت محلية من رحّال.',
    guide: 'دليل السفر: {country}',
    guideLine: 'شنو تعرف قبل ما تسافر.',
  },
  others: { title: 'رحلات ثانية من {from}' },
}

export type RoutePagesCopy = typeof ar

const en: Localized<RoutePagesCopy>['en'] = {
  meta: {
    title: 'Flights from {from} to {to} | Rahal',
    description: 'Book flights from {from} to {to} with Rahal: compare options from several airlines and pay in full or in instalments.',
  },
  hero: { title: 'Flights from {from} to {to}', lead: 'Pick your dates, compare the flights on this route, and pay in full or in instalments.' },
  facts: { title: 'About this route', route: 'Route', price: 'Fare', pay: 'Payment', payValue: 'In full or in instalments', cta: 'See flights' },
  ready: {
    title: 'Get ready for {to}',
    hotels: 'Hotels in {to}',
    hotelsLine: 'Options for every budget.',
    esim: 'eSIM for {country}',
    esimLine: 'Local data plans from Rahal.',
    guide: 'Travel guide: {country}',
    guideLine: 'What to know before you go.',
  },
  others: { title: 'More flights from {from}' },
}

const ku: Localized<RoutePagesCopy>['ku'] = {
  meta: {
    title: 'گەشتی {from} بۆ {to} | ڕەحاڵ',
    description: 'گەشتی {from} بۆ {to} لە ڕەحاڵ حجز بکە: بژاردەکانی چەند کۆمپانیایەکی فڕۆکەوانی بەراورد بکە و بە تەواوی یان بە قیست پارە بدە.',
  },
  hero: { title: 'گەشتی {from} بۆ {to}', lead: 'بەروارەکەت هەڵبژێرە، گەشتەکانی ئەم هێڵە بەراورد بکە و بە تەواوی یان بە قیست پارە بدە.' },
  facts: { title: 'دەربارەی ئەم هێڵە', route: 'هێڵ', price: 'نرخ', pay: 'پارەدان', payValue: 'تەواو یان قیست', cta: 'گەشتەکان ببینە' },
  ready: {
    title: 'خۆت بۆ {to} ئامادە بکە',
    hotels: 'هوتێل لە {to}',
    hotelsLine: 'بژاردە بۆ هەموو بودجەیەک.',
    esim: 'eSIM بۆ {country}',
    esimLine: 'پاکێجی ئینتەرنێتی ناوخۆیی لە ڕەحاڵ.',
    guide: 'ڕێبەری گەشت: {country}',
    guideLine: 'ئەوەی پێش گەشت پێویستە بیزانیت.',
  },
  others: { title: 'گەشتی تری {from}' },
}

export const routePagesCopy: Localized<RoutePagesCopy> = { ar, en, ku }
