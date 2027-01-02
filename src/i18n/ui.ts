/**
 * Global UI copy (header, footer, handoff sheet, planner, shared controls).
 * Sources, marked per group:
 *   LIVE        = verbatim from live rahal.net in that locale (docs/inventory)
 *   BRIEF       = Arabic wording given by the team in the V2 brief
 *   NEW MICROCOPY – review = written for V2 (English by us; Kurdish = draft, see QUESTIONS Q20)
 * Missing en/ku keys fall back to Arabic (lib/i18n.ts → docs/i18n-missing.md).
 */
import { brand } from '../data/glossary'
import type { Localized } from '../lib/i18n'

export type UiCopy = typeof ar

const ar = {
  brand: brand.ar,
  // LIVE
  a11y: { skip: 'تخطَّ إلى المحتوى', home: 'رحّال، الصفحة الرئيسية', menuOpen: 'فتح القائمة', close: 'سكّر', language: 'اللغة', breadcrumb: 'مسار الصفحة' },
  // LIVE (home, about, services, blog, guide, careers, contact) + NEW MICROCOPY (offers, help, app, payments)
  /** The one note beside every made-up price, until the booking API gives real ones. */
  samplePrices: 'أسعار تجريبية',
  nav: {
    home: 'الرئيسية', about: 'من نحن', services: 'خدماتنا', offers: 'العروض', guide: 'دليل السفر', blog: 'مدونة رحّال',
    help: 'المساعدة', app: 'رحّال بـ SuperQi', contact: 'تواصل معنا', careers: 'الوظائف', maktab: 'مكتب رحّال', discover: 'اكتشف رحّال', privacy: 'سياسة الخصوصية',
    flights: 'حجز تذاكر الطيران', hotels: 'حجز فنادق', esim: 'رحّال eSIM', payments: 'الدفع والأقساط', visa: 'التأشيرات',
    servicesBlurb: 'رحلتك لا تبدأ في المطار. تبدأ حين تقرر أن تذهب.',
    // NEW MICROCOPY – review (services mega menu)
    allServices: 'كل الخدمات',
    guideDesc: { guide: 'عادات أهل البلد، الكلفة والتنقل.', blog: 'نصائح سفر، أخبار رحّال وعروض تخليك تسافر أذكى.' },
    servicesDesc: { flights: 'ابحث واحجز تذاكر الطيران', hotels: 'ابحث واحجز فندقك في وجهتك', esim: 'باقات بيانات eSIM للسفر', visa: 'دليل التأشيرات لحاملي الجواز العراقي' },
  },
  // LIVE footer
  footer: {
    tagline: 'رحّال بوابتك لتجارب سفر استثنائية من العراق الى العالم',
    newsletterTitle: 'النشرة الإخبارية', newsletterBody: 'اشترك للحصول على عروض حصرية وتحديثات السفر.', newsletterCta: 'اشتراك',
    quickLinks: 'روابط سريعة', servicesTitle: 'خدماتنا', contactTitle: 'تواصل معنا', city: 'بغداد',
    copyright: '© 2027 رحّال للسياحة والسفر، جميع الحقوق محفوظة. جزء من منظومة SuperQi.',
    iata: 'وكيل معتمد من IATA', partOf: 'جزء من منظومة SuperQi',
    guidesTitle: 'دليل السفر', companyTitle: 'الشركة', helpTitle: 'المساعدة',
  },
  // Handoff sheet: BRIEF (steps, no SuperQi, QR line is LIVE), NEW MICROCOPY for the rest
  handoff: {
    title: 'كمّل برحّال داخل SuperQi',
    prepared: 'اللي جهّزته',
    nextTitle: 'شنو يصير بعدين',
    steps: ['يفتح SuperQi', 'تدخل رحّال', 'تكمل الحجز'],
    openNote: 'راح نفتحلك رحّال، كمّل من هناك',
    cta: 'افتح رحّال بـ SuperQi',
    noApp: 'ما عندك SuperQi؟',
    noAppBody: 'نزّل تطبيق SuperQi من المتجر، وبعدها ادخل على رحّال.',
    appStore: 'App Store',
    playStore: 'Google Play',
    downloadOn: 'نزّل SuperQi من',
    getItOn: 'نزّل SuperQi من',
    qrTitle: 'امسح الرمز بكاميرا تلفونك',
    qrBody: 'ينفتح رحّال بـ SuperQi، وإذا ما عندك SuperQi ينفتح المتجر',
    codeLabel: 'كود الخصم',
    codeNote: 'استخدم الكود بخانة الرمز الترويجي وقت الدفع.',
    illustrative: 'واجهة توضيحية',
  },
  // Trip Planner: BRIEF (title, tabs, phone question, CTA, saved trip, note) + NEW MICROCOPY
  planner: {
    title: 'خطّط رحلتك',
    tabs: { flights: 'طيران', hotels: 'فنادق', esim: 'eSIM' },
    from: 'من وين', to: 'لوين', swap: 'بدّل الاتجاه',
    tripType: { round: 'ذهاب وعودة', oneway: 'ذهاب فقط' },
    depart: 'الذهاب', ret: 'العودة', dates: 'التواريخ', datesPick: 'اختار التاريخ',
    passengers: 'المسافرين', adults: 'بالغين', adultsHint: '12 سنة وأكثر', children: 'أطفال', childrenHint: 'من 2 إلى 11', infants: 'رضّع', infantsHint: 'أقل من سنتين',
    city: 'المدينة', checkIn: 'الدخول', checkOut: 'الخروج', guests: 'النزلاء', rooms: 'الغرف', nights: 'ليالي', night: 'ليلة',
    country: 'البلد', days: 'مدة السفرة', dayUnit: 'يوم', phoneCheck: 'هل تلفونك يدعم eSIM؟',
    searchPlaceholder: 'ابحث عن مدينة أو بلد', noResults: 'ما لگينا هالمكان. جرّب اسم مدينة ثانية.', popular: 'وجهات مشهورة',
    cta: 'كمّل الحجز بـ SuperQi', prepare: 'جهّز رحلتك', missing: 'كمّل هالخانات حتى نجهّز بطاقتك',
    saved: 'رحلتك اللي خططتها', clear: 'امسح', edit: 'عدّل',
    done: 'تم', confirm: 'تأكيد', cancel: 'إلغاء', clearDates: 'امسح التواريخ',
    tripCard: 'بطاقة رحلتك', boarding: 'بطاقة صعود', passengerCount: 'مسافر', guestUnit: 'نزيل', roomUnit: 'غرفة', guestUnitOne: 'نزيل', roomUnitOne: 'غرفة', passengerCountOne: 'مسافر',
    pricesInApp: 'الأسعار المحدثة برحّال داخل SuperQi',
    originNote: 'حسب توفر الرحلات برحّال داخل SuperQi',
    minus: 'نقّص', plus: 'زيد',
  },
  // NEW MICROCOPY (shared controls) + BRIEF (learn more, start in app, use in app, available in app)
  common: {
    learnMore: 'اعرف أكثر', startInApp: 'ابدأ بـ SuperQi', availableInApp: 'متوفر داخل SuperQi', openInSuperQi: 'افتح رحّال بـ SuperQi', signIn: 'تسجيل الدخول',
    copy: 'انسخ الكود', copied: 'تم النسخ ✓', copiedLong: 'تم نسخ الكود ✓', useInApp: 'استخدمه بـ SuperQi',
    search: 'ابحث', showAll: 'شوف الكل', showLess: 'أقل', listView: 'قائمة', mapView: 'خريطة', readGuide: 'اقرأ الدليل', planTrip: 'خطّط رحلة',
    readMore: 'اقرأ المقال', backToTop: 'للأعلى', loading: 'جارٍ التحميل…', moment: 'لحظة وحدة', retry: 'جرّب مرة ثانية',
    arabicOnly: 'هذا المحتوى متوفر بالعربية حالياً.', updated: 'آخر تحديث', source: 'المصدر', minutes: 'دقائق قراءة',
    active: 'فعّال', ended: 'منتهي', all: 'الكل',
    prev: 'السابق', next: 'التالي', of: 'من',
  },
}

