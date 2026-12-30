/**
 * Iraq's airports, live: the homepage's board (components/astro/sections/AirportWidget.astro). {city} = the airport's city.
 * Column names, tabs and "live / last update" are the words of the board on rahal.net today. The rest is NEW MICROCOPY –
 * review. Kurdish: DRAFT (Sorani), needs a native speaker.
 */
import type { Localized } from '../../lib/i18n'
import type { Ago, Kind, ShownStatus } from '../../lib/airport-board'

export type Left = Ago & { hour: string; hours: string }

const ar = {
  title: 'مطارات العراق',
  lead: 'طيارتك بوقتها؟ أهلك وصلوا؟ شوف هنا.',
  link: 'كل الرحلات مباشر',
  tabs: { dep: 'المغادرون', arr: 'القادمون' },
  live: 'مباشر',
  paused: 'مو مباشر هسه',
  auto: 'تتحدّث وحدها',
  updated: 'آخر تحديث',
  ago: { now: 'هسه', one: 'قبل دقيقة', two: 'قبل دقيقتين', few: 'قبل {n} دقايق', many: 'قبل {n} دقيقة' } satisfies Ago,
  loading: 'نجيب الرحلات',
  clock: 'الوقت بالعراق',
  airports: 'المطارات',
  off: 'رحلات مطار {city} ما توصلنا مباشر بعد.',
  cols: { time: 'الوقت', dep: 'الوجهة', arr: 'قادمة من', flight: 'الخطوط ورقم الرحلة', status: 'الحالة' },
  /** The next flight, counted from its expected time. `hour` / `hours`: more than one hour away, more than two. */
  left: {
    dep: { now: 'تطلع هسه', one: 'تطلع بعد دقيقة', two: 'تطلع بعد دقيقتين', few: 'تطلع بعد {n} دقايق', many: 'تطلع بعد {n} دقيقة', hour: 'تطلع بعد أكثر من ساعة', hours: 'تطلع بعد أكثر من ساعتين' },
    arr: { now: 'توصل هسه', one: 'توصل بعد دقيقة', two: 'توصل بعد دقيقتين', few: 'توصل بعد {n} دقايق', many: 'توصل بعد {n} دقيقة', hour: 'توصل بعد أكثر من ساعة', hours: 'توصل بعد أكثر من ساعتين' },
  } satisfies Record<Kind, Left>,
  tomorrow: 'باچر',
  none: 'ماكو رحلات هسه.',
  late: 'ما وصلنا تحديث جديد، فهاي مواعيد الجدول.',
  down: 'الرحلات ما توصلنا هسه. نجرّب مرة ثانية كل دقيقة.',
  moved: 'وقت جديد',
  was: 'كان',
  status: {
    scheduled: 'مجدولة', noUpdate: 'بانتظار تحديث', checkIn: 'التسجيل مفتوح', checkInClosed: 'التسجيل مسكّر', gateOpen: 'البوابة مفتوحة', boarding: 'الصعود الآن', finalCall: 'النداء الأخير', gateClosed: 'البوابة مسكّرة',
    departed: 'أقلعت', onTheWay: 'بالطريق', approaching: 'قريبة من المطار', landed: 'هبطت', delayed: 'متأخرة', cancelled: 'ملغاة', diverted: 'تحوّلت لمطار ثاني',
  } satisfies Record<ShownStatus, string>,
}
export type AirportCopy = typeof ar

const en: Localized<AirportCopy>['en'] = {
  title: 'Iraq airports',
  lead: 'Is your flight on time? Has your family landed? Check here.',
  link: 'All flights, live',
  tabs: { dep: 'Departures', arr: 'Arrivals' },
  live: 'Live',
  paused: 'Not live right now',
  auto: 'Updates by itself',
  updated: 'Last update',
  ago: { now: 'just now', one: '1 min ago', two: '2 min ago', few: '{n} min ago', many: '{n} min ago' },
  loading: 'Getting the flights',
  clock: 'Time in Iraq',
  airports: 'Airports',
  off: "{city} airport's flights aren't reaching us live yet.",
  cols: { time: 'Time', dep: 'To', arr: 'From', flight: 'Airline and flight', status: 'Status' },
  left: {
    dep: { now: 'Leaves now', one: 'Leaves in 1 min', two: 'Leaves in 2 min', few: 'Leaves in {n} min', many: 'Leaves in {n} min', hour: 'Leaves in over an hour', hours: 'Leaves in over 2 hours' },
    arr: { now: 'Lands now', one: 'Lands in 1 min', two: 'Lands in 2 min', few: 'Lands in {n} min', many: 'Lands in {n} min', hour: 'Lands in over an hour', hours: 'Lands in over 2 hours' },
  },
  tomorrow: 'Tomorrow',
  none: 'No flights right now.',
  late: 'No new update yet, so these are scheduled times.',
  down: "The flights aren't reaching us right now. We try again every minute.",
  moved: 'New time',
  was: 'was',
  status: {
    scheduled: 'Scheduled', noUpdate: 'Awaiting update', checkIn: 'Check-in open', checkInClosed: 'Check-in closed', gateOpen: 'Gate open', boarding: 'Boarding', finalCall: 'Final call', gateClosed: 'Gate closed',
    departed: 'Departed', onTheWay: 'On the way', approaching: 'Near the airport', landed: 'Landed', delayed: 'Delayed', cancelled: 'Cancelled', diverted: 'Diverted',
  },
}

