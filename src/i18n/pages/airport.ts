/**
 * Iraq's airports, live (/flights/baghdad-airport, erbil-airport …). {airport} = its full name, {city} = its city. Column names, tabs and "live / last update" are the words of the
 * board on rahal.net today. The rest is NEW MICROCOPY – review. Kurdish: DRAFT (Sorani), needs a native speaker.
 */
import type { Localized } from '../../lib/i18n'
import type { Ago, ShownStatus } from '../../lib/airport-board'

const ar = {
  meta: { title: '{airport}: المغادرون والقادمون مباشر', description: 'رحلات {airport} مباشر: رقم الرحلة، الوجهة، الوقت المتوقع والحالة، للمغادرين والقادمين.' },
  crumb: 'مطار {city}',
  menu: { label: 'مطارات العراق', desc: 'المغادرون والقادمون مباشر.' },
  link: 'كل الرحلات مباشر',
  tabs: { dep: 'المغادرون', arr: 'القادمون' },
  live: 'مباشر',
  auto: 'تتحدّث وحدها',
  updated: 'آخر تحديث',
  ago: { now: 'هسه', one: 'قبل دقيقة', two: 'قبل دقيقتين', few: 'قبل {n} دقايق', many: 'قبل {n} دقيقة' } satisfies Ago,
  loading: 'نجيب الرحلات',
  clock: 'الوقت بالعراق',
  airports: 'المطارات',
  off: 'رحلات مطار {city} ما توصلنا مباشر بعد.',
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
  was: 'كان',
  status: {
    scheduled: 'مجدولة', noUpdate: 'بانتظار تحديث', checkIn: 'التسجيل مفتوح', checkInClosed: 'التسجيل مسكّر', gateOpen: 'البوابة مفتوحة', boarding: 'الصعود الآن', finalCall: 'النداء الأخير', gateClosed: 'البوابة مسكّرة',
    departed: 'أقلعت', onTheWay: 'بالطريق', approaching: 'قريبة من المطار', landed: 'هبطت', delayed: 'متأخرة', cancelled: 'ملغاة', diverted: 'تحوّلت لمطار ثاني',
  } satisfies Record<ShownStatus, string>,
}
export type AirportCopy = typeof ar

const en: Localized<AirportCopy>['en'] = {
  meta: { title: '{airport}: live departures and arrivals', description: 'Live flights at {airport}: flight number, city, expected time and status for departures and arrivals.' },
  crumb: '{city} airport',
  menu: { label: 'Iraq airports', desc: 'Live departures and arrivals.' },
  link: 'All flights, live',
  tabs: { dep: 'Departures', arr: 'Arrivals' },
  live: 'Live',
  auto: 'Updates by itself',
  updated: 'Last update',
  ago: { now: 'just now', one: '1 min ago', two: '2 min ago', few: '{n} min ago', many: '{n} min ago' },
  loading: 'Getting the flights',
  clock: 'Time in Iraq',
  airports: 'Airports',
  off: "{city} airport's flights aren't reaching us live yet.",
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
  was: 'was',
  status: {
    scheduled: 'Scheduled', noUpdate: 'Awaiting update', checkIn: 'Check-in open', checkInClosed: 'Check-in closed', gateOpen: 'Gate open', boarding: 'Boarding', finalCall: 'Final call', gateClosed: 'Gate closed',
    departed: 'Departed', onTheWay: 'On the way', approaching: 'Near the airport', landed: 'Landed', delayed: 'Delayed', cancelled: 'Cancelled', diverted: 'Diverted',
  },
}

const ku: Localized<AirportCopy>['ku'] = {
  meta: { title: '{airport}: ڕۆیشتن و گەیشتن ڕاستەوخۆ', description: 'گەشتەکانی {airport} ڕاستەوخۆ: ژمارەی گەشت، شار، کاتی چاوەڕوانکراو و دۆخ.' },
  crumb: 'فڕۆکەخانەی {city}',
  menu: { label: 'فڕۆکەخانەکانی عێراق', desc: 'ڕۆیشتن و گەیشتن ڕاستەوخۆ.' },
  link: 'هەموو گەشتەکان ڕاستەوخۆ',
  tabs: { dep: 'ڕۆیشتن', arr: 'گەیشتن' },
  live: 'ڕاستەوخۆ',
  auto: 'خۆی نوێ دەبێتەوە',
  updated: 'دوا نوێکردنەوە',
  ago: { now: 'هەر ئێستا', one: 'پێش 1 خولەک', two: 'پێش 2 خولەک', few: 'پێش {n} خولەک', many: 'پێش {n} خولەک' },
  loading: 'گەشتەکان دەهێنین',
  clock: 'کات لە عێراق',
  airports: 'فڕۆکەخانەکان',
  off: 'گەشتەکانی فڕۆکەخانەی {city} هێشتا ڕاستەوخۆ ناگەنە لامان.',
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
  was: 'پێشتر',
  status: {
    scheduled: 'خشتەکراوە', noUpdate: 'چاوەڕێی نوێکردنەوە', checkIn: 'تۆمارکردن کراوەیە', checkInClosed: 'تۆمارکردن داخرا', gateOpen: 'دەروازە کراوەیە', boarding: 'سواربوون ئێستا', finalCall: 'دوا بانگ', gateClosed: 'دەروازە داخرا',
    departed: 'فڕی', onTheWay: 'لە ڕێگایە', approaching: 'نزیکی فڕۆکەخانە', landed: 'نیشتەوە', delayed: 'دواکەوتووە', cancelled: 'هەڵوەشێنراوە', diverted: 'گۆڕدرا بۆ فڕۆکەخانەیەکی تر',
  },
}

export const airport: Localized<AirportCopy> = { ar, en, ku }
