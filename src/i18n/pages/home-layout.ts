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
    // Screen readers: what the row and each banner are called, and "banner 2 of 3". NEW MICROCOPY – review.
    carousel: 'شريط عروض',
    slideRole: 'بانر',
    slideOf: 'بانر {n} من {total}',
  },
  strip: {
    title: 'قسّط حجزك على أشهر',
    line: 'ادفع جزء اليوم والباقي على دفعات شهرية، وشوف المبلغ قبل لا تحجز.',
    cta: 'شلون يشتغل',
  },
  destinations: {
    title: 'وجهات يحبها المسافر العراقي',
    lead: 'اختار وجهتك وكمّل حجزك هنا.',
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
    title: 'ادفع المبلغ كامل أو قسّطه',
    lead: 'اختار عدد الأشهر وشوف الدفعة الشهرية قبل لا تحجز.',
    months: 'أشهر',
    monthly: 'الدفعة الشهرية',
    payment: 'دفعة',
    cta: 'اعرف أكثر',
  },
  how: {
    title: 'شلون تحجز ويه رحّال',
    steps: ['اختار رحلتك', 'احجز وادفع', 'سافر براحة'],
    lines: ['دوّر على طيران أو فندق أو باقة eSIM.', 'ادفع المبلغ كامل أو بالأقساط بخطوات بسيطة.', 'تذاكرك وحجوزاتك توصلك وتلكاها بمكان واحد.'],
  },
  trust: { title: 'شركاؤنا بالسفر', lead: 'نحجزلك على أكثر من 700 شركة طيران.' }, // 700: LIVE (flights service page)
  ph: { image: 'صورة', title: 'اسم الفندق', line: 'المدينة', price: 'السعر لليلة', plan: 'الدولة', save: 'احفظ' },
  arrows: { prev: 'السابق', next: 'التالي' },
  // ── Sections carried over from the live rahal.net homepage (Dec 17). Facts only from the live site. ──
  app: {
    title: 'رحلتك بجيبك دائما', // LIVE
    lead: 'احجز بأقل من دقيقتين من رحّال داخل تطبيق SuperQi.', // LIVE fact (under two minutes)
    features: ['ادفع بالدينار العراقي', 'تذكرتك بدون طباعة', 'الدعم من داخل رحّال'],
    download: 'حمّل SuperQi من',
    qr: 'رمز QR',
    qrLine: 'امسح الرمز من تلفونك',
    more: 'شلون تفتح رحّال بـ SuperQi', // NEW MICROCOPY – review
  },
  why: {
    title: 'لماذا رحّال؟', // LIVE
    points: ['عراقيين بخدمة العراقيين', 'دعم يرافقك طول رحلتك', 'فريق خبراء بخبرة تمتد لعقود', 'تقنية حديثة'], // LIVE facts
  },
  numbers: {
    title: 'رحلتنا في أرقام', // LIVE
    labels: ['فندق', 'شركة طيران', 'دولة لشرائح eSIM'], // LIVE facts: 500,000+ / 700+ / 190+
  },
  blog: { title: 'أحدث المقالات', all: 'كل المقالات' },
  team: {
    title: 'تكلّم ويا فريقنا',
    lead: 'فريق الدعم يجاوبك على واتساب.',
    members: [
      { name: 'عمر', line: 'للعروض وأفضل مسارات الطيران', cta: 'اسأل عمر عن العروض' }, // LIVE
      { name: 'ليلى', line: 'لمتطلبات التأشيرة والاحتياجات الخاصة', cta: 'تحدث مع ليلى' }, // LIVE
    ],
    avatar: 'صورة',
  },
  partner: {
    title: 'تريد العمل معنا؟', // LIVE
    line: 'سواء كنت وكيل سفر او مزود خدمات، نفتح الباب لشراكة مثمرة تربطك بالاف المسافرين العراقيين شهريا.', // LIVE
    cta: 'كن شريكا', // LIVE
  },
  faq: { title: 'لديك سؤال؟', all: 'كل الأسئلة' }, // title LIVE
  newsletter: {
    title: 'النشرة الإخبارية', // LIVE
    line: 'عروض حصرية وآخر أخبار السفر توصلك على بريدك.',
    label: 'بريدك الإلكتروني',
    placeholder: 'name@example.com',
    cta: 'اشترك',
    thanks: 'شكراً لاشتراكك!',
  },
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
    banners: { label: 'Rahal deals', slot: 'Banner', prev: 'Previous banner', next: 'Next banner', goTo: 'Go to banner', pause: 'Pause auto-play', play: 'Play auto-play', carousel: 'carousel', slideRole: 'banner', slideOf: 'Banner {n} of {total}' },
    strip: { title: 'Split your booking into months', line: 'Pay part today and the rest monthly, and see the amount before you book.', cta: 'How it works' },
    destinations: { title: 'Places Iraqi travellers love', lead: 'Pick a destination and finish your booking here.' },
    hotels: { title: 'Selected hotels', lead: 'Comfortable stays with clear prices.' },
    esim: { badge: 'Rahal eSIM', title: 'Internet that gets there first', lead: 'eSIM plans for 190+ countries. Buy here, activate when you land.', cta: 'See plans', popular: 'Most popular', from: 'From' },
    pay: { title: 'Pay in full or split it', lead: 'Pick the number of months and see the monthly amount before you book.', months: 'months', monthly: 'Monthly payment', payment: 'Payment', cta: 'Learn more' },
    how: { title: 'How booking with Rahal works', steps: ['Pick your trip', 'Book and pay', 'Travel easy'], lines: ['Search flights, hotels or an eSIM plan.', 'Pay in full or in instalments in a few steps.', 'Your tickets and bookings arrive in one place.'] },
    trust: { title: 'Our travel partners', lead: 'We book with 700+ airlines.' },
    ph: { image: 'Image', title: 'Hotel name', line: 'City', price: 'Price per night', plan: 'Country', save: 'Save' },
    arrows: { prev: 'Previous', next: 'Next' },
    app: {
      title: 'Your journey always in your pocket',
      lead: 'Book in under two minutes with Rahal inside the SuperQi app.',
      features: ['Pay in Iraqi dinar', 'Paperless boarding pass', 'Support inside Rahal'],
      download: 'Get SuperQi on',
      qr: 'QR code',
      qrLine: 'Scan it with your phone',
      more: 'How to open Rahal in SuperQi',
    },
    why: { title: 'Why Rahal?', points: ['Iraqis serving Iraqis', 'Support all the way through your trip', 'An expert team with decades of experience', 'Modern technology'] },
    numbers: { title: 'Our journey in numbers', labels: ['hotels', 'airlines', 'countries for eSIM'] },
    blog: { title: 'Latest from the blog', all: 'All articles' },
    team: {
      title: 'Talk to our team',
      lead: 'Our support team answers on WhatsApp.',
      members: [
        { name: 'Omar', line: 'Finds the best deals and flight routes', cta: 'Ask Omar about offers' },
        { name: 'Layla', line: 'Helps with visa requirements and special needs', cta: 'Talk to Layla' },
      ],
      avatar: 'Photo',
    },
    partner: {
      title: 'Ready to grow with us?',
      line: 'Whether you are a travel agent or a service provider, we open the door to a fruitful partnership connecting you with thousands of Iraqi travellers monthly.',
      cta: 'Become a partner',
    },
    faq: { title: 'Have a question?', all: 'All questions' },
    newsletter: { title: 'Newsletter', line: 'Exclusive offers and travel updates, straight to your inbox.', label: 'Your email', placeholder: 'name@example.com', cta: 'Subscribe', thanks: 'Thanks for subscribing!' },
  },
  ku: {
    heading: { lead: 'لە دڵی عێراقەوە', accent: 'بۆ جیهان' },
    search: {
      label: 'بەدوای گەشتەکەتدا بگەڕێ',
      tabs: { esim: 'eSIM', flights: 'فڕین', hotels: 'هوتێل' },
      placeholders: { esim: 'بۆ کوێ دەچیت؟ ناوی وڵات بنووسە', flights: 'لە کوێوە بۆ کوێ؟ شار یان فڕۆکەخانە بنووسە', hotels: 'شار یان ناوی هوتێل بنووسە' },
      button: 'گەڕان',
    },
    banners: { label: 'ئۆفەرەکانی ڕەحاڵ', slot: 'بانەر', prev: 'بانەری پێشوو', next: 'بانەری دواتر', goTo: 'بڕۆ بۆ بانەر', pause: 'وەستاندنی گۆڕینی خۆکار', play: 'دەستپێکردنی گۆڕینی خۆکار', carousel: 'ڕیزی ئۆفەر', slideRole: 'بانەر', slideOf: 'بانەری {n} لە {total}' },
    strip: { title: 'حجزەکەت بە مانگ دابەش بکە', line: 'بەشێک ئەمڕۆ بدە و ئەوی تر مانگانە، و پێش حجزکردن بڕەکە ببینە.', cta: 'چۆن کار دەکات' },
    destinations: { title: 'شوێنانێک گەشتیاری عێراقی خۆشی دەوێن', lead: 'مەبەستەکەت هەڵبژێرە و حجزەکەت لێرە تەواو بکە.' },
    hotels: { title: 'هوتێلە هەڵبژێردراوەکان', lead: 'مانەوەی ئاسوودە بە نرخی ڕوون.' },
    esim: { badge: 'eSIM ـی ڕەحاڵ', title: 'ئینتەرنێت پێش تۆ دەگات', lead: 'پاکێجی eSIM بۆ زیاتر لە 190 وڵات. لێرە بیکڕە و کاتێک گەیشتیت چالاکی بکە.', cta: 'پاکێجەکان ببینە', popular: 'زۆرترین داواکراو', from: 'لە' },
    pay: { title: 'بە تەواوی یان بە قیست بدە', lead: 'ژمارەی مانگەکان هەڵبژێرە و پارەی مانگانە ببینە پێش حجزکردن.', months: 'مانگ', monthly: 'پارەی مانگانە', payment: 'قیست', cta: 'زیاتر بزانە' },
    how: { title: 'چۆن لەگەڵ ڕەحاڵ حجز دەکەیت', steps: ['گەشتەکەت هەڵبژێرە', 'حجز بکە و پارە بدە', 'بە ئاسوودەیی گەشت بکە'], lines: ['بەدوای فڕین، هوتێل یان پاکێجی eSIM بگەڕێ.', 'بە تەواوی یان بە قیست بە چەند هەنگاوێکی سادە پارە بدە.', 'بلیت و حجزەکانت لە یەک شوێن دەگەنە دەستت.'] },
    trust: { title: 'هاوبەشەکانمان لە گەشتدا', lead: 'لەگەڵ زیاتر لە 700 کۆمپانیای فڕۆکەوانی حجز دەکەین.' },
    ph: { image: 'وێنە', title: 'ناوی هوتێل', line: 'شار', price: 'نرخی شەوێک', plan: 'وڵات', save: 'پاشەکەوت' },
    arrows: { prev: 'پێشوو', next: 'دواتر' },
    app: {
      title: 'گەشتەکەت هەمیشە لە گیرفانتدایە',
      lead: 'لە کەمتر لە دوو خولەکدا لە ڕێگەی ڕەحاڵ لە ناو ئەپی SuperQi حجز بکە.',
      features: ['بە دیناری عێراقی پارە بدە', 'پاسی سواربوون بەبێ کاغەز', 'پشتگیری لە ناو ڕەحاڵدا'],
      download: 'SuperQi دابەزێنە لە',
      qr: 'کۆدی QR',
      qrLine: 'بە مۆبایلەکەت سکانی بکە',
      more: 'چۆن ڕەحاڵ لە SuperQi بکەیتەوە',
    },
    why: { title: 'بۆچی ڕەحاڵ؟', points: ['عێراقی لە خزمەتی عێراقییەکاندا', 'پشتگیری بە درێژایی گەشتەکەت', 'تیمێکی پسپۆڕ بە ئەزموونی چەندین دەیە', 'تەکنەلۆجیای نوێ'] },
    numbers: { title: 'گەشتەکەمان بە ژمارە', labels: ['هوتێل', 'کۆمپانیای فڕۆکەوانی', 'وڵات بۆ eSIM'] },
    blog: { title: 'نوێترین بابەتەکان', all: 'هەموو بابەتەکان' },
    team: {
      title: 'لەگەڵ تیمەکەمان قسە بکە',
      lead: 'تیمی پشتگیریمان لە واتساپ وەڵامت دەداتەوە.',
      members: [
        { name: 'عومەر', line: 'باشترین ئۆفەر و ڕێڕەوی فڕین دەدۆزێتەوە', cta: 'پرسیار لە عومەر بکە دەربارەی ئۆفەرەکان' },
        { name: 'لەیلا', line: 'یارمەتی دەدات لە مەرجەکانی ڤیزا و پێداویستییە تایبەتەکان', cta: 'قسە لەگەڵ لەیلا بکە' },
      ],
      avatar: 'وێنە',
    },
    partner: {
      title: 'دەتەوێت لەگەڵمان کار بکەیت؟',
      line: 'جا بریکاری گەشت بیت یان دابینکەری خزمەتگوزاری، دەرگا دەکەینەوە بۆ هاوبەشییەکی بەرهەمدار کە بە هەزاران گەشتیاری عێراقی مانگانە دەتبەستێتەوە.',
      cta: 'ببە بە هاوبەش',
    },
    faq: { title: 'پرسیارت هەیە؟', all: 'هەموو پرسیارەکان' },
    newsletter: { title: 'هەواڵنامە', line: 'ئۆفەری تایبەت و نوێترین هەواڵی گەشت دەگاتە ئیمەیڵەکەت.', label: 'ئیمەیڵەکەت', placeholder: 'name@example.com', cta: 'بەشداربە', thanks: 'سوپاس بۆ بەشداریکردنت!' },
  },
}