const ku: Localized<AirportCopy>['ku'] = {
  title: 'فڕۆکەخانەکانی عێراق',
  lead: 'گەشتەکەت لە کاتی خۆیدایە؟ خێزانەکەت گەیشتوون؟ لێرە بیبینە.',
  link: 'هەموو گەشتەکان ڕاستەوخۆ',
  tabs: { dep: 'ڕۆیشتن', arr: 'گەیشتن' },
  live: 'ڕاستەوخۆ',
  paused: 'ئێستا ڕاستەوخۆ نییە',
  auto: 'خۆی نوێ دەبێتەوە',
  updated: 'دوا نوێکردنەوە',
  ago: { now: 'هەر ئێستا', one: 'پێش 1 خولەک', two: 'پێش 2 خولەک', few: 'پێش {n} خولەک', many: 'پێش {n} خولەک' },
  loading: 'گەشتەکان دەهێنین',
  clock: 'کات لە عێراق',
  airports: 'فڕۆکەخانەکان',
  off: 'گەشتەکانی فڕۆکەخانەی {city} هێشتا ڕاستەوخۆ ناگەنە لامان.',
  cols: { time: 'کات', dep: 'بۆ', arr: 'لە', flight: 'هێڵ و ژمارەی گەشت', status: 'دۆخ' },
  // New, DRAFT: lead, paused, cols.time, left.
  left: {
    dep: { now: 'ئێستا دەڕوات', one: 'دوای 1 خولەک دەڕوات', two: 'دوای 2 خولەک دەڕوات', few: 'دوای {n} خولەک دەڕوات', many: 'دوای {n} خولەک دەڕوات', hour: 'دوای زیاتر لە کاتژمێرێک دەڕوات', hours: 'دوای زیاتر لە 2 کاتژمێر دەڕوات' },
    arr: { now: 'ئێستا دەگات', one: 'دوای 1 خولەک دەگات', two: 'دوای 2 خولەک دەگات', few: 'دوای {n} خولەک دەگات', many: 'دوای {n} خولەک دەگات', hour: 'دوای زیاتر لە کاتژمێرێک دەگات', hours: 'دوای زیاتر لە 2 کاتژمێر دەگات' },
  },
  tomorrow: 'سبەی',
  none: 'ئێستا هیچ گەشتێک نییە.',
  late: 'نوێکردنەوەی نوێ نەهاتووە، بۆیە ئەمانە کاتی خشتەن.',
  down: 'گەشتەکان ئێستا ناگەنە لامان. هەموو خولەکێک دووبارە هەوڵ دەدەین.',
  moved: 'کاتی نوێ',
  was: 'پێشتر',
  status: {
    scheduled: 'خشتەکراوە', noUpdate: 'چاوەڕێی نوێکردنەوە', checkIn: 'تۆمارکردن کراوەیە', checkInClosed: 'تۆمارکردن داخرا', gateOpen: 'دەروازە کراوەیە', boarding: 'سواربوون ئێستا', finalCall: 'دوا بانگ', gateClosed: 'دەروازە داخرا',
    departed: 'فڕی', onTheWay: 'لە ڕێگایە', approaching: 'نزیکی فڕۆکەخانە', landed: 'نیشتەوە', delayed: 'دواکەوتووە', cancelled: 'هەڵوەشێنراوە', diverted: 'گۆڕدرا بۆ فڕۆکەخانەیەکی تر',
  },
}

export const airport: Localized<AirportCopy> = { ar, en, ku }
