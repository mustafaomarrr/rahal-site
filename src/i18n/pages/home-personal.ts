/**
 * "Welcome back" block on the homepage (src/data/home-personal.ts). NEW MICROCOPY – review. Kurdish: DRAFT (Sorani),
 * needs review by a native speaker.
 * {city} = departure city name, {price} = fare with currency.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'أهلاً بعودتك',
  lead: 'كمّل من وين وقفت. هذي محفوظة بس على جهازك.',
  viewed: {
    title: 'شفتها مؤخراً',
    hotel: 'فندق',
    esim: 'eSIM',
    clear: 'امسح',
    clearLabel: 'امسح الصفحات اللي شفتها مؤخراً',
    cleared: 'انمسحت الصفحات اللي شفتها مؤخراً',
  },
  popular: {
    title: 'الأكثر طلباً من {city}',
    pick: 'مدينة السفر',
    from: 'من {price}',
    direct: 'مباشر',
    stop: 'توقف واحد',
    sample: 'أسعار تقريبية للشخص، ذهاب وعودة.',
    all: 'كل الوجهات',
  },
  prev: 'السابق',
  next: 'التالي',
}

export type HomePersonalCopy = typeof ar

const en: Localized<HomePersonalCopy>['en'] = {
  title: 'Welcome back',
  lead: 'Pick up where you left off. This is saved only on this device.',
  viewed: {
    title: 'Recently viewed',
    hotel: 'Hotel',
    esim: 'eSIM',
    clear: 'Clear',
    clearLabel: 'Clear recently viewed pages',
    cleared: 'Recently viewed pages cleared',
  },
  popular: {
    title: 'Popular from {city}',
    pick: 'Flying from',
    from: 'From {price}',
    direct: 'Direct',
    stop: '1 stop',
    sample: 'Sample round-trip fares per person.',
    all: 'All destinations',
  },
  prev: 'Previous',
  next: 'Next',
}

const ku: Localized<HomePersonalCopy>['ku'] = {
  title: 'بەخێربێیتەوە',
  lead: 'لەو شوێنەوە بەردەوام بە کە وەستایت. ئەمانە تەنها لەسەر ئەم ئامێرە پاشەکەوت کراون.',
  viewed: {
    title: 'ئەوانەی دواجار بینیت',
    hotel: 'هوتێل',
    esim: 'eSIM',
    clear: 'سڕینەوە',
    clearLabel: 'ئەو پەڕانەی دواجار بینیت بسڕەوە',
    cleared: 'ئەو پەڕانەی دواجار بینیت سڕانەوە',
  },
  popular: {
    title: 'زۆر داواکراو لە {city}ـەوە',
    pick: 'فڕین لە',
    from: 'لە {price}',
    direct: 'ڕاستەوخۆ',
    stop: 'یەک وەستان',
    sample: 'نرخی نزیکەیی بۆ هەر کەسێک، چوون و گەڕانەوە.',
    all: 'هەموو شوێنەکان',
  },
  prev: 'پێشوو',
  next: 'دواتر',
}

export const homePersonal: Localized<HomePersonalCopy> = { ar, en, ku }
