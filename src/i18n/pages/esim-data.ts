/**
 * "How much data do I need?" helper copy (Dec 17 2026). NEW MICROCOPY – review (ar, en).
 * Kurdish (ku) is a DRAFT for the Rahal team to review before launch.
 * Figures (MB per hour, plan sizes, presets) live in src/data/esim-data-usage.ts, not here.
 * Placeholders: {n} number, {gb} plan size, {country} country name, {days} "7 days".
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: {
    title: 'كم داتا أحتاج بالسفر؟ حاسبة باقة eSIM | رحّال',
    description: 'اختار كم يوم سفرتك وشنو تستخدم بالموبايل: خرائط، سوشيال ميديا، مكالمات فيديو، مشاهدة. ونقترحلك حجم باقة eSIM رحّال المناسب.',
  },
  crumb: 'شكد بيانات أحتاج؟',
  title: 'شكد بيانات تحتاج؟',
  lead: 'گلنا كم يوم سفرتك وشنو تسوي بالموبايل، ونقترحلك حجم الباقة.',
  country: { label: 'وين مسافر؟' },
  days: { label: 'كم يوم السفرة؟', less: 'يوم أقل', more: 'يوم أكثر', one: 'يوم', few: 'أيام', other: 'يوم' },
  presets: {
    label: 'شلون تستخدم الموبايل؟',
    light: { name: 'خفيف', hint: 'خرائط ورسائل' },
    normal: { name: 'عادي', hint: 'وسوشيال ميديا' },
    heavy: { name: 'هواية', hint: 'ومكالمات ومشاهدة' },
  },
  activities: {
    label: 'كم ساعة باليوم؟',
    hours: '{n} ساعة باليوم',
    half: '½',
    none: 'لا',
    maps: { name: 'الخرائط', apps: 'Google Maps، Waze' },
    messaging: { name: 'الرسائل', apps: 'WhatsApp، Telegram' },
    browsing: { name: 'التصفح', apps: 'أخبار، حجوزات، تسوّق' },
    social: { name: 'السوشيال ميديا', apps: 'Instagram، TikTok، Snapchat' },
    calls: { name: 'مكالمات الفيديو', apps: 'WhatsApp، FaceTime' },
    streaming: { name: 'المشاهدة', apps: 'YouTube، Netflix' },
  },
  result: {
    title: 'نقترحلك',
    unlimited: 'غير محدودة',
    need: 'تحتاج تقريباً {gb} خلال {days}',
    perDay: 'حوالي {mb} باليوم',
    cta: 'شوف باقات {gb} إلى {country}',
    ctaUnlimited: 'شوف الباقات غير المحدودة إلى {country}',
    note: 'أرقام تقريبية، والاستهلاك الحقيقي يختلف حسب جودة الفيديو وإعدادات التطبيقات. ضفنا شوية زيادة احتياط.',
    big: 'استخدامك عالي، فالباقة غير المحدودة أريحلك.',
  },
  table: {
    title: 'كم تصرف الساعة الوحدة؟',
    lead: 'أرقام تقريبية لساعة استخدام، حتى تقدّر بنفسك.',
    activity: 'الاستخدام',
    hour: 'بالساعة',
  },
  save: {
    title: 'شلون توفر داتا؟',
    tips: [
      'نزّل خريطة المدينة على Google Maps قبل لا تسافر، وتشتغل بدون نت.',
      'طفّي التشغيل التلقائي للفيديو بإعدادات Instagram وTikTok.',
      'خلّي نسخ الصور الاحتياطي وتحديث التطبيقات على الواي فاي بس.',
    ],
  },
  link: 'ما تدري شكد تحتاج؟ احسبها',
  open: 'احسب شكد بيانات تحتاج',
}

export type EsimDataCopy = typeof ar

const en: EsimDataCopy = {
  meta: {
    title: 'How much data do I need when travelling? eSIM calculator | Rahal',
    description: 'Pick your trip length and what you use your phone for: maps, social media, video calls, streaming. We suggest the right Rahal eSIM plan size.',
  },
  crumb: 'How much data?',
  title: 'How much data do you need?',
  lead: 'Tell us how long your trip is and what you do on your phone, and we suggest a plan size.',
  country: { label: 'Where are you going?' },
  days: { label: 'How many days?', less: 'One day less', more: 'One day more', one: 'day', few: 'days', other: 'days' },
  presets: {
    label: 'How do you use your phone?',
    light: { name: 'Light', hint: 'Maps and messages' },
    normal: { name: 'Typical', hint: 'Plus social media' },
    heavy: { name: 'Heavy', hint: 'Plus calls and video' },
  },
  activities: {
    label: 'Hours a day',
    hours: '{n} hours a day',
    half: '½',
    none: 'None',
    maps: { name: 'Maps', apps: 'Google Maps, Waze' },
    messaging: { name: 'Messaging', apps: 'WhatsApp, Telegram' },
    browsing: { name: 'Browsing', apps: 'News, bookings, shopping' },
    social: { name: 'Social media', apps: 'Instagram, TikTok, Snapchat' },
    calls: { name: 'Video calls', apps: 'WhatsApp, FaceTime' },
    streaming: { name: 'Streaming', apps: 'YouTube, Netflix' },
  },
  result: {
    title: 'We suggest',
    unlimited: 'Unlimited',
    need: 'About {gb} for {days}',
    perDay: 'About {mb} a day',
    cta: 'See {gb} plans for {country}',
    ctaUnlimited: 'See unlimited plans for {country}',
    note: 'Rough figures: real use depends on video quality and app settings. We added a little extra to be safe.',
    big: 'That is a lot of data, so an unlimited plan is the easier choice.',
  },
  table: {
    title: 'How much does an hour use?',
    lead: 'Rough figures for one hour, so you can work it out yourself.',
    activity: 'Activity',
    hour: 'Per hour',
  },
  save: {
    title: 'How to use less data',
    tips: [
      'Download the city in Google Maps before you fly; it works without internet.',
      'Turn off video autoplay in Instagram and TikTok settings.',
      'Keep photo backups and app updates on Wi‑Fi only.',
    ],
  },
  link: 'Not sure how much? Work it out',
  open: 'Work out how much data you need',
}

/* DRAFT – Kurdish (Sorani) for team review */
const ku: EsimDataCopy = {
  meta: {
    title: 'لە گەشتدا چەند داتام پێویستە؟ حاسیبەی eSIM | ڕەحاڵ',
    description: 'ماوەی گەشتەکەت و بەکارهێنانی مۆبایلەکەت هەڵبژێرە: نەخشە، سۆشیاڵ میدیا، پەیوەندی ڤیدیۆیی، سەیرکردن. قەبارەی گونجاوی پاکێجی eSIMی ڕەحاڵت بۆ پێشنیار دەکەین.',
  },
  crumb: 'چەند داتا؟',
  title: 'چەند داتات پێویستە؟',
  lead: 'پێمان بڵێ گەشتەکەت چەند ڕۆژە و بە مۆبایلەکەت چی دەکەیت، قەبارەی پاکێجێکت بۆ پێشنیار دەکەین.',
  country: { label: 'بۆ کوێ دەچیت؟' },
  days: { label: 'چەند ڕۆژ؟', less: 'ڕۆژێک کەمتر', more: 'ڕۆژێک زیاتر', one: 'ڕۆژ', few: 'ڕۆژ', other: 'ڕۆژ' },
  presets: {
    label: 'چۆن مۆبایل بەکاردەهێنیت؟',
    light: { name: 'کەم', hint: 'نەخشە و نامە' },
    normal: { name: 'ئاسایی', hint: 'لەگەڵ سۆشیاڵ میدیا' },
    heavy: { name: 'زۆر', hint: 'لەگەڵ پەیوەندی و ڤیدیۆ' },
  },
  activities: {
    label: 'چەند کاتژمێر لە ڕۆژێکدا؟',
    hours: '{n} کاتژمێر لە ڕۆژێکدا',
    half: '½',
    none: 'نا',
    maps: { name: 'نەخشە', apps: 'Google Maps، Waze' },
    messaging: { name: 'نامە', apps: 'WhatsApp، Telegram' },
    browsing: { name: 'گەڕان لە ئینتەرنێت', apps: 'هەواڵ، حجز، بازاڕکردن' },
    social: { name: 'سۆشیاڵ میدیا', apps: 'Instagram، TikTok، Snapchat' },
    calls: { name: 'پەیوەندی ڤیدیۆیی', apps: 'WhatsApp، FaceTime' },
    streaming: { name: 'سەیرکردن', apps: 'YouTube، Netflix' },
  },
  result: {
    title: 'پێشنیارمان',
    unlimited: 'بێسنوور',
    need: 'نزیکەی {gb} بۆ {days}',
    perDay: 'نزیکەی {mb} لە ڕۆژێکدا',
    cta: 'پاکێجەکانی {gb} بۆ {country} ببینە',
    ctaUnlimited: 'پاکێجە بێسنوورەکان بۆ {country} ببینە',
    note: 'ژمارەکان نزیکەیین: بەکارهێنانی ڕاستەقینە بە کوالیتی ڤیدیۆ و ڕێکخستنی ئەپەکان دەگۆڕێت. کەمێک زیادەمان بۆ دڵنیایی داناوە.',
    big: 'بەکارهێنانت زۆرە، بۆیە پاکێجی بێسنوور ئاسانترە.',
  },
  table: {
    title: 'کاتژمێرێک چەند داتا دەبات؟',
    lead: 'ژمارەی نزیکەیی بۆ کاتژمێرێک، بۆ ئەوەی خۆت هەژماری بکەیت.',
    activity: 'بەکارهێنان',
    hour: 'بۆ کاتژمێرێک',
  },
  save: {
    title: 'چۆن داتا کەمتر بەکاربهێنیت',
    tips: [
      'پێش گەشت نەخشەی شارەکە لە Google Maps دابەزێنە، بەبێ ئینتەرنێت کار دەکات.',
      'لێدانی خۆکاری ڤیدیۆ لە ڕێکخستنەکانی Instagram و TikTok بکوژێنەوە.',
      'باکئەپی وێنە و نوێکردنەوەی ئەپەکان تەنها لەسەر Wi‑Fi بهێڵەرەوە.',
    ],
  },
  link: 'نازانیت چەندت پێویستە؟ هەژماری بکە',
  open: 'هەژمار بکە چەند داتات پێویستە',
}

export const esimData: Localized<EsimDataCopy> = { ar, en, ku }
