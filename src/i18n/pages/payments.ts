/**
 * /services/payments copy (v4 layout, Dec 17 2026; design phase). Sources:
 * - LIVE-HOME = rahal.net home «دفع آمن بالدينار العراقي» card
 * - LIVE-FAQ  = live /api/faqs payments answers
 * - LIVE-ART  = rahal.net/blog/installments-with-zero-fees (updated 2026-11-11): the only source for
 *   instalment terms (0%, 3/5/10 months, Rafidain salary + Qi Card, 5-day free cancellation).
 *   Campaign end date unknown → shown as «حسب شروط الحملة» (Q31).
 * - ku: clean drafts with the same facts as the live article (NEW MICROCOPY – review, Q31).
 * Everything else = NEW MICROCOPY – review. The month picker labels come from home-layout.ts (shared with the homepage).
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'الدفع والأقساط | رحّال', description: 'ادفع بكي كارد أو محفظة SuperQi، أو قسّط حجز الطيران والفنادق بدون فوائد على 3 أو 5 أو 10 أشهر لموظفي ومتقاعدي مصرف الرافدين.' },
  hero: {
    title: 'دفع آمن بالدينار العراقي', // LIVE-HOME
    lead: 'ادفع بصورة مباشرة بكل سهولة، أو اختار ميزة الدفع بالأقساط!', // LIVE-HOME (shortened)
    cta: 'شوف الأقساط',
    who: 'منو المشمولين؟',
  },
  ways: {
    title: 'ما هي طرق الدفع المتاحة؟', // LIVE-FAQ
    items: [
      { title: 'كي كارد', body: 'دفع مباشر عن طريق بطاقة كي كارد (Qi Card).' }, // LIVE-FAQ (shortened)
      { title: 'محفظة SuperQi', body: 'دفع مباشر من المحفظة في SuperQi، بالدينار العراقي.' }, // LIVE-FAQ + LIVE-HOME
      { title: 'بالأقساط', body: 'للموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين.' }, // LIVE-FAQ
    ],
    safe: 'نستخدم بروتوكولات تشفير عالية المستوى وبوابات دفع معتمدة.', // LIVE-FAQ
  },
  schedule: {
    title: 'احجز طيران وفنادق بالتقسيط وبدون فوائد', // LIVE-ART
    lead: 'تحجز لسفرتك وتقسّط المبلغ الكلي بدون أي رسوم أو فوائد (0%)، يعني تسافر هسه وتدفع على راحتك بأقساط خفيفة.', // LIVE-ART
    fee: '0% رسوم تقسيط', // LIVE-ART
    note: 'حسب شروط الحملة وفترتها.',
    benefits: [
      'تقسيط بسعر الكاش، بدون فوائد أو رسوم تقسيط إضافية.', // LIVE-ART
      'اختار المدة اللي تناسبك: 3 أشهر، 5 أشهر، أو حتى 10 أشهر.', // LIVE-ART
      'بدون حد أدنى للحجز؛ أي حجز عبر رحّال مشمول بالعرض.', // LIVE-ART
      'تكدر تقسّط أكثر من حجز خلال فترة الحملة، طالما راتبك يسمح.', // LIVE-ART (shortened)
    ],
  },
  who: {
    title: 'منو المشمولين وشلون تستفاد؟', // LIVE-ART (shortened)
    steps: [
      { title: 'توطين الراتب', body: 'موظف أو متقاعد موطّن راتبه على مصرف الرافدين.' }, // LIVE-ART
      { title: 'تفعيل الخدمة', body: 'عندك بطاقة كي كارد (Qi Card) مسجلة ومفعلة بيها خدمة الدفع بالتقسيط.' }, // LIVE-ART
      { title: 'طريقة الحجز', body: 'احجز طيران أو فندق، واختار «الأقساط» كطريقة دفع.' }, // LIVE-ART (shortened)
    ],
    family: {
      title: 'موظف واحد بالبيت يكفي لسفر العائلة كلها!', // LIVE-ART
      body: 'حتى إذا أنت مو موظف أو متقاعد، تكدر تستفاد من حساب أحد أفراد عائلتك المفعلة عنده خدمة الأقساط، وتضيف أكثر من مسافر بالحجز.', // LIVE-ART
    },
  },
  terms: {
    title: 'سياسة إلغاء طلبات التقسيط', // LIVE-ART
    cancel: [
      'إلغاء مجاني خلال خمسة (5) أيام من تاريخ إتمام الحجز، بدون رسوم إلغاء خاصة بالتقسيط.', // LIVE-ART
      'أي إلغاء بعد الخمسة أيام يخضع لرسوم إلغاء التقسيط المعمول بيها، ويتحملها العميل بالكامل.', // LIVE-ART
    ],
    feesTitle: 'تنويهات بخصوص الرسوم وغرامات الموردين', // LIVE-ART
    fees: [
      'نسبة الرسوم الصفرية (0%) تشمل بس رسوم التقسيط الخاصة بخدمة الأقساط.', // LIVE-ART
      'الضرائب الحكومية، رسوم الخدمة، وأي غرامات تفرضها شركات الطيران أو الفنادق تبقى على عاتق العميل.', // LIVE-ART
      'شركات الطيران والفنادق ممكن تطبق غرامات إلغاء خاصة بيها حتى خلال الخمسة أيام الأولى، حسب سياسة كل مورد.', // LIVE-ART
      'رسوم الموردين ورسوم الخدمة وأي رسوم لطرف ثالث غير قابلة للاسترداد بغض النظر عن تاريخ الإلغاء.', // LIVE-ART
      'رحّال يحتفظ بالحق بتعديل أو تعليق أو إنهاء الحملة بأي وقت حسب الأنظمة، وإتمام الحجز يعتبر قبول لهذي الشروط.', // LIVE-ART
    ],
  },
  faq: { title: 'أسئلة عن الدفع', help: 'كل الأسئلة' },
}

export type PaymentsCopy = typeof ar

const en: Localized<PaymentsCopy>['en'] = {
  meta: { title: 'Payments & instalments | Rahal', description: 'Pay with a Qi Card or your SuperQi wallet, or split flight and hotel bookings interest-free over 3, 5 or 10 months for Rafidain Bank employees and retirees.' },
  hero: { title: 'Secure payment in Iraqi dinars', lead: 'Pay directly with ease, or choose to pay in instalments!', cta: 'See instalments', who: 'Who qualifies?' },
  ways: {
    title: 'What payment methods are available?',
    items: [
      { title: 'Qi Card', body: 'Pay directly with your Qi Card.' },
      { title: 'SuperQi wallet', body: 'Pay directly from your SuperQi wallet, in Iraqi dinars.' },
      { title: 'In instalments', body: 'For employees and retirees whose salaries are paid through Rafidain Bank.' },
    ],
    safe: 'We use high-level encryption protocols and certified payment gateways.',
  },
  schedule: {
    title: 'Book flights and hotels in interest-free instalments',
    lead: 'Book your trip and split the total with no fees or interest (0%): travel now and pay comfortably in light instalments.',
    fee: '0% instalment fees',
    note: 'Subject to the campaign terms and period.',
    benefits: [
      'Instalments at the cash price, with no interest or extra instalment fees.',
      'Choose the period that suits you: 3 months, 5 months or even 10 months.',
      'No minimum booking; any booking through Rahal is included.',
      'Split several bookings during the campaign, as long as your salary allows.',
    ],
  },
  who: {
    title: 'Who qualifies and how to use it',
    steps: [
      { title: 'Salary at Rafidain', body: 'An employee or retiree whose salary is paid through Rafidain Bank.' },
      { title: 'Activate the service', body: 'A registered Qi Card with the instalment payment service activated.' },
      { title: 'How to book', body: 'Book a flight or hotel, and choose “Instalments” as the payment method.' },
    ],
    family: { title: 'One employee at home is enough for the whole family!', body: 'Even if you’re not an employee or retiree, you can use the account of a family member who has the instalment service, and add several travellers to the booking.' },
  },
  terms: {
    title: 'Instalment cancellation policy',
    cancel: ['Free cancellation within five (5) days of completing the booking, with no instalment cancellation fees.', 'Any cancellation after five days is subject to the applicable instalment cancellation fees, paid in full by the customer.'],
    feesTitle: 'Notes on fees and supplier penalties',
    fees: [
      'The 0% rate covers only the instalment fees of the instalment service.',
      'Government taxes, service fees and any penalties set by airlines or hotels remain the customer’s responsibility.',
      'Airlines and hotels may apply their own cancellation penalties even within the first five days, according to each supplier’s policy.',
      'Supplier fees, service fees and any third-party fees are non-refundable regardless of the cancellation date.',
      'Rahal reserves the right to modify, suspend or end the campaign at any time, and completing a booking means accepting these terms.',
    ],
  },
  faq: { title: 'Payment questions', help: 'All questions' },
}

const ku: Localized<PaymentsCopy>['ku'] = {
  meta: { title: 'پارەدان و قیست | ڕەحاڵ', description: 'بە Qi Card یان جزدانی SuperQi پارە بدە، یان حجزی فڕۆکە و هوتێل بەبێ سوود لە 3، 5 یان 10 مانگدا قیست بکە بۆ کارمەند و خانەنشینانی بانکی ڕافیدەین.' },
  hero: { title: 'پارەدانی پارێزراو بە دیناری عێراقی', lead: 'ڕاستەوخۆ بە ئاسانی پارە بدە، یان پارەدان بە قیست هەڵبژێرە!', cta: 'قیستەکان ببینە', who: 'کێ دەیگرێتەوە؟' },
  ways: {
    title: 'ڕێگاکانی پارەدان چین؟',
    items: [
      { title: 'Qi Card', body: 'پارەدانی ڕاستەوخۆ بە Qi Card.' },
      { title: 'جزدانی SuperQi', body: 'پارەدانی ڕاستەوخۆ لە جزدانی SuperQi، بە دیناری عێراقی.' },
      { title: 'بە قیست', body: 'بۆ کارمەند و خانەنشینانەی مووچەکەیان لە بانکی ڕافیدەینە.' },
    ],
    safe: 'پرۆتۆکۆڵی شفرەکردنی ئاست بەرز و دەروازەی پارەدانی پەسەندکراو بەکاردەهێنین.',
  },
  schedule: {
    title: 'فڕۆکە و هوتێل بە قیستی بێ سوود حجز بکە',
    lead: 'گەشتەکەت حجز بکە و کۆی پارەکە بەبێ هیچ کرێ و سوودێک (0%) قیست بکە: ئێستا گەشت بکە و بە قیستی سووک پارە بدە.',
    fee: '0% کرێی قیست',
    note: 'بەپێی مەرج و ماوەی کەمپینەکە.',
    benefits: [
      'قیست بە نرخی کاش، بەبێ سوود یان کرێی زیادەی قیست.',
      'ماوەی گونجاو هەڵبژێرە: 3 مانگ، 5 مانگ یان تەنانەت 10 مانگ.',
      'بێ کەمترین بڕی حجز؛ هەر حجزێک لە ڕێگەی ڕەحاڵەوە دەگرێتەوە.',
      'دەتوانیت چەند حجزێک لە ماوەی کەمپینەکەدا قیست بکەیت، ئەگەر مووچەکەت ڕێگە بدات.',
    ],
  },
  who: {
    title: 'کێ دەیگرێتەوە و چۆن سوودی لێ دەبینیت؟',
    steps: [
      { title: 'مووچە لە ڕافیدەین', body: 'کارمەند یان خانەنشین کە مووچەکەی لە بانکی ڕافیدەینە.' },
      { title: 'چالاککردنی خزمەتگوزاری', body: 'کارتی Qi Card ی تۆمارکراو کە خزمەتگوزاری قیستی تێدا چالاکە.' },
      { title: 'شێوازی حجز', body: 'فڕۆکە یان هوتێل حجز بکە، و «قیست» وەک ڕێگای پارەدان هەڵبژێرە.' },
    ],
    family: { title: 'یەک کارمەند لە ماڵەکەدا بەسە بۆ گەشتی هەموو خێزان!', body: 'ئەگەر خۆت کارمەند یان خانەنشین نیت، دەتوانیت سوود لە هەژماری ئەندامێکی خێزانەکەت ببینیت کە خزمەتگوزاری قیستی هەیە، و چەند گەشتیارێک بۆ حجزەکە زیاد بکەیت.' },
  },
  terms: {
    title: 'سیاسەتی هەڵوەشاندنەوەی داواکاری قیست',
    cancel: ['هەڵوەشاندنەوەی بێ بەرامبەر لە ماوەی پێنج (5) ڕۆژ لە بەرواری تەواوکردنی حجز، بەبێ کرێی هەڵوەشاندنەوەی قیست.', 'هەر هەڵوەشاندنەوەیەک دوای پێنج ڕۆژ کرێی هەڵوەشاندنەوەی قیستی لەسەرە، کە کڕیار بە تەواوی دەیدات.'],
    feesTitle: 'تێبینی دەربارەی کرێ و سزای دابینکەران',
    fees: [
      'ڕێژەی 0% تەنها کرێی قیستی خزمەتگوزاری قیست دەگرێتەوە.',
      'باجی حکومی، کرێی خزمەتگوزاری و هەر سزایەکی کۆمپانیاکانی فڕۆکەوانی یان هوتێلەکان لەسەر کڕیارە.',
      'کۆمپانیاکانی فڕۆکەوانی و هوتێلەکان دەکرێت سزای هەڵوەشاندنەوەی خۆیان هەبێت تەنانەت لە پێنج ڕۆژی یەکەمدا.',
      'کرێی دابینکەران و خزمەتگوزاری و لایەنی سێیەم ناگەڕێنرێنەوە.',
      'ڕەحاڵ مافی گۆڕین، ڕاگرتن یان کۆتاییهێنانی کەمپینەکەی هەیە، و تەواوکردنی حجز واتە ڕەزامەندی لەسەر ئەم مەرجانە.',
    ],
  },
  faq: { title: 'پرسیارەکان دەربارەی پارەدان', help: 'هەموو پرسیارەکان' },
}

export const paymentsPage: Localized<PaymentsCopy> = { ar, en, ku }
