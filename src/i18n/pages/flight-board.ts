/**
 * Baghdad airport widget (src/data/flight-board.ts). NEW MICROCOPY – review.
 * Words reused from the site where it has them (the tab names of the old rahal.net board, explore's fares).
 * Kurdish: DRAFT (Sorani), needs review by a native speaker. {min} = minutes, {price} = a fare.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'مطار بغداد',
  sample: 'رحلات وأسعار تجريبية للتصميم',
  now: 'الوقت ببغداد',
  tabs: { dep: 'المغادرون', arr: 'القادمون' },
  leaves: 'تقلع بعد',
  lands: 'توصل بعد',
  time: 'الوقت',
  gate: 'البوابة',
  terminal: 'الصالة',
  was: 'كان',
  am: 'ص',
  pm: 'م',
  hour: 'ساعة',
  minute: { one: 'دقيقة', two: 'دقيقة', few: 'دقايق', many: 'دقيقة' },
  fare: 'من {price}',
  none: 'ماكو رحلات هسه.',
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
  late: 'ما وصلنا تحديث من {min} دقيقة، فالمواعيد حسب الجدول.',
}

export type FlightBoardCopy = typeof ar

const en: Localized<FlightBoardCopy>['en'] = {
  title: 'Baghdad airport',
  sample: 'Sample flights and fares for the design',
  now: 'Baghdad time',
  tabs: { dep: 'Departures', arr: 'Arrivals' },
  leaves: 'Leaves in',
  lands: 'Lands in',
  time: 'Time',
  gate: 'Gate',
  terminal: 'Terminal',
  was: 'was',
  am: 'am',
  pm: 'pm',
  hour: 'hr',
  minute: { one: 'min', two: 'min', few: 'min', many: 'min' },
  fare: 'from {price}',
  none: 'No flights right now.',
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
  late: 'No update for {min} minutes, so these are scheduled times.',
}

const ku: Localized<FlightBoardCopy>['ku'] = {
  title: 'فڕۆکەخانەی بەغدا',
  sample: 'گەشت و نرخی نموونەیی بۆ دیزاین',
  now: 'کاتی بەغدا',
  tabs: { dep: 'ڕۆیشتن', arr: 'گەیشتن' },
  leaves: 'دەفڕێت دوای',
  lands: 'دەگات دوای',
  time: 'کات',
  gate: 'دەروازە',
  terminal: 'هۆڵ',
  was: 'پێشتر',
  am: 'پ.ن',
  pm: 'د.ن',
  hour: 'کاتژمێر',
  minute: { one: 'خولەک', two: 'خولەک', few: 'خولەک', many: 'خولەک' },
  fare: 'لە {price}',
  none: 'ئێستا هیچ گەشتێک نییە.',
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
  late: 'بۆ {min} خولەک نوێکردنەوە نەهاتووە، بۆیە کاتەکان بەپێی خشتەن.',
}

export const flightBoard: Localized<FlightBoardCopy> = { ar, en, ku }
