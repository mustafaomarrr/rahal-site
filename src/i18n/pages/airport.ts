/**
 * Baghdad airport, live (/flights/baghdad-airport). Column names, tabs and "live / last update" are the words of the
 * board on rahal.net today. The rest is NEW MICROCOPY – review. Kurdish: DRAFT (Sorani), needs a native speaker.
 */
import type { Localized } from '../../lib/i18n'
import type { ShownStatus } from '../../lib/airport-board'

const ar = {
  meta: { title: 'مطار بغداد الدولي: المغادرون والقادمون مباشر', description: 'رحلات مطار بغداد الدولي مباشر: رقم الرحلة، الوجهة، الوقت المتوقع والحالة، للمغادرين والقادمين.' },
  crumb: 'مطار بغداد',
  menu: { label: 'مطار بغداد', desc: 'المغادرون والقادمون مباشر.' },
  link: 'كل الرحلات مباشر',
  tabs: { dep: 'المغادرون', arr: 'القادمون' },
  live: 'مباشر',
  updated: 'آخر تحديث',
  loading: 'نجيب الرحلات',
  clock: 'الوقت ببغداد',
  cols: { time: 'المتوقع', dep: 'الوجهة', arr: 'قادمة من', flight: 'الخطوط ورقم الرحلة', status: 'الحالة' },
  search: { label: 'رقم الرحلة أو المدينة', clear: 'امسح' },
  tomorrow: 'باچر',
  more: 'شوف الكل',
  none: 'ماكو رحلات هسه.',
  noMatch: 'ما لگينا هالرحلة بالساعات الجاية. جرّب رقم ثاني أو اسم المدينة.',
  late: 'ما وصلنا تحديث جديد، فهاي مواعيد الجدول.',
  down: 'الرحلات ما توصلنا هسه. نجرّب مرة ثانية كل دقيقة.',
  note: 'المواعيد ممكن تتغيّر، فتأكد من شركة الطيران قبل ما تطلع للمطار.',
  moved: 'وقت جديد',
  status: {
    scheduled: 'مجدولة', noUpdate: 'بانتظار تحديث', checkIn: 'تسجيل الدخول', boarding: 'الصعود الآن', gateClosed: 'البوابة مسكّرة',
    departed: 'أقلعت', onTheWay: 'بالطريق', approaching: 'قريبة من بغداد', landed: 'هبطت', delayed: 'متأخرة', cancelled: 'ملغاة', diverted: 'تحوّلت لمطار ثاني',
  } satisfies Record<ShownStatus, string>,
}
export type AirportCopy = typeof ar

const en: Localized<AirportCopy>['en'] = {
  meta: { title: 'Baghdad International Airport: live departures and arrivals', description: 'Live flights at Baghdad International Airport: flight number, city, expected time and status for departures and arrivals.' },
  crumb: 'Baghdad airport',
  menu: { label: 'Baghdad airport', desc: 'Live departures and arrivals.' },
  link: 'All flights, live',
  tabs: { dep: 'Departures', arr: 'Arrivals' },
  live: 'Live',
  updated: 'Last update',
  loading: 'Getting the flights',
  clock: 'Baghdad time',
  cols: { time: 'Expected', dep: 'To', arr: 'From', flight: 'Airline and flight', status: 'Status' },
  search: { label: 'Flight number or city', clear: 'Clear' },
  tomorrow: 'Tomorrow',
  more: 'Show all',
  none: 'No flights right now.',
  noMatch: 'No such flight in the coming hours. Try another number or the city.',
  late: 'No new update yet, so these are scheduled times.',
  down: "The flights aren't reaching us right now. We try again every minute.",
  note: 'Times can change, so check with your airline before you leave for the airport.',
  moved: 'New time',
  status: {
    scheduled: 'Scheduled', noUpdate: 'Awaiting update', checkIn: 'Check-in', boarding: 'Boarding', gateClosed: 'Gate closed',
    departed: 'Departed', onTheWay: 'On the way', approaching: 'Near Baghdad', landed: 'Landed', delayed: 'Delayed', cancelled: 'Cancelled', diverted: 'Diverted',
  },
}

const ku: Localized<AirportCopy>['ku'] = {
  meta: { title: 'فڕۆکەخانەی نێودەوڵەتی بەغدا: ڕۆیشتن و گەیشتن ڕاستەوخۆ', description: 'گەشتەکانی فڕۆکەخانەی نێودەوڵەتی بەغدا ڕاستەوخۆ: ژمارەی گەشت، شار، کاتی چاوەڕوانکراو و دۆخ.' },
  crumb: 'فڕۆکەخانەی بەغدا',
  menu: { label: 'فڕۆکەخانەی بەغدا', desc: 'ڕۆیشتن و گەیشتن ڕاستەوخۆ.' },
  link: 'هەموو گەشتەکان ڕاستەوخۆ',
  tabs: { dep: 'ڕۆیشتن', arr: 'گەیشتن' },
  live: 'ڕاستەوخۆ',
  updated: 'دوا نوێکردنەوە',
  loading: 'گەشتەکان دەهێنین',
  clock: 'کاتی بەغدا',
  cols: { time: 'چاوەڕوانکراو', dep: 'بۆ', arr: 'لە', flight: 'هێڵ و ژمارەی گەشت', status: 'دۆخ' },
  search: { label: 'ژمارەی گەشت یان شار', clear: 'بیسڕەوە' },
  tomorrow: 'سبەی',
  more: 'هەمووی ببینە',
  none: 'ئێستا هیچ گەشتێک نییە.',
  noMatch: 'ئەم گەشتەمان نەدۆزییەوە. ژمارەیەکی تر یان ناوی شار تاقی بکەوە.',
  late: 'نوێکردنەوەی نوێ نەهاتووە، بۆیە ئەمانە کاتی خشتەن.',
  down: 'گەشتەکان ئێستا ناگەنە لامان. هەموو خولەکێک دووبارە هەوڵ دەدەین.',
  note: 'کاتەکان دەگۆڕێن، بۆیە پێش ڕۆیشتن بۆ فڕۆکەخانە لە هێڵی ئاسمانی بپرسە.',
  moved: 'کاتی نوێ',
  status: {
    scheduled: 'خشتەکراوە', noUpdate: 'چاوەڕێی نوێکردنەوە', checkIn: 'تۆمارکردن', boarding: 'سواربوون ئێستا', gateClosed: 'دەروازە داخرا',
    departed: 'فڕی', onTheWay: 'لە ڕێگایە', approaching: 'نزیکی بەغدا', landed: 'نیشتەوە', delayed: 'دواکەوتووە', cancelled: 'هەڵوەشێنراوە', diverted: 'گۆڕدرا بۆ فڕۆکەخانەیەکی تر',
  },
}

export const airport: Localized<AirportCopy> = { ar, en, ku }
