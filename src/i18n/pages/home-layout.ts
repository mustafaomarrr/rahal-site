/**
 * Homepage layout copy (Dec 17 2026: design phase, layout modelled on Tripadvisor's homepage).
 * Section titles and labels are working copy; prices, plans and hotel cards are PLACEHOLDERS.
 * Real content is filled in after the design is approved. NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  heading: { lead: 'من قلب العراق', accent: 'إلى العالم' }, // LIVE (h1)
  search: {
    label: 'دوّر على رحلتك',
    tabs: { esim: 'eSIM', flights: 'طيران', hotels: 'فنادق' },
    placeholders: {
      esim: 'وين مسافر؟ اكتب اسم الدولة',
      flights: 'منين لوين؟ اكتب مدينة أو مطار',
      hotels: 'اكتب مدينة أو اسم فندق',
    },
    button: 'ابحث',
  },
  banners: {
    label: 'عروض رحّال',
    slot: 'بانر',
    prev: 'البانر السابق',
    next: 'البانر التالي',
    goTo: 'انتقل إلى البانر',
    pause: 'إيقاف التنقل التلقائي',
    play: 'تشغيل التنقل التلقائي',
  },
  strip: {
    title: 'قسّط حجزك على أشهر',
    line: 'ادفع جزء اليوم والباقي على دفعات شهرية، وشوف المبلغ قبل لا تحجز.',
    cta: 'شلون يشتغل',
  },
  destinations: {
    title: 'وجهات يحبها المسافر العراقي',
    lead: 'اختار وجهتك وكمّل حجزك هنا.',
    cities: ['اسطنبول', 'دبي', 'القاهرة', 'الدوحة', 'بيروت', 'البتراء', 'بالي', 'لندن'],
  },
  hotels: { title: 'فنادق مختارة', lead: 'إقامات مريحة بأسعار واضحة.' },
  esim: {
    badge: 'eSIM رحّال',
    title: 'إنترنت يسبقك لوجهتك',
    lead: 'باقات eSIM لأكثر من 190 دولة، تشتريها هنا وتفعّلها لما توصل.',
    cta: 'شوف الباقات',
    popular: 'الأكثر طلباً',
    from: 'يبدأ من',
  },
  pay: {
    title: 'ادفع كاش أو قسّطها',
    lead: 'اختار عدد الأشهر وشوف الدفعة الشهرية قبل لا تحجز.',
    months: 'أشهر',
    monthly: 'الدفعة الشهرية',
    payment: 'دفعة',
    cta: 'اعرف أكثر',
  },
  how: {
    title: 'شلون تحجز ويه رحّال',
    steps: ['اختار رحلتك', 'احجز وادفع', 'سافر براحة'],
    lines: ['دوّر على طيران أو فندق أو باقة eSIM.', 'ادفع كاش أو بالأقساط بخطوات بسيطة.', 'تذاكرك وحجوزاتك توصلك وتلكاها بمكان واحد.'],
  },
  trust: { title: 'شركاؤنا بالسفر', lead: 'نحجزلك على أكثر من 700 شركة طيران.' }, // 700: LIVE (flights service page)
  ph: { image: 'صورة', title: 'اسم الفندق', line: 'المدينة', price: 'السعر لليلة', plan: 'الدولة', save: 'احفظ' },
  arrows: { prev: 'السابق', next: 'التالي' },
}

export const homeLayout: Localized<typeof ar> = {
  ar,
  en: {
    heading: { lead: 'From the Heart of Iraq', accent: 'to the World' },
    search: {
      label: 'Search your trip',
      tabs: { esim: 'eSIM', flights: 'Flights', hotels: 'Hotels' },
      placeholders: { esim: 'Where are you going? Type a country', flights: 'From where to where? Type a city or airport', hotels: 'Type a city or hotel name' },
      button: 'Search',
    },
    banners: { label: 'Rahal deals', slot: 'Banner', prev: 'Previous banner', next: 'Next banner', goTo: 'Go to banner', pause: 'Pause auto-play', play: 'Play auto-play' },
    strip: { title: 'Split your booking into months', line: 'Pay part today and the rest monthly, and see the amount before you book.', cta: 'How it works' },
    destinations: { title: 'Places Iraqi travellers love', lead: 'Pick a destination and finish your booking here.', cities: ['Istanbul', 'Dubai', 'Cairo', 'Doha', 'Beirut', 'Petra', 'Bali', 'London'] },
    hotels: { title: 'Selected hotels', lead: 'Comfortable stays with clear prices.' },
    esim: { badge: 'Rahal eSIM', title: 'Internet that gets there first', lead: 'eSIM plans for 190+ countries. Buy here, activate when you land.', cta: 'See plans', popular: 'Most popular', from: 'From' },
    pay: { title: 'Pay in full or split it', lead: 'Pick the number of months and see the monthly amount before you book.', months: 'months', monthly: 'Monthly payment', payment: 'Payment', cta: 'Learn more' },
    how: { title: 'How booking with Rahal works', steps: ['Pick your trip', 'Book and pay', 'Travel easy'], lines: ['Search flights, hotels or an eSIM plan.', 'Pay in full or in instalments in a few steps.', 'Your tickets and bookings arrive in one place.'] },
    trust: { title: 'Our travel partners', lead: 'We book with 700+ airlines.' },
    ph: { image: 'Image', title: 'Hotel name', line: 'City', price: 'Price per night', plan: 'Country', save: 'Save' },
    arrows: { prev: 'Previous', next: 'Next' },
  },
  ku: {
    heading: { lead: 'لە دڵی عێراقەوە', accent: 'بۆ جیهان' },
    search: {
      label: 'بەدوای گەشتەکەتدا بگەڕێ',
      tabs: { esim: 'eSIM', flights: 'فڕین', hotels: 'هوتێل' },
      placeholders: { esim: 'بۆ کوێ دەچیت؟ ناوی وڵات بنووسە', flights: 'لە کوێوە بۆ کوێ؟ شار یان فڕۆکەخانە بنووسە', hotels: 'شار یان ناوی هوتێل بنووسە' },
      button: 'گەڕان',
    },
    banners: { label: 'ئۆفەرەکانی ڕەحال', slot: 'بانەر', prev: 'بانەری پێشوو', next: 'بانەری دواتر', goTo: 'بڕۆ بۆ بانەر', pause: 'وەستاندنی گۆڕینی خۆکار', play: 'دەستپێکردنی گۆڕینی خۆکار' },
    strip: { title: 'حجزەکەت بە مانگ دابەش بکە', line: 'بەشێک ئەمڕۆ بدە و ئەوی تر مانگانە، و پێش حجزکردن بڕەکە ببینە.', cta: 'چۆن کار دەکات' },
    destinations: { title: 'شوێنانێک گەشتیاری عێراقی خۆشی دەوێن', lead: 'مەبەستەکەت هەڵبژێرە و حجزەکەت لێرە تەواو بکە.', cities: ['ئەستەنبوڵ', 'دوبەی', 'قاهیرە', 'دۆحە', 'بەیروت', 'پێترا', 'بالی', 'لەندەن'] },
    hotels: { title: 'هوتێلە هەڵبژێردراوەکان', lead: 'مانەوەی ئاسوودە بە نرخی ڕوون.' },
    esim: { badge: 'eSIM ـی ڕەحال', title: 'ئینتەرنێت پێش تۆ دەگات', lead: 'پاکێجی eSIM بۆ زیاتر لە 190 وڵات. لێرە بیکڕە و کاتێک گەیشتیت چالاکی بکە.', cta: 'پاکێجەکان ببینە', popular: 'زۆرترین داواکراو', from: 'لە' },
    pay: { title: 'بە نەقد یان بە قیست بدە', lead: 'ژمارەی مانگەکان هەڵبژێرە و پارەی مانگانە ببینە پێش حجزکردن.', months: 'مانگ', monthly: 'پارەی مانگانە', payment: 'قیست', cta: 'زیاتر بزانە' },
    how: { title: 'چۆن لەگەڵ ڕەحال حجز دەکەیت', steps: ['گەشتەکەت هەڵبژێرە', 'حجز بکە و پارە بدە', 'بە ئاسوودەیی گەشت بکە'], lines: ['بەدوای فڕین، هوتێل یان پاکێجی eSIM بگەڕێ.', 'بە نەقد یان بە قیست بە چەند هەنگاوێکی سادە پارە بدە.', 'بلیت و حجزەکانت لە یەک شوێن دەگەنە دەستت.'] },
    trust: { title: 'هاوبەشەکانمان لە گەشتدا', lead: 'لەگەڵ زیاتر لە 700 کۆمپانیای فڕۆکەوانی حجز دەکەین.' },
    ph: { image: 'وێنە', title: 'ناوی هوتێل', line: 'شار', price: 'نرخی شەوێک', plan: 'وڵات', save: 'پاشەکەوت' },
    arrows: { prev: 'پێشوو', next: 'دواتر' },
  },
}
