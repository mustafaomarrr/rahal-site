/**
 * Baghdad airport arrivals and departures (src/data/flight-board.ts). NEW MICROCOPY – review.
 * Words reused from the site where it has them (the tab names of the old rahal.net board; from/to are the search box's).
 * Kurdish: DRAFT (Sorani), needs review by a native speaker. {min} = minutes.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'مطار بغداد',
  sample: 'رحلات ومواعيد تجريبية للتصميم',
  now: 'الوقت ببغداد',
  tabs: { dep: 'المغادرون', arr: 'القادمون' },
  leaves: 'تقلع بعد',
  lands: 'توصل بعد',
  was: 'كان',
  am: 'ص',
  pm: 'م',
  hour: 'ساعة',
  minute: { one: 'دقيقة', two: 'دقيقة', few: 'دقايق', many: 'دقيقة' },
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
  sample: 'Sample flights and times for the design',
  now: 'Baghdad time',
  tabs: { dep: 'Departures', arr: 'Arrivals' },
  leaves: 'Leaves in',
  lands: 'Lands in',
  was: 'was',
  am: 'am',
  pm: 'pm',
  hour: 'hr',
  minute: { one: 'min', two: 'min', few: 'min', many: 'min' },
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
  sample: 'گەشت و کاتی نموونەیی بۆ دیزاین',
  now: 'کاتی بەغدا',
  tabs: { dep: 'ڕۆیشتن', arr: 'گەیشتن' },
  leaves: 'دەفڕێت دوای',
  lands: 'دەگات دوای',
  was: 'پێشتر',
  am: 'پ.ن',
  pm: 'د.ن',
  hour: 'کاتژمێر',
  minute: { one: 'خولەک', two: 'خولەک', few: 'خولەک', many: 'خولەک' },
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
