/**
 * Homepage v3 copy (Dec 2026 redesign: promo banners on top, services, destinations, eSIM plans,
 * how it works, trust). LIVE = wording already on rahal.net (see home.ts / esim-page.ts / offers.json);
 * everything else is NEW MICROCOPY – review (Q20).
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  heading: { lead: 'من قلب العراق', accent: 'إلى العالم' }, // LIVE (h1)
  banners: {
    label: 'عروض رحّال',
    openDeal: 'افتح العرض بسوبركي',
    code: 'الكود',
    welcomeNote: 'للمستخدمين الجدد على أول حجز طيران أو فندق دولي', // LIVE (offer bullets, joined)
    esim: { kicker: 'رحّال eSIM', title: 'إنترنت يسبقك إلى وجهتك', note: 'تشتغل بأكثر من 190 دولة، وتدفع بالدينار', cta: 'شوف الباقات بالتطبيق' }, // title, note LIVE
    pay: { kicker: 'الدفع والأقساط', title: 'ادفع بالدينار، أو قسّطها', note: 'أقساط على 3، 5، أو 10 أشهر', cta: 'ابدأ بالتطبيق' }, // title, note LIVE
    slide: 'عرض',
  },
  services: { title: 'كل اللي تحتاجه لسفرتك' }, // existing
  destinations: { title: 'اختار وجهتك', lead: 'من بغداد، أربيل، البصرة، والنجف إلى أكثر من 200 وجهة.', plan: 'خطّط لهالوجهة' }, // lead LIVE (flights facts)
  esim: {
    title: 'باقات رحّال eSIM',
    lead: 'سواء مسافر لتركيا، الإمارات، أوروبا أو أقاصي آسيا، اكو باقة تناسب مدة رحلتك.', // LIVE (eSIM page, shortened)
    popular: 'وجهات شائعة',
    sample: 'عيّنة للتصميم، الباقات والأسعار الحقيقية داخل التطبيق',
    gb: 'GB',
    days: 'يوم',
    price: 'السعر بالتطبيق',
    perks: ['دفع بالدينار العراقي', 'فعّلها لما توصل', 'بدون شريحة مادية'], // LIVE
    pick: 'اختار الباقة',
    check: 'تلفونك يدعم eSIM؟',
    count: '190+',
    countLabel: 'دولة', // LIVE
  },
  how: {
    title: 'شلون تحجز ويه رحّال',
    steps: [
      { title: 'افتح رحّال داخل سوبركي', body: 'من تطبيق سوبركي اللي تستخدمه كل يوم.' },
      { title: 'اختار رحلتك', body: 'طيران، فندق، أو باقة eSIM، بخطوات بسيطة.' },
      { title: 'ادفع بالدينار أو بالأقساط', body: 'احجز في اقل من دقيقتين.' }, // body LIVE
    ],
    cta: 'افتح رحّال بسوبركي',
  },
}

export type HomeV3Copy = typeof ar

const en: Localized<HomeV3Copy>['en'] = {
  heading: { lead: 'From the Heart of Iraq', accent: 'to the World' },
  banners: {
    label: 'Rahal deals',
    openDeal: 'Open the deal in SuperQi',
    code: 'Code',
    welcomeNote: 'New users, first international flight or hotel booking',
    esim: { kicker: 'Rahal eSIM', title: 'Internet that reaches your destination before you do', note: 'Works in 190+ countries, paid in Iraqi dinar', cta: 'See plans in the app' },
    pay: { kicker: 'Payments & installments', title: 'Pay in dinar, or split it', note: 'Installments over 3, 5 or 10 months', cta: 'Start in the app' },
    slide: 'Deal',
  },
  services: { title: 'Everything your trip needs' },
  destinations: { title: 'Pick your destination', lead: 'From Baghdad, Erbil, Basra and Najaf to 200+ destinations.', plan: 'Plan this destination' },
  esim: {
    title: 'Rahal eSIM plans',
    lead: "Whether you're off to Türkiye, the UAE, Europe or the far corners of Asia, there's a plan for the length of your trip.",
    popular: 'Popular destinations',
    sample: 'Design sample. Real plans and prices are in the app.',
    days: 'days',
    price: 'Price in the app',
    perks: ['Pay in Iraqi dinar', 'Activate it when you land', 'No physical SIM'],
    pick: 'Choose plan',
    check: 'Does your phone support eSIM?',
    countLabel: 'countries',
  },
  how: {
    title: 'How booking with Rahal works',
    steps: [
      { title: 'Open Rahal inside SuperQi', body: 'From the SuperQi app you already use every day.' },
      { title: 'Choose your trip', body: 'A flight, a hotel or an eSIM plan, in a few simple steps.' },
      { title: 'Pay in dinar or in installments', body: 'Book in under two minutes.' },
    ],
    cta: 'Open Rahal in SuperQi',
  },
}

const ku: Localized<HomeV3Copy>['ku'] = {
  heading: { lead: 'لە دڵی عێراقەوە', accent: 'بۆ جیهان' },
  banners: {
    label: 'ئۆفەرەکانی ڕەحاڵ',
    openDeal: 'ئۆفەرەکە لە SuperQi بکەرەوە',
    code: 'کۆد',
    welcomeNote: 'بۆ بەکارهێنەرانی نوێ، یەکەم حجزی فڕین یان هوتێلی نێودەوڵەتی',
    esim: { kicker: 'ڕەحاڵ eSIM', title: 'ئینتەرنێتێک کە پێش تۆ دەگاتە شوێنەکەت', note: 'لە زیاتر لە 190 وڵات کار دەکات، بە دینار پارە دەدەیت', cta: 'پاکێجەکان لە ئەپەکە ببینە' },
    pay: { kicker: 'پارەدان و قیست', title: 'بە دینار پارە بدە، یان بیکە بە قیست', note: 'قیست بۆ 3، 5 یان 10 مانگ', cta: 'لە ئەپەکە دەست پێبکە' },
    slide: 'ئۆفەر',
  },
  services: { title: 'هەموو ئەوەی گەشتەکەت پێویستیەتی' },
  destinations: { title: 'شوێنەکەت هەڵبژێرە', lead: 'لە بەغدا، هەولێر، بەسرە و نەجەف بۆ زیاتر لە 200 شوێن.', plan: 'ئەم شوێنە پلان بکە' },
  esim: {
    title: 'پاکێجەکانی eSIM ی ڕەحاڵ',
    lead: 'جا بۆ تورکیا بچیت، ئیمارات، ئەوروپا یان دوورترین شوێنی ئاسیا، پاکێجێک هەیە کە لەگەڵ ماوەی گەشتەکەت بگونجێت.',
    popular: 'شوێنە بەناوبانگەکان',
    sample: 'نموونەی دیزاینە. پاکێج و نرخی ڕاستەقینە لە ئەپەکەدان.',
    days: 'ڕۆژ',
    price: 'نرخ لە ئەپەکە',
    perks: ['پارەدان بە دیناری عێراقی', 'کاتێک گەیشتیت چالاکی بکە', 'بێ سیمکارتی ماددی'],
    pick: 'پاکێج هەڵبژێرە',
    check: 'مۆبایلەکەت eSIM پشتگیری دەکات؟',
    countLabel: 'وڵات',
  },
  how: {
    title: 'چۆن لەگەڵ ڕەحاڵ حجز دەکەیت',
    steps: [
      { title: 'ڕەحاڵ لە ناو SuperQi بکەرەوە', body: 'لە ئەپی SuperQi کە ڕۆژانە بەکاری دەهێنیت.' },
      { title: 'گەشتەکەت هەڵبژێرە', body: 'فڕین، هوتێل یان پاکێجی eSIM، بە چەند هەنگاوێکی سادە.' },
      { title: 'بە دینار یان قیست پارە بدە', body: 'لە کەمتر لە دوو خولەکدا حجز بکە.' },
    ],
    cta: 'ڕەحاڵ لە SuperQi بکەرەوە',
  },
}

export const homeV3: Localized<HomeV3Copy> = { ar, en, ku }

/**
 * eSIM plan cards. DESIGN SAMPLE ONLY: Rahal has not shared its plan list or IQD prices yet
 * (docs/QUESTIONS.md Q2). Replace with the real feed before launch; prices are never shown here.
 */
export const ESIM_SAMPLE_PLANS = [
  { gb: 1, days: 7 },
  { gb: 3, days: 15 },
  { gb: 5, days: 30 },
  { gb: 10, days: 30 },
] as const
