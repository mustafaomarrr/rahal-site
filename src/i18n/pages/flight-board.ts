/**
 * Baghdad airport board on the homepage (src/data/flight-board.ts). NEW MICROCOPY – review.
 * Kurdish: DRAFT (Sorani), needs review by a native speaker. {n} and {total} are page numbers.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'رحلات مطار بغداد اليوم',
  airport: 'مطار بغداد الدولي',
  sample: 'رحلات ومواعيد تجريبية للتصميم',
  live: 'مباشر',
  updated: 'آخر تحديث',
  now: 'الوقت ببغداد',
  tabs: { dep: 'المغادرون', arr: 'القادمون' },
  cols: { time: 'الوقت', dep: 'إلى', arr: 'من', flight: 'الرحلة', status: 'الحالة' },
  was: 'كان',
  status: {
    onTime: 'بالموعد',
    boarding: 'الصعود الآن',
    delayed: 'متأخرة',
    departed: 'أقلعت',
    landed: 'هبطت',
    baggage: 'تسليم الأمتعة',
    cancelled: 'ملغاة',
  },
  page: 'صفحة {n} من {total}',
  prev: 'الرحلات السابقة',
  next: 'رحلات أكثر',
  search: 'دوّر على رحلة',
}

export type FlightBoardCopy = typeof ar

const en: Localized<FlightBoardCopy>['en'] = {
  title: 'Baghdad airport today',
  airport: 'Baghdad International Airport',
  sample: 'Sample flights and times for the design',
  live: 'Live',
  updated: 'Updated',
  now: 'Baghdad time',
  tabs: { dep: 'Departures', arr: 'Arrivals' },
  cols: { time: 'Time', dep: 'To', arr: 'From', flight: 'Flight', status: 'Status' },
  was: 'was',
  status: {
    onTime: 'On time',
    boarding: 'Boarding',
    delayed: 'Delayed',
    departed: 'Departed',
    landed: 'Landed',
    baggage: 'Baggage at belt',
    cancelled: 'Cancelled',
  },
  page: 'Page {n} of {total}',
  prev: 'Earlier flights',
  next: 'More flights',
  search: 'Search flights',
}

const ku: Localized<FlightBoardCopy>['ku'] = {
  title: 'گەشتەکانی فڕۆکەخانەی بەغدا ئەمڕۆ',
  airport: 'فڕۆکەخانەی نێودەوڵەتی بەغدا',
  sample: 'گەشت و کاتی نموونەیی بۆ دیزاین',
  live: 'ڕاستەوخۆ',
  updated: 'دوایین نوێکردنەوە',
  now: 'کاتی بەغدا',
  tabs: { dep: 'ڕۆیشتن', arr: 'گەیشتن' },
  cols: { time: 'کات', dep: 'بۆ', arr: 'لە', flight: 'گەشت', status: 'دۆخ' },
  was: 'پێشتر',
  status: {
    onTime: 'لە کاتی خۆیدا',
    boarding: 'سواربوون ئێستا',
    delayed: 'دواکەوتووە',
    departed: 'فڕی',
    landed: 'نیشتەوە',
    baggage: 'وەرگرتنی جانتا',
    cancelled: 'هەڵوەشێنراوە',
  },
  page: 'لاپەڕەی {n} لە {total}',
  prev: 'گەشتە پێشووەکان',
  next: 'گەشتی زیاتر',
  search: 'گەڕان بۆ گەشت',
}

export const flightBoard: Localized<FlightBoardCopy> = { ar, en, ku }
