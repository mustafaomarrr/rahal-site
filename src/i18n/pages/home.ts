/**
 * Home page copy. Strings marked LIVE are verbatim from rahal.net in that locale (docs/inventory/*\/home.md);
 * BRIEF = Arabic wording given in the V2 brief; everything else is NEW MICROCOPY – review (Q20).
 * API-backed sections (app showcase, personas, partners, services, FAQ) read src/data/site.json directly.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'رحّال | وكالة سفر عراقية', description: 'احجز رحلاتك من أي مكان مع تطبيق رحّال، الطيران، الفنادق، eSIM والمزيد.' }, // LIVE
  hero: {
    chips: 'طيران · فنادق · eSIM', // LIVE
    title: 'من قلب العراق', // LIVE (h1, first line)
    accent: 'إلى العالم', // LIVE (h1, highlighted part)
    sub: 'رحلتنا تبدأ بخطوة، تجربة سفر استثنائية مع رحّال', // LIVE
    stripLabel: 'وجهات من دليل السفر',
  },
  chapters: ['رحّال بثواني', 'شوف التطبيق من جوّه', 'خدماتنا', 'eSIM', 'المغادرون الآن', 'من العراق إلى العالم', 'الدفع والأقساط', 'العروض', 'ليش رحّال', 'فريق الدعم', 'التطبيق'],
  seconds: {
    title: 'رحّال بثواني', // BRIEF
    superqi: { title: 'خدمة السفر الأونلاين داخل Super Qi', body: 'تطبيق واحد للطيران والفنادق والـ eSIM، من داخل SuperQi.', tile: 'رحّال' }, // title LIVE (about)
    pay: { chipIqd: 'د.ع', chipPlan: 'أقساط', plans: ['3 أشهر', '5 أشهر', '10 أشهر'] },
    support: { bubble1: 'تغيّرت رحلتي، تگدرون تساعدوني؟', bubble2: 'أكيد! غيّرنالك التذكرة ✓' },
  },
  preview: {
    eyebrow: 'شوف التطبيق من جوّه', // BRIEF
    caption: 'واجهة توضيحية', // BRIEF
    steps: ['الرئيسية', 'ابحث عن رحلتك', 'ادفع بالدينار أو بالأقساط', 'بطاقة الصعود بالتطبيق', 'رحّال eSIM'],
    pause: 'إيقاف مؤقت',
    play: 'تشغيل',
    cards: { flight: 'في الموعد', iqd: 'دفع بالدينار العراقي', plan: 'أقساط 3 · 5 · 10 أشهر', esim: 'تتبّع استهلاك الإنترنت' },
    boardingTitle: 'بطاقة الصعود',
    payTitle: 'طريقة الدفع',
    payIqd: 'الدفع المباشر بالدينار',
    payPlan: 'الدفع بالأقساط',
  },
  services: {
    title: 'كل اللي تحتاجه لسفرتك',
    facts: {
      flights: ['من بغداد، أربيل، البصرة، والنجف', 'إلى أكثر من 200 وجهة حول العالم', 'دفع بالدينار العراقي'], // LIVE (flights meta)
      hotels: ['فنادق حول العالم', 'دفع مرن بالدينار العراقي أو البطاقات الدولية', 'الأسعار الكاملة قبل الدفع'], // LIVE (hotels meta + page)
      esim: ['تعمل في أكثر من 190 دولة', 'بدون شريحة مادية', 'فعّلها لما توصل'], // LIVE (esim meta + guide)
      payments: ['ادفع من داخل SuperQi بالدينار', 'أقساط على 3، 5، أو 10 أشهر', 'بدون فوائد حسب شروط الحملة'], // LIVE (installments article)
    },
    paymentsTitle: 'الدفع والأقساط',
    paymentsDesc: 'ادفع بالطريقة اللي تريحك.',
  },
  esim: {
    eyebrow: 'رحّال eSIM',
    title: 'شنو هي شريحة رحّال eSIM؟', // LIVE (guide title, first part)
    body: 'إنترنت يسبقك إلى وجهتك', // LIVE
    count: '190+',
    countLabel: 'دولة', // LIVE (190+ دولة)
    check: 'افحص تلفونك',
    more: 'كل شي عن eSIM',
  },
  board: {
    title: 'المغادرون', // LIVE
    live: 'مباشر', // LIVE
    airport: 'مطار بغداد الدولي', // LIVE
    departures: 'المغادرون', // LIVE
    arrivals: 'القادمون', // LIVE
    colFlight: 'الخطوط · رقم الرحلة', // LIVE
    colDest: 'الوجهة', // LIVE
    colFrom: 'من',
    colTime: 'المتوقع', // LIVE
    colStatus: 'الحالة', // LIVE
    loading: '... جارٍ تحميل الرحلات', // LIVE
    status: { Expected: 'في الموعد', revised: 'موعد جديد', Unknown: 'بانتظار التحديث' },
    plan: 'خطّط لهالوجهة', // BRIEF
    snapshot: 'بيانات محفوظة، مو مباشرة',
    empty: 'ماكو رحلات بهالوقت.',
    error: 'ما گدرنا نحمّل الرحلات هسه.',
    updated: 'آخر تحديث',
  },
  map: {
    title: 'من العراق إلى العالم', // BRIEF / LIVE phrase
    lead: 'سافر مثل أهلها: أدلة لـ 34 بلد، مكتوبة للمسافر العراقي.',
    guides: 'سافر مثل أهلها', // LIVE
    all: 'كل الأدلة',
    from: 'من بغداد',
  },
  pay: {
    title: 'ادفع بالدينار، أو قسّطها',
    lead: 'من داخل SuperQi، بالمحفظة أو البطاقة، أو بالأقساط بدون فوائد لموظفي ومتقاعدي مصرف الرافدين.', // LIVE terms (article + FAQ)
    more: 'شلون تشتغل الأقساط',
  },
  offers: { title: 'اهم العروض', all: 'كل العروض' }, // LIVE
  trust: {
    title: 'ليش تثق برحّال',
    stats: [
      { value: 190, suffix: '+', label: 'دولة تشتغل بيها رحّال eSIM' },
      { value: 200, suffix: '+', label: 'وجهة طيران من العراق' },
    ],
    partners: 'شبكة واسعة من الشركاء', // LIVE
    instagram: 'شايفين رحّال على أنستغرام؟', // LIVE
    follow: 'تابعنا',
  },
  help: {
    title: 'لديك سؤال؟', // LIVE
    lead: 'اختر التصنيف واعثر على اجابتك بسرعة.', // LIVE
    placeholder: 'ابحث بالأسئلة، مثلاً: الأقساط',
    whatsapp: { ahmed: 'هلا احمد، أريد أعرف أحدث العروض', nada: 'هلا ندى، عندي سؤال عن سفرتي' },
  },
  band: {
    title: 'حمّل رحّال من تطبيق SuperQi', // LIVE (app block, brief appendix)
    body: 'احجز في اقل من دقيقتين، وادفع بالدينار أو بالأقساط.', // LIVE (app showcase)
  },
}

export type HomeCopy = typeof ar

const en: Localized<HomeCopy>['en'] = {
  meta: { title: 'Rahal | Iraqi travel agency', description: 'Book your trips from anywhere with the Rahal app: flights, hotels, eSIM and more.' },
  hero: { chips: 'Flights · Hotels · eSIM', title: 'From the Heart of Iraq', accent: 'to the World', sub: 'Our journey begins with a step. An exceptional travel experience with Rahal.', stripLabel: 'Destinations from the travel guide' },
  chapters: ['Rahal in seconds', 'See the app from inside', 'Our services', 'eSIM', 'Departing now', 'From Iraq to the world', 'Payments & installments', 'Offers', 'Why Rahal', 'Support team', 'The app'],
  seconds: {
    title: 'Rahal in seconds',
    superqi: { title: 'The online travel service inside Super Qi', body: 'One app for flights, hotels and eSIM, right inside SuperQi.', tile: 'Rahal' },
    pay: { chipIqd: 'IQD', chipPlan: 'Installments', plans: ['3 months', '5 months', '10 months'] },
    support: { bubble1: 'My trip changed. Can you help?', bubble2: 'Of course! Your ticket is changed ✓' },
  },
  preview: {
    eyebrow: 'See the app from inside', caption: 'Illustrative interface',
    steps: ['Home', 'Search your trip', 'Pay in IQD or installments', 'Boarding pass in the app', 'Rahal eSIM'],
    pause: 'Pause', play: 'Play',
    cards: { flight: 'On time', iqd: 'Pay in Iraqi dinar', plan: 'Installments 3 · 5 · 10 months', esim: 'Track your data use' },
    boardingTitle: 'Boarding pass', payTitle: 'Payment method', payIqd: 'Pay now in IQD', payPlan: 'Pay in installments',
  },
  services: {
    title: 'Everything your trip needs',
    facts: {
      flights: ['From Baghdad, Erbil, Basra and Najaf', 'To 200+ destinations', 'Pay in Iraqi dinar'],
      hotels: ['Hotels worldwide', 'Pay in IQD or with international cards', 'Full prices before you pay'],
      esim: ['Works in 190+ countries', 'No physical SIM', 'Activate it when you land'],
      payments: ['Pay inside SuperQi in IQD', 'Installments over 3, 5 or 10 months', 'Interest-free under the campaign terms'],
    },
    paymentsTitle: 'Payments & installments', paymentsDesc: 'Pay the way that suits you.',
  },
  esim: { eyebrow: 'Rahal eSIM', title: 'What is a Rahal eSIM?', body: 'Internet that reaches your destination before you do', count: '190+', countLabel: 'countries', check: 'Check your phone', more: 'Everything about eSIM' },
  board: {
    title: 'Departures', live: 'LIVE', airport: 'Baghdad International Airport', departures: 'Departures', arrivals: 'Arrivals',
    colFlight: 'Airline · Flight', colDest: 'Destination', colFrom: 'From', colTime: 'Time', colStatus: 'Status', loading: 'Loading flights...',
    status: { Expected: 'On time', revised: 'New time', Unknown: 'Awaiting update' },
    plan: 'Plan this destination', snapshot: 'Saved data, not live', empty: 'No flights right now.', error: "We couldn't load flights right now.", updated: 'Last updated',
  },
  map: { title: 'From Iraq to the world', lead: 'Travel like a local: guides to 34 countries, written for Iraqi travellers.', guides: 'Travel like a local', all: 'All guides', from: 'From Baghdad' },
  pay: { title: 'Pay in dinar, or split it', lead: 'Inside SuperQi, with the wallet or a card, or in interest-free installments for Rafidain Bank salaried employees and retirees.', more: 'How installments work' },
  offers: { title: 'Top Offers', all: 'All offers' },
  trust: {
    title: 'Why trust Rahal',
    stats: [{ value: 190, suffix: '+', label: 'countries where Rahal eSIM works' }, { value: 200, suffix: '+', label: 'flight destinations from Iraq' }],
    partners: 'Our Partners', instagram: "We're on Instagram", follow: 'Follow us',
  },
  help: { title: 'Have a Question?', lead: 'Choose a category and find your answer quickly.', placeholder: 'Search the questions, e.g. installments', whatsapp: { ahmed: 'Hi Ahmed, I want to know the latest deals', nada: 'Hi Nada, I have a question about my trip' } },
  band: { title: 'Get Rahal inside the SuperQi app', body: 'Book in under two minutes, pay in IQD or in installments.' },
}

const ku: Localized<HomeCopy>['ku'] = {
  meta: { title: 'ڕەحاڵ | ئاژانسی گەشتی عێراقی', description: 'بە ئەپی ڕەحاڵ گەشتەکانت لە هەر شوێنێکەوە حجز بکە: فڕۆکە، هوتێل، eSIM و زیاتر.' },
  hero: { chips: 'فڕۆکەوانی · هوتێل · eSIM', title: 'لە دڵی عێراقەوە', accent: 'بۆ جیهان', sub: 'گەشتەکەمان بە هەنگاوێک دەست پێدەکات، ئەزموونێکی گەشتی نایاب مەگەڵ ڕەحاڵ', stripLabel: 'شوێنەکان لە ڕێبەری گەشت' },
  chapters: ['ڕەحاڵ لە چەند چرکەیەکدا', 'ئەپەکە لە ناوەوە ببینە', 'خزمەتگوزارییەکانمان', 'eSIM', 'ئێستا دەڕۆن', 'لە عێراقەوە بۆ جیهان', 'پارەدان و قیست', 'ئۆفەرەکان', 'بۆچی ڕەحاڵ', 'تیمی پشتگیری', 'ئەپەکە'],
  seconds: {
    title: 'ڕەحاڵ لە چەند چرکەیەکدا',
    superqi: { title: 'خزمەتگوزاری گەشتی ئۆنلاین لە ناو Super Qi', body: 'یەک ئەپ بۆ فڕین و هوتێل و eSIM، ڕاستەوخۆ لە ناو SuperQi.', tile: 'ڕەحاڵ' },
    pay: { chipIqd: 'دینار', chipPlan: 'قیست', plans: ['3 مانگ', '5 مانگ', '10 مانگ'] },
    support: { bubble1: 'گەشتەکەم گۆڕا، دەتوانن یارمەتیم بدەن؟', bubble2: 'بێگومان! بلیتەکەت گۆڕدرا ✓' },
  },
  preview: {
    eyebrow: 'ئەپەکە لە ناوەوە ببینە', caption: 'ڕووکاری ڕوونکەرەوە',
    steps: ['سەرەکی', 'بەدوای گەشتەکەتدا بگەڕێ', 'بە دینار یان قیست پارە بدە', 'کارتی سواربوون لە ئەپەکە', 'ڕەحاڵ eSIM'],
    pause: 'وەستاندن', play: 'لێدان',
    cards: { flight: 'لە کاتی خۆیدا', iqd: 'پارەدان بە دیناری عێراقی', plan: 'قیست 3 · 5 · 10 مانگ', esim: 'بەکارهێنانی ئینتەرنێت بەدوادا بچۆ' },
    boardingTitle: 'کارتی سواربوون', payTitle: 'شێوازی پارەدان', payIqd: 'پارەدانی ڕاستەوخۆ بە دینار', payPlan: 'پارەدان بە قیست',
  },
  services: {
    title: 'هەموو ئەوەی گەشتەکەت پێویستیەتی',
    facts: {
      flights: ['لە بەغدا، هەولێر، بەسرە و نەجەف', 'بۆ زیاتر لە 200 شوێن', 'پارەدان بە دیناری عێراقی'],
      hotels: ['هوتێل لە هەموو جیهان', 'پارەدان بە دینار یان کارتی نێودەوڵەتی', 'نرخی تەواو پێش پارەدان'],
      esim: ['لە زیاتر لە 190 وڵات کار دەکات', 'بێ سیمکارتی ماددی', 'کاتێک گەیشتیت چالاکی بکە'],
      payments: ['لە ناو SuperQi بە دینار پارە بدە', 'قیست بۆ 3، 5 یان 10 مانگ', 'بێ سوود بەپێی مەرجەکانی کەمپەینەکە'],
    },
    paymentsTitle: 'پارەدان و قیست', paymentsDesc: 'بەو شێوەیەی پێت باشە پارە بدە.',
  },
  esim: { eyebrow: 'ڕەحاڵ eSIM', title: 'eSIM ی ڕەحاڵ چییە؟', body: 'ئینتەرنێت لە زیاتر لە 190 وڵات', count: '190+', countLabel: 'وڵات', check: 'مۆبایلەکەت بپشکنە', more: 'هەموو شتێک دەربارەی eSIM' },
  board: {
    title: 'ڕۆیشتنەکان', live: 'ڕاستەوخۆ', airport: 'فڕۆکەخانەی بەغدای نێودەوڵەتی', departures: 'ڕۆیشتنەکان', arrivals: 'گەیشتنەکان',
    colFlight: 'هێڵ · ژمارەی گەشت', colDest: 'ئامانج', colFrom: 'لە', colTime: 'کات', colStatus: 'دۆخ', loading: '... گەشتەکان باردەکرێن',
    status: { Expected: 'لە کاتی خۆیدا', revised: 'کاتی نوێ', Unknown: 'چاوەڕێی نوێکردنەوە' },
    plan: 'ئەم شوێنە پلان بکە', snapshot: 'داتای پاشەکەوتکراو، ڕاستەوخۆ نییە', empty: 'ئێستا هیچ گەشتێک نییە.', error: 'نەمانتوانی گەشتەکان بار بکەین.', updated: 'دوایین نوێکردنەوە',
  },
  map: { title: 'لە عێراقەوە بۆ جیهان', lead: 'وەک خەڵکی ناوچەکە گەشت بکە: ڕێبەر بۆ 34 وڵات، بۆ گەشتیاری عێراقی نووسراوە.', guides: 'وەک خەڵکی ناوچەکە گەشت بکە', all: 'هەموو ڕێبەرەکان', from: 'لە بەغداوە' },
  pay: { title: 'بە دینار پارە بدە، یان بیکە بە قیست', lead: 'لە ناو SuperQi، بە جزدان یان کارت، یان بە قیستی بێ سوود بۆ فەرمانبەران و خانەنشینانی مووچە لە بانکی ڕافیدەین.', more: 'قیست چۆن کار دەکات' },
  offers: { title: 'گرنگترین ئۆفەرەکان', all: 'هەموو ئۆفەرەکان' },
  trust: {
    title: 'بۆچی متمانە بە ڕەحاڵ بکەیت',
    stats: [{ value: 190, suffix: '+', label: 'وڵات کە eSIM ی ڕەحاڵی تێدا کار دەکات' }, { value: 200, suffix: '+', label: 'شوێنی فڕین لە عێراقەوە' }],
    partners: 'تۆڕێکی فراوان لە هاوبەشەکان', instagram: 'ئێمە لەسەر ئینستاگرام', follow: 'فۆڵۆمان بکە',
  },
  help: { title: 'پرسیارت هەیە؟', lead: 'پۆلێنەکە هەڵبژێرە و بە خێرایی وەڵامەکەت بدۆزەوە.', placeholder: 'لە پرسیارەکاندا بگەڕێ، بۆ نموونە: قیست', whatsapp: { ahmed: 'سڵاو احمد، دەمەوێت نوێترین ئۆفەرەکان بزانم', nada: 'سڵاو ندى، پرسیارێکم هەیە دەربارەی گەشتەکەم' } },
  band: { title: 'ڕەحاڵ لە ناو ئەپی SuperQi دابەزێنە', body: 'لە کەمتر لە دوو خولەکدا حجز بکە، بە دینار یان قیست پارە بدە.' },
}

export const home: Localized<HomeCopy> = { ar, en, ku }
