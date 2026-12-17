/**
 * Homepage layout copy (Dec 17 2026: design phase, layout only).
 * Section titles and labels are working copy; every card, price and image is a PLACEHOLDER.
 * Real content is filled in after the design is approved. NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  heading: { lead: 'من قلب العراق', accent: 'إلى العالم' }, // LIVE (h1)
  sub: 'احجز طيرانك وفندقك وeSIM بمكان واحد، وادفع كاش أو بالأقساط.',
  book: {
    label: 'احجز',
    tabs: { flights: 'طيران', hotels: 'فنادق', esim: 'eSIM' },
    flights: [
      { label: 'من', hint: 'مدينة المغادرة' },
      { label: 'إلى', hint: 'وين رايح؟' },
      { label: 'التاريخ', hint: 'ذهاب وعودة' },
      { label: 'المسافرين', hint: 'شكد شخص؟' },
    ],
    hotels: [
      { label: 'الوجهة', hint: 'مدينة أو فندق' },
      { label: 'الدخول والخروج', hint: 'اختار التواريخ' },
      { label: 'الضيوف', hint: 'شكد شخص؟' },
    ],
    esim: [
      { label: 'الدولة', hint: 'وين مسافر؟' },
      { label: 'مدة السفرة', hint: 'كم يوم؟' },
    ],
    search: 'ابحث',
  },
  banners: { label: 'عروض رحّال', slot: 'بانر من فريق التصميم', size: '1600 × 840', prev: 'السابق', next: 'التالي', goTo: 'انتقل إلى البانر' },
  services: { title: 'خدمات رحّال' },
  destinations: {
    title: 'وجهات تستاهل السفر',
    lead: 'اختار وجهتك وكمّل حجزك هنا.',
    cats: ['الكل', 'قريبة', 'شواطئ', 'مدن', 'طبيعة'],
  },
  hotels: { title: 'فنادق مختارة', lead: 'إقامات مريحة بأسعار واضحة.' },
  esim: {
    title: 'إنترنت يسبقك لوجهتك',
    lead: 'باقات eSIM لأكثر من 190 دولة، تفعّلها لما توصل.',
    search: 'دوّر على دولة',
    segs: ['دولة واحدة', 'إقليمية', 'عالمية'],
    pick: 'اختار',
    all: 'كل الباقات',
  },
  pay: {
    title: 'ادفع كاش أو قسّطها',
    lead: 'اختار عدد الأشهر وشوف الدفعة الشهرية قبل لا تحجز.',
    months: 'أشهر',
    monthly: 'الدفعة الشهرية',
    payment: 'دفعة',
    cta: 'اعرف أكثر',
  },
  how: { title: 'شلون تحجز ويه رحّال', steps: ['اختار رحلتك', 'احجز وادفع', 'سافر براحة'], lines: ['دوّر على طيران أو فندق أو باقة eSIM.', 'ادفع كاش أو بالأقساط بخطوات بسيطة.', 'تذاكرك وحجوزاتك توصلك وتلكاها بمكان واحد.'] },
  trust: { title: 'شركاؤنا بالسفر' },
  ph: { image: 'صورة', title: 'العنوان', line: 'سطر وصف', price: 'السعر', plan: 'الباقة', logo: 'شعار', save: 'احفظ', badge: 'وسم' },
  arrows: { prev: 'السابق', next: 'التالي' },
}

export const homeLayout: Localized<typeof ar> = {
  ar,
  en: {
    heading: { lead: 'From the Heart of Iraq', accent: 'to the World' },
    sub: 'Book flights, hotels and eSIM in one place, and pay in full or in instalments.',
    book: {
      label: 'Book',
      tabs: { flights: 'Flights', hotels: 'Hotels', esim: 'eSIM' },
      flights: [
        { label: 'From', hint: 'Departure city' },
        { label: 'To', hint: 'Where to?' },
        { label: 'Dates', hint: 'Round trip' },
        { label: 'Travellers', hint: 'How many?' },
      ],
      hotels: [
        { label: 'Destination', hint: 'City or hotel' },
        { label: 'Check-in and out', hint: 'Add dates' },
        { label: 'Guests', hint: 'How many?' },
      ],
      esim: [
        { label: 'Country', hint: 'Where are you going?' },
        { label: 'Trip length', hint: 'How many days?' },
      ],
      search: 'Search',
    },
    banners: { label: 'Rahal deals', slot: 'Banner from the design team', size: '1600 × 840', prev: 'Previous', next: 'Next', goTo: 'Go to banner' },
    services: { title: 'Rahal services' },
    destinations: { title: 'Places worth the trip', lead: 'Pick a destination and finish your booking here.', cats: ['All', 'Nearby', 'Beaches', 'Cities', 'Nature'] },
    hotels: { title: 'Selected hotels', lead: 'Comfortable stays with clear prices.' },
    esim: { title: 'Internet that gets there first', lead: 'eSIM plans for 190+ countries, activated when you land.', search: 'Search a country', segs: ['Local', 'Regional', 'Global'], pick: 'Choose', all: 'All plans' },
    pay: { title: 'Pay in full or split it', lead: 'Pick the number of months and see the monthly amount before you book.', months: 'months', monthly: 'Monthly payment', payment: 'Payment', cta: 'Learn more' },
    how: { title: 'How booking with Rahal works', steps: ['Pick your trip', 'Book and pay', 'Travel easy'], lines: ['Search flights, hotels or an eSIM plan.', 'Pay in full or in instalments in a few steps.', 'Your tickets and bookings arrive in one place.'] },
    trust: { title: 'Our travel partners' },
    ph: { image: 'Image', title: 'Title', line: 'Description line', price: 'Price', plan: 'Plan', logo: 'Logo', save: 'Save', badge: 'Tag' },
    arrows: { prev: 'Previous', next: 'Next' },
  },
  ku: {
    heading: { lead: 'لە دڵی عێراقەوە', accent: 'بۆ جیهان' },
    sub: 'فڕین و هوتێل و eSIM لە یەک شوێن حجز بکە، بە نەقد یان بە قیست پارە بدە.',
    book: {
      label: 'حجزکردن',
      tabs: { flights: 'فڕین', hotels: 'هوتێل', esim: 'eSIM' },
      flights: [
        { label: 'لە', hint: 'شاری ڕۆیشتن' },
        { label: 'بۆ', hint: 'بۆ کوێ دەچیت؟' },
        { label: 'بەروار', hint: 'چوون و گەڕانەوە' },
        { label: 'گەشتیاران', hint: 'چەند کەس؟' },
      ],
      hotels: [
        { label: 'مەبەست', hint: 'شار یان هوتێل' },
        { label: 'هاتن و ڕۆیشتن', hint: 'بەروار زیاد بکە' },
        { label: 'میوانەکان', hint: 'چەند کەس؟' },
      ],
      esim: [
        { label: 'وڵات', hint: 'بۆ کوێ دەچیت؟' },
        { label: 'ماوەی گەشت', hint: 'چەند ڕۆژ؟' },
      ],
      search: 'گەڕان',
    },
    banners: { label: 'ئۆفەرەکانی ڕەحال', slot: 'بانەر لە تیمی دیزاینەوە', size: '1600 × 840', prev: 'پێشوو', next: 'دواتر', goTo: 'بڕۆ بۆ بانەر' },
    services: { title: 'خزمەتگوزارییەکانی ڕەحال' },
    destinations: { title: 'شوێنانێک کە شایەنی گەشتن', lead: 'مەبەستەکەت هەڵبژێرە و حجزەکەت لێرە تەواو بکە.', cats: ['هەموو', 'نزیک', 'کەنار دەریا', 'شار', 'سروشت'] },
    hotels: { title: 'هوتێلە هەڵبژێردراوەکان', lead: 'مانەوەی ئاسوودە بە نرخی ڕوون.' },
    esim: { title: 'ئینتەرنێت پێش تۆ دەگات', lead: 'پاکێجی eSIM بۆ زیاتر لە 190 وڵات، کاتێک دەگەیت چالاکی بکە.', search: 'بەدوای وڵاتێکدا بگەڕێ', segs: ['یەک وڵات', 'هەرێمی', 'جیهانی'], pick: 'هەڵبژاردن', all: 'هەموو پاکێجەکان' },
    pay: { title: 'بە نەقد یان بە قیست بدە', lead: 'ژمارەی مانگەکان هەڵبژێرە و پارەی مانگانە ببینە پێش حجزکردن.', months: 'مانگ', monthly: 'پارەی مانگانە', payment: 'قیست', cta: 'زیاتر بزانە' },
    how: { title: 'چۆن لەگەڵ ڕەحال حجز دەکەیت', steps: ['گەشتەکەت هەڵبژێرە', 'حجز بکە و پارە بدە', 'بە ئاسوودەیی گەشت بکە'], lines: ['بەدوای فڕین، هوتێل یان پاکێجی eSIM بگەڕێ.', 'بە نەقد یان بە قیست بە چەند هەنگاوێکی سادە پارە بدە.', 'بلیت و حجزەکانت لە یەک شوێن دەگەنە دەستت.'] },
    trust: { title: 'هاوبەشەکانمان لە گەشتدا' },
    ph: { image: 'وێنە', title: 'ناونیشان', line: 'دێڕی وەسف', price: 'نرخ', plan: 'پاکێج', logo: 'لۆگۆ', save: 'پاشەکەوت', badge: 'نیشانە' },
    arrows: { prev: 'پێشوو', next: 'دواتر' },
  },
}