const en: Localized<UiCopy>['en'] = {
  brand: brand.en,
  a11y: { skip: 'Skip to content', home: 'Rahal, home page', menuOpen: 'Open menu', close: 'Close', language: 'Language', breadcrumb: 'Breadcrumb' },
  samplePrices: 'Sample prices',
  nav: {
    home: 'Home', about: 'About Us', services: 'Services', offers: 'Offers', guide: 'Travel Guide', blog: 'Blog',
    help: 'Help', app: 'Rahal in SuperQi', contact: 'Contact Us', careers: 'Careers', maktab: 'Maktab Rahal', discover: 'Discover Rahal', privacy: 'Privacy Policy',
    flights: 'Flights', hotels: 'Hotels', esim: 'Rahal eSIM', payments: 'Payments & instalments', visa: 'Visas',
    servicesBlurb: "Your trip doesn't start at the airport. It starts when you decide to go.",
    allServices: 'All services',
    guideDesc: { guide: 'Local customs, costs and getting around.', blog: 'Travel tips, Rahal news and offers that help you travel smarter.' },
    servicesDesc: { flights: 'Search and book flights', hotels: 'Search and book your hotel', esim: 'eSIM data plans for travel', visa: 'Visa requirements for Iraqi passport holders' },
  },
  footer: {
    tagline: 'Rahal is your gateway to exceptional travel experiences from Iraq to the world.',
    newsletterTitle: 'Our Newsletter', newsletterBody: 'Subscribe to get exclusive deals and travel updates delivered to your inbox.', newsletterCta: 'Subscribe',
    quickLinks: 'Quick Links', servicesTitle: 'Our Services', contactTitle: 'Contact Us', city: 'Baghdad',
    copyright: '© 2027 Rahal Tourism & Travel - All rights reserved. Part of the SuperQi ecosystem.',
    iata: 'IATA accredited agent', partOf: 'Part of the SuperQi ecosystem',
    guidesTitle: 'Travel Guide', companyTitle: 'Company', helpTitle: 'Help',
  },
  handoff: {
    title: 'Continue with Rahal inside SuperQi', prepared: 'What you prepared', nextTitle: 'What happens next',
    steps: ['SuperQi opens', 'You enter Rahal', 'You finish booking'],
    openNote: "We'll open Rahal for you. Continue from there.", cta: 'Open Rahal in SuperQi',
    noApp: "Don't have SuperQi?", noAppBody: 'Download the SuperQi app from your store, then open Rahal inside it.',
    appStore: 'App Store', playStore: 'Google Play', downloadOn: 'Get SuperQi on the', getItOn: 'Get SuperQi on',
    qrTitle: "Scan the code with your phone's camera", qrBody: "Rahal opens inside SuperQi. If you don't have SuperQi, its store page opens",
    codeLabel: 'Promo code', codeNote: 'Enter the code in the promo-code field at checkout.', illustrative: 'Illustrative interface',
  },
  planner: {
    title: 'Plan your trip', tabs: { flights: 'Flights', hotels: 'Hotels', esim: 'eSIM' },
    from: 'From', to: 'To', swap: 'Swap direction', tripType: { round: 'Round trip', oneway: 'One way' },
    depart: 'Departure', ret: 'Return', dates: 'Dates', datesPick: 'Choose dates',
    passengers: 'Travellers', adults: 'Adults', adultsHint: '12 years and over', children: 'Children', childrenHint: 'Ages 2–11', infants: 'Infants', infantsHint: 'Under 2',
    city: 'City', checkIn: 'Check-in', checkOut: 'Check-out', guests: 'Guests', rooms: 'Rooms', nights: 'nights', night: 'night',
    country: 'Country', days: 'Trip length', dayUnit: 'days', phoneCheck: 'Does your phone support eSIM?',
    searchPlaceholder: 'Search a city or country', noResults: "We couldn't find that place. Try another city.", popular: 'Popular destinations',
    cta: 'Continue booking in SuperQi', prepare: 'Prepare your trip', missing: 'Fill these in to prepare your card',
    saved: 'The trip you planned', clear: 'Clear', edit: 'Edit',
    done: 'Done', confirm: 'Confirm', cancel: 'Cancel', clearDates: 'Clear dates',
    tripCard: 'Your trip card', boarding: 'Boarding pass', passengerCount: 'travellers', guestUnit: 'guests', roomUnit: 'rooms', guestUnitOne: 'guest', roomUnitOne: 'room', passengerCountOne: 'traveller',
    pricesInApp: 'Up-to-date prices are in Rahal inside SuperQi', originNote: 'Subject to flights available in Rahal inside SuperQi', minus: 'Decrease', plus: 'Increase',
  },
  common: {
    learnMore: 'Learn more', startInApp: 'Start in SuperQi', availableInApp: 'Available inside SuperQi', openInSuperQi: 'Open in SuperQi', signIn: 'Sign in',
    copy: 'Copy code', copied: 'Copied ✓', copiedLong: 'Code copied ✓', useInApp: 'Use it in SuperQi',
    search: 'Search', showAll: 'See all', showLess: 'Less', listView: 'List', mapView: 'Map', readGuide: 'Read the guide', planTrip: 'Plan a trip',
    readMore: 'Read the article', backToTop: 'Back to top', loading: 'Loading…', moment: 'One moment', retry: 'Try again',
    arabicOnly: 'This content is currently available in Arabic.', updated: 'Last updated', source: 'Source', minutes: 'min read',
    active: 'Active', ended: 'Ended', all: 'All', prev: 'Previous', next: 'Next', of: 'of',
  },
}

