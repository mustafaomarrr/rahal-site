/**
 * Hotel results: night-by-night prices for the stay, and stay totals in the price calendar.
 * NEW MICROCOPY – review. Kurdish (Sorani) is a DRAFT for review by a Sorani speaker.
 * `{n}`, `{total}`, `{avg}`, `{date}`, `{amount}` and `{range}` are filled in.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  title: 'سعر كل ليلة',
  sub: 'أرخص فندق، غرفة وحدة. ليالي الخميس والجمعة أغلى.',
  night: 'ليلة {date}',
  weekend: 'نهاية الأسبوع',
  total: 'مجموع الإقامة',
  avg: 'معدل الليلة',
  cheaper: 'إذا تسجّل دخول {date}، نفس عدد الليالي يكلّف {amount} أقل.',
  use: 'استخدم هالتواريخ',
  used: 'تغيّرت التواريخ إلى {range}.',
  best: 'تواريخك من أرخص الخيارات لهالأسبوعين.',
  stay: '{n} ليالي، المجموع {total}',
  stayHint: 'الأسعار هسه مجموع الإقامة كلها.',
}

export const hotelNightsCopy: Localized<typeof ar> = {
  ar,
  en: {
    title: 'Night by night',
    sub: 'Cheapest hotel, one room. Thursday and Friday nights cost more.',
    night: 'Night of {date}',
    weekend: 'Weekend',
    total: 'Stay total',
    avg: 'Average a night',
    cheaper: 'Check in on {date} and the same number of nights costs {amount} less.',
    use: 'Use these dates',
    used: 'Dates changed to {range}.',
    best: 'Your dates are among the cheapest in these two weeks.',
    stay: '{n} nights, {total} in total',
    stayHint: 'Prices now show the total for your stay.',
  },
  // DRAFT SORANI – review
  ku: {
    title: 'شەو بە شەو',
    sub: 'هەرزانترین هوتێل، یەک ژوور. شەوانی پێنجشەممە و هەینی گرانترن.',
    night: 'شەوی {date}',
    weekend: 'کۆتایی هەفتە',
    total: 'کۆی مانەوە',
    avg: 'تێکڕای شەوێک',
    cheaper: 'ئەگەر لە {date} بچیتە ژوورەوە، هەمان ژمارەی شەو {amount} کەمتر دەکات.',
    use: 'ئەم ڕێکەوتانە بەکاربهێنە',
    used: 'ڕێکەوتەکان گۆڕدران بۆ {range}.',
    best: 'ڕێکەوتەکانت لە هەرزانترینەکانی ئەم دوو هەفتەیەن.',
    stay: '{n} شەو، کۆی گشتی {total}',
    stayHint: 'نرخەکان ئێستا کۆی هەموو مانەوەکە پیشان دەدەن.',
  },
}
