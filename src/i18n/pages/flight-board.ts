/**
 * Baghdad airport board on the homepage (src/data/flight-board.ts). NEW MICROCOPY – review.
 * Words reused from the site where it has them (آخر تحديث, ما لگينا…, the tab names of the old rahal.net board).
 * Kurdish: DRAFT (Sorani), needs review by a native speaker. {n} = a count, {min} = minutes.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'رحلات مطار بغداد اليوم',
  airport: 'مطار بغداد الدولي',
  sample: 'رحلات ومواعيد تجريبية للتصميم',
  updated: 'آخر تحديث',
  now: 'الوقت ببغداد',
  tabs: { dep: 'المغادرون', arr: 'القادمون' },
  cols: { time: 'الوقت', dep: 'إلى', arr: 'من', flight: 'الرحلة', status: 'الحالة' },
  find: 'دوّر على مدينة أو رقم رحلة',
  none: 'ما لگينا رحلة بهالاسم اليوم.',
  was: 'كان',
  scheduled: 'المجدول',
  expected: 'المتوقع',
  terminal: 'صالة {n}',
  status: {
    onTime: 'بالموعد',
    boarding: 'الصعود الآن',
    gateClosed: 'البوابة مسكّرة',
    delayed: 'متأخرة',
    departed: 'أقلعت',
    landed: 'هبطت',
    baggage: 'تسليم الأمتعة',
    cancelled: 'ملغاة',
  },
  late: 'ما وصلنا تحديث من {min} دقيقة، فالمواعيد هنا حسب الجدول. تأكد من شركة الطيران قبل لا تطلع.',
  more: 'رحلات أكثر',
  details: 'التفاصيل',
}

export type FlightBoardCopy = typeof ar

const en: Localized<FlightBoardCopy>['en'] = {
  title: 'Baghdad airport today',
  airport: 'Baghdad International Airport',
  sample: 'Sample flights and times for the design',
  updated: 'Updated',
  now: 'Baghdad time',
  tabs: { dep: 'Departures', arr: 'Arrivals' },
  cols: { time: 'Time', dep: 'To', arr: 'From', flight: 'Flight', status: 'Status' },
  find: 'Find a city or flight number',
  none: 'No flight by that name today.',
  was: 'was',
  scheduled: 'Scheduled',
  expected: 'Expected',
  terminal: 'Terminal {n}',
  status: {
    onTime: 'On time',
    boarding: 'Boarding',
    gateClosed: 'Gate closed',
    delayed: 'Delayed',
    departed: 'Departed',
    landed: 'Landed',
    baggage: 'Baggage at belt',
    cancelled: 'Cancelled',
  },
  late: 'No update for {min} minutes, so these are scheduled times. Check with the airline before you leave.',
  more: 'More flights',
  details: 'Details',
}

const ku: Localized<FlightBoardCopy>['ku'] = {
  title: 'گەشتەکانی فڕۆکەخانەی بەغدا ئەمڕۆ',
  airport: 'فڕۆکەخانەی نێودەوڵەتی بەغدا',
  sample: 'گەشت و کاتی نموونەیی بۆ دیزاین',
  updated: 'دوایین نوێکردنەوە',
  now: 'کاتی بەغدا',
  tabs: { dep: 'ڕۆیشتن', arr: 'گەیشتن' },
  cols: { time: 'کات', dep: 'بۆ', arr: 'لە', flight: 'گەشت', status: 'دۆخ' },
  find: 'شار یان ژمارەی گەشت بدۆزەوە',
  none: 'ئەمڕۆ گەشتێک بەو ناوە نەدۆزرایەوە.',
  was: 'پێشتر',
  scheduled: 'خشتەکراو',
  expected: 'چاوەڕوانکراو',
  terminal: 'هۆڵی {n}',
  status: {
    onTime: 'لە کاتی خۆیدا',
    boarding: 'سواربوون ئێستا',
    gateClosed: 'دەروازە داخرا',
    delayed: 'دواکەوتووە',
    departed: 'فڕی',
    landed: 'نیشتەوە',
    baggage: 'وەرگرتنی جانتا',
    cancelled: 'هەڵوەشێنراوە',
  },
  late: 'بۆ {min} خولەک نوێکردنەوە نەهاتووە، بۆیە ئەم کاتانە بەپێی خشتەن. پێش ڕۆیشتن لە کۆمپانیای فڕین دڵنیابەرەوە.',
  more: 'گەشتی زیاتر',
  details: 'وردەکاری',
}

export const flightBoard: Localized<FlightBoardCopy> = { ar, en, ku }