/** Kurdish: LIVE strings where the live /ku site has them; the rest are drafts for review (Q20). */
const ku: Localized<UiCopy>['ku'] = {
  brand: brand.ku, // one spelling from the glossary – Rahal team to confirm
  a11y: { skip: 'بازدان بۆ ناوەڕۆک', home: 'ڕەحاڵ، لاپەڕەی سەرەکی', menuOpen: 'کردنەوەی لیست', close: 'داخستن', language: 'زمان', breadcrumb: 'ڕێڕەوی لاپەڕە' },
  samplePrices: 'نرخی نموونە', // DRAFT ku – team review
  nav: {
    home: 'سەرەتا', about: 'دەربارەمان', services: 'خزمەتگوزارییەکان', offers: 'ئۆفەرەکان', guide: 'ڕێبەری گەشت', blog: 'بلۆگی ڕەحاڵ',
    help: 'یارمەتی', app: 'ڕەحاڵ لە SuperQi', contact: 'پەیوەندی', careers: 'هەلی کار', maktab: 'مەکتەبی ڕەحاڵ', discover: 'ڕەحاڵ بناسە', privacy: 'سیاسەتی تایبەتمەندی',
    flights: 'حجزکردنی بلیتی فڕۆکە', hotels: 'حجزکردنی هوتێل', esim: 'ڕەحاڵ eSIM', payments: 'پارەدان و قیست', visa: 'ڤیزا',
    allServices: 'هەموو خزمەتگوزارییەکان',
    // DRAFT SORANI – needs review by the Rahal team
    servicesBlurb: 'گەشتەکەت لە فڕۆکەخانە دەست پێناکات. ئەو کاتە دەست پێدەکات کە بڕیار دەدەیت بڕۆیت.',
    guideDesc: { guide: 'نەریتی خەڵک، تێچوون و هاتوچۆ.', blog: 'ئامۆژگاری گەشت، هەواڵەکانی ڕەحاڵ و ئۆفەر کە یارمەتیت دەدەن زیرەکانەتر گەشت بکەیت.' },
    servicesDesc: { flights: 'بلیتی فڕۆکە بگەڕێ و حجز بکە', hotels: 'هوتێلەکەت لە شوێنی گەشتەکەت بگەڕێ و حجز بکە', esim: 'پاکێجی داتای eSIM بۆ گەشت', visa: 'مەرجەکانی چوونەژوورەوە و ڤیزا بۆ گەشتیاری عێراقی' },
  },
  footer: {
    tagline: 'ڕەحاڵ دەروازەکەتە بۆ ئەزموونی گەشتی نایاب لە عێراقەوە بۆ جیهان',
    newsletterTitle: 'نامەی هەواڵ', newsletterBody: 'بەشداری بکە بۆ وەرگرتنی ئۆفەری تایبەت و نوێکارییەکانی گەشت.', newsletterCta: 'بەشداری بکە',
    quickLinks: 'بەستەرە خێراکان', servicesTitle: 'خزمەتگوزارییەکانمان', contactTitle: 'پەیوەندیمان پێوە بکە', city: 'بەغدا',
    copyright: '© 2027 ڕەحاڵ بۆ گەشت و گوزار، هەموو مافەکان پارێزراون. بەشێکە لە سیستەمی SuperQi.',
    iata: 'بریکاری بڕوانامەدار لە IATA', partOf: 'بەشێکە لە سیستەمی SuperQi', guidesTitle: 'ڕێبەری گەشت', companyTitle: 'کۆمپانیا', helpTitle: 'یارمەتی',
  },
  handoff: {
    title: 'لە ناو SuperQi بەردەوام بە لەگەڵ ڕەحاڵ', prepared: 'ئەوەی ئامادەت کرد', nextTitle: 'دواتر چی ڕوودەدات',
    steps: ['SuperQi دەکرێتەوە', 'دەچیتە ناو ڕەحاڵ', 'حجزەکە تەواو دەکەیت'],
    openNote: 'ڕەحاڵت بۆ دەکەینەوە، لەوێ بەردەوام بە', cta: 'ڕەحاڵ لە SuperQi بکەرەوە',
    noApp: 'SuperQi ـت نییە؟', noAppBody: 'ئەپی SuperQi لە ستۆر دابەزێنە، پاشان بچۆ ناو ڕەحاڵ.',
    downloadOn: 'SuperQi دابەزێنە لە', getItOn: 'SuperQi دابەزێنە لە',
    qrTitle: 'کۆدەکە بە کامێرای مۆبایلەکەت سکان بکە', qrBody: 'ڕەحاڵ لە ناو SuperQi دەکرێتەوە، ئەگەر SuperQi ـت نەبێت ستۆرەکە دەکرێتەوە',
    codeLabel: 'کۆدی داشکاندن', codeNote: 'کۆدەکە لە کاتی پارەداندا لە خانەی کۆدی بەرزکردنەوە بنووسە.', illustrative: 'ڕووکاری ڕوونکەرەوە',
  },
  planner: {
    title: 'گەشتەکەت پلان بکە', tabs: { flights: 'فڕین', hotels: 'هوتێل', esim: 'eSIM' },
    from: 'لە کوێوە', to: 'بۆ کوێ', swap: 'ئاراستە بگۆڕە', tripType: { round: 'چوون و گەڕانەوە', oneway: 'تەنها چوون' },
    depart: 'چوون', ret: 'گەڕانەوە', dates: 'بەروارەکان', datesPick: 'بەروار هەڵبژێرە',
    passengers: 'گەشتیاران', adults: 'گەورە', adultsHint: '12 ساڵ و زیاتر', children: 'منداڵ', childrenHint: '2 تا 11 ساڵ', infants: 'کۆرپە', infantsHint: 'کەمتر لە 2 ساڵ',
    city: 'شار', checkIn: 'چوونەژوورەوە', checkOut: 'دەرچوون', guests: 'میوانەکان', rooms: 'ژوورەکان', nights: 'شەو', night: 'شەو',
    country: 'وڵات', days: 'ماوەی گەشت', dayUnit: 'ڕۆژ', phoneCheck: 'ئایا مۆبایلەکەت پشتگیری eSIM دەکات؟',
    searchPlaceholder: 'بەدوای شار یان وڵاتێکدا بگەڕێ', noResults: 'ئەو شوێنەمان نەدۆزییەوە. شارێکی تر تاقی بکەرەوە.', popular: 'شوێنە بەناوبانگەکان',
    cta: 'حجزەکە لە SuperQi تەواو بکە', prepare: 'گەشتەکەت ئامادە بکە', missing: 'ئەم خانانە پڕ بکەرەوە بۆ ئامادەکردنی کارتەکەت',
    saved: 'ئەو گەشتەی پلانت کرد', clear: 'سڕینەوە', edit: 'دەستکاری',
    done: 'تەواو', confirm: 'دڵنیاکردنەوە', cancel: 'هەڵوەشاندنەوە', clearDates: 'بەروارەکان بسڕەوە',
    tripCard: 'کارتی گەشتەکەت', boarding: 'کارتی سواربوون', passengerCount: 'گەشتیار', guestUnit: 'میوان', roomUnit: 'ژوور',
    pricesInApp: 'نرخە نوێکان لە ڕەحاڵن لە ناو SuperQi', originNote: 'بەپێی فڕینە بەردەستەکان لە ڕەحاڵ لە ناو SuperQi', minus: 'کەمکردنەوە', plus: 'زیادکردن',
  },
  common: {
    learnMore: 'زیاتر بزانە', startInApp: 'لە SuperQi دەست پێبکە', availableInApp: 'لە ناو SuperQi بەردەستە', openInSuperQi: 'لە SuperQi بیکەرەوە', signIn: 'چوونەژوورەوە',
    copy: 'کۆدەکە کۆپی بکە', copied: 'کۆپی کرا ✓', copiedLong: 'کۆدەکە کۆپی کرا ✓', useInApp: 'لە SuperQi بەکاری بهێنە',
    search: 'گەڕان', showAll: 'هەمووی ببینە', showLess: 'کەمتر', listView: 'لیست', mapView: 'نەخشە', readGuide: 'ڕێبەرەکە بخوێنەوە', planTrip: 'گەشتێک پلان بکە',
    readMore: 'بابەتەکە بخوێنەوە', backToTop: 'بۆ سەرەوە', loading: 'بارکردن…', moment: 'یەک چرکە', retry: 'دووبارە هەوڵ بدەرەوە',
    arabicOnly: 'ئەم ناوەڕۆکە ئێستا تەنها بە عەرەبی بەردەستە.', updated: 'دوایین نوێکردنەوە', source: 'سەرچاوە', minutes: 'خولەک خوێندنەوە',
    active: 'چالاک', ended: 'کۆتایی هات', all: 'هەموو', prev: 'پێشوو', next: 'دواتر', of: 'لە',
  },
}

export const ui: Localized<UiCopy> = { ar, en, ku }
