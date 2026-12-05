/**
 * /services/payments copy (NEW page, V2 §4). Sources:
 * - LIVE-HOME = rahal.net home «دفع آمن بالدينار العراقي» card
 * - LIVE-FAQ  = live /api/faqs payments answers
 * - LIVE-ART  = rahal.net/blog/installments-with-zero-fees (updated 2026-11-11): the only source for
 *   installment terms (0%, 3/5/10 months, Rafidain salary + Qi Card, 5-day free cancellation).
 *   Campaign end date unknown → shown as «حسب شروط الحملة» (Q31).
 * - ku: the live Kurdish article is a poor machine translation («پاڕێزگە» for "booking"), so ku uses
 *   clean drafts with the same facts (NEW MICROCOPY – review, Q31).
 * Everything else = NEW MICROCOPY – review. The schedule widget labels are shared with the home page.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'الدفع والأقساط | رحّال', description: 'ادفع بالبطاقة أو محفظة سوبركي، أو قسّط حجز الطيران والفنادق بدون فوائد على 3 أو 5 أو 10 أشهر لموظفي ومتقاعدي مصرف الرافدين.' },
  hero: {
    eyebrow: 'الدفع والأقساط',
    title: 'دفع آمن بالدينار العراقي', // LIVE-HOME
    lead: 'ادفع بصورة مباشرة من داخل تطبيق سوبركي بكل سهولة. أو اختار ميزة الدفع بالأقساط!', // LIVE-HOME
    cta: 'شوف الأقساط',
  },
  ways: {
    chapter: 'طرق الدفع',
    title: 'ما هي طرق الدفع المتاحة؟', // LIVE-FAQ
    items: [
      { title: 'بالبطاقة', body: 'دفع مباشر عن طريق البطاقة من داخل سوبركي.' }, // LIVE-FAQ
      { title: 'محفظة سوبركي', body: 'دفع مباشر من المحفظة في سوبركي، بالدينار العراقي.' }, // LIVE-FAQ + LIVE-HOME
      { title: 'بالأقساط', body: 'للموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين.' }, // LIVE-FAQ
    ],
    safe: 'نستخدم بروتوكولات تشفير عالية المستوى وبوابات دفع معتمدة.', // LIVE-FAQ
    iqd: 'د.ع',
  },
  schedule: {
    chapter: 'أقساطي',
    title: 'احجز طيران وفنادق بالتقسيط وبدون فوائد', // LIVE-ART
    lead: 'تحجز لسفرتك وتقسّط المبلغ الكلي بدون أي رسوم أو فوائد (0%)، يعني تسافر هسه وتدفع على راحتك بأقساط خفيفة.', // LIVE-ART
    widget: {
      booking: 'حجزك',
      months: ['3 أشهر', '5 أشهر', '10 أشهر'], // LIVE-ART
      pick: 'مدة التقسيط',
      fee: '0% رسوم تقسيط', // LIVE-ART («نسبة الرسوم الصفرية (0%) تشمل بس رسوم التقسيط»)
      note: 'حسب شروط الحملة وفترتها.',
      split: 'مقسّم على',
    },
    benefits: [
      { title: 'تقسيط بسعر الكاش', body: 'قسط بدون أي فوائد أو رسوم تقسيط إضافية.' }, // LIVE-ART
      { title: 'تسديد على راحتك', body: 'اختار المدة اللي تناسب وضعك: 3 أشهر، 5 أشهر، أو حتى 10 أشهر.' }, // LIVE-ART
      { title: 'بدون حد أدنى للحجز', body: 'ماكو مبلغ محدد لازم توصل له؛ أي حجز عبر رحّال مشمول بالعرض.' }, // LIVE-ART
      { title: 'احجز أكثر من مرة', body: 'تكدر تقسّط أكثر من حجز خلال فترة الحملة، طالما راتبك يسمح بطلبات تقسيط جديدة.' }, // LIVE-ART
      { title: 'تطبيق واحد لكل شي', body: 'الحجز وإدارة الأقساط من مكان واحد داخل تطبيق سوبركي.' }, // LIVE-ART
    ],
  },
  who: {
    chapter: 'منو المشمولين',
    title: 'منو المشمولين وشلون تستفاد؟', // LIVE-ART (shortened)
    steps: [
      { title: 'توطين الراتب', body: 'موظف أو متقاعد موطّن راتبه على مصرف الرافدين.' }, // LIVE-ART
      { title: 'تفعيل الخدمة', body: 'عندك بطاقة كي كارد (Qi Card) مسجلة ومفعلة بيها خدمة الدفع بالتقسيط.' }, // LIVE-ART
      { title: 'طريقة الحجز', body: 'من سوبركي ادخل على رحّال، احجز طيران أو فندق، واختار «الأقساط» كطريقة دفع.' }, // LIVE-ART
    ],
    family: {
      title: 'موظف واحد بالبيت يكفي لسفر العائلة كلها!', // LIVE-ART
      body: 'حتى إذا أنت مو موظف أو متقاعد، تكدر تستفاد من حساب أحد أفراد عائلتك المفعلة عنده خدمة الأقساط، وتضيف أكثر من مسافر بالحجز.', // LIVE-ART
      people: ['الوالد', 'الأخ', 'الزوج', 'الزوجة'], // LIVE-ART
    },
  },
  terms: {
    chapter: 'الشروط',
    title: 'سياسة الإلغاء والشروط والأحكام', // LIVE-ART
    timeline: { start: 'يوم الحجز', day5: 'اليوم 5', free: 'إلغاء مجاني', after: 'رسوم إلغاء التقسيط' }, // LIVE-ART facts
    cancelTitle: 'سياسة إلغاء طلبات التقسيط', // LIVE-ART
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
    source: 'المصدر: مقال الأقساط على مدونة رحّال، آخر تحديث',
    read: 'اقرأ المقال كامل',
  },
  faq: { chapter: 'أسئلة', title: 'أسئلة عن الدفع' },
  band: {
    title: 'افتح رحّال وقسّط سفرتك', // LIVE-ART (CTA)
    body: 'الحجز وإدارة الأقساط كلها من مكان واحد داخل تطبيق سوبركي.', // LIVE-ART
  },
}

export type PaymentsCopy = typeof ar

const en: Localized<PaymentsCopy>['en'] = {
  meta: { title: 'Payments & installments | Rahal', description: 'Pay by card or SuperQi wallet, or split flight and hotel bookings interest-free over 3, 5 or 10 months for Rafidain Bank employees and retirees.' },
  hero: { eyebrow: 'Payments & installments', title: 'Secure payment in Iraqi dinars', lead: 'Pay directly inside the SuperQi app with ease. Or choose to pay in installments!', cta: 'See installments' },
  ways: {
    chapter: 'Ways to pay', title: 'What payment methods are available?',
    items: [
      { title: 'By card', body: 'Pay directly by card inside SuperQi.' },
      { title: 'SuperQi wallet', body: 'Pay directly from your SuperQi wallet, in Iraqi dinars.' },
      { title: 'In installments', body: 'For employees and retirees whose salaries are paid through Rafidain Bank.' },
    ],
    safe: 'We use high-level encryption protocols and certified payment gateways.', iqd: 'IQD',
  },
  schedule: {
    chapter: 'Aqsati', title: 'Book flights and hotels in interest-free installments',
    lead: 'Book your trip and split the total with no fees or interest (0%): travel now and pay comfortably in light installments.',
    widget: { booking: 'Your booking', months: ['3 months', '5 months', '10 months'], pick: 'Installment period', fee: '0% installment fees', note: 'Subject to the campaign terms and period.', split: 'Split over' },
    benefits: [
      { title: 'Installments at the cash price', body: 'Pay in installments with no interest or extra installment fees.' },
      { title: 'Pay at your pace', body: 'Choose the period that suits you: 3 months, 5 months or even 10 months.' },
      { title: 'No minimum booking', body: 'There’s no amount you have to reach; any booking through Rahal is included.' },
      { title: 'Book more than once', body: 'Split several bookings during the campaign, as long as your salary allows new installment requests.' },
      { title: 'One app for everything', body: 'Booking and managing installments in one place inside SuperQi.' },
    ],
  },
  who: {
    chapter: 'Who qualifies', title: 'Who qualifies and how to use it',
    steps: [
      { title: 'Salary at Rafidain', body: 'An employee or retiree whose salary is paid through Rafidain Bank.' },
      { title: 'Activate the service', body: 'A registered Qi Card with the installment payment service activated.' },
      { title: 'How to book', body: 'In SuperQi, open Rahal, book a flight or hotel, and choose “Installments” as the payment method.' },
    ],
    family: { title: 'One employee at home is enough for the whole family!', body: 'Even if you’re not an employee or retiree, you can use the account of a family member who has the installment service, and add several travellers to the booking.', people: ['Father', 'Brother', 'Husband', 'Wife'] },
  },
  terms: {
    chapter: 'Terms', title: 'Cancellation policy, terms and conditions',
    timeline: { start: 'Booking day', day5: 'Day 5', free: 'Free cancellation', after: 'Installment cancellation fees' },
    cancelTitle: 'Installment cancellation policy',
    cancel: ['Free cancellation within five (5) days of completing the booking, with no installment cancellation fees.', 'Any cancellation after five days is subject to the applicable installment cancellation fees, paid in full by the customer.'],
    feesTitle: 'Notes on fees and supplier penalties',
    fees: [
      'The 0% rate covers only the installment fees of the installment service.',
      'Government taxes, service fees and any penalties set by airlines or hotels remain the customer’s responsibility.',
      'Airlines and hotels may apply their own cancellation penalties even within the first five days, according to each supplier’s policy.',
      'Supplier fees, service fees and any third-party fees are non-refundable regardless of the cancellation date.',
      'Rahal reserves the right to modify, suspend or end the campaign at any time, and completing a booking means accepting these terms.',
    ],
    source: 'Source: the installments article on the Rahal blog, last updated', read: 'Read the full article',
  },
  faq: { chapter: 'Questions', title: 'Payment questions' },
  band: { title: 'Open Rahal and split your trip', body: 'Booking and managing installments, all in one place inside the SuperQi app.' },
}

const ku: Localized<PaymentsCopy>['ku'] = {
  meta: { title: 'پارەدان و قیست | ڕەحاڵ', description: 'بە کارت یان جزدانی SuperQi پارە بدە، یان حجزی فڕۆکە و هوتێل بەبێ سوود لە 3، 5 یان 10 مانگدا قیست بکە بۆ کارمەند و خانەنشینانی بانکی ڕافیدەین.' },
  hero: { eyebrow: 'پارەدان و قیست', title: 'پارەدانی پارێزراو بە دیناری عێراقی', lead: 'ڕاستەوخۆ لە ناو ئەپی SuperQi بە ئاسانی پارە بدە. یان پارەدان بە قیست هەڵبژێرە!', cta: 'قیستەکان ببینە' },
  ways: {
    chapter: 'ڕێگاکانی پارەدان', title: 'ڕێگاکانی پارەدان چین؟',
    items: [
      { title: 'بە کارت', body: 'پارەدانی ڕاستەوخۆ بە کارت لە ناو SuperQi.' },
      { title: 'جزدانی SuperQi', body: 'پارەدانی ڕاستەوخۆ لە جزدانی SuperQi، بە دیناری عێراقی.' },
      { title: 'بە قیست', body: 'بۆ کارمەند و خانەنشینانەی مووچەکەیان لە بانکی ڕافیدەینە.' },
    ],
    safe: 'پرۆتۆکۆڵی شفرەکردنی ئاست بەرز و دەروازەی پارەدانی پەسەندکراو بەکاردەهێنین.', iqd: 'د.ع',
  },
  schedule: {
    chapter: 'ئەقساتی', title: 'فڕۆکە و هوتێل بە قیستی بێ سوود حجز بکە',
    lead: 'گەشتەکەت حجز بکە و کۆی پارەکە بەبێ هیچ کرێ و سوودێک (0%) قیست بکە: ئێستا گەشت بکە و بە قیستی سووک پارە بدە.',
    widget: { booking: 'حجزەکەت', months: ['3 مانگ', '5 مانگ', '10 مانگ'], pick: 'ماوەی قیست', fee: '0% کرێی قیست', note: 'بەپێی مەرج و ماوەی کەمپینەکە.', split: 'دابەشکراو بەسەر' },
    benefits: [
      { title: 'قیست بە نرخی کاش', body: 'بەبێ سوود یان کرێی زیادەی قیست.' },
      { title: 'پارەدان بە ئارەزووی خۆت', body: 'ماوەی گونجاو هەڵبژێرە: 3 مانگ، 5 مانگ یان تەنانەت 10 مانگ.' },
      { title: 'بێ کەمترین بڕی حجز', body: 'هیچ بڕێکی دیاریکراو نییە؛ هەر حجزێک لە ڕێگەی ڕەحاڵەوە دەگرێتەوە.' },
      { title: 'زیاتر لە جارێک حجز بکە', body: 'دەتوانیت چەند حجزێک لە ماوەی کەمپینەکەدا قیست بکەیت، ئەگەر مووچەکەت ڕێگە بدات.' },
      { title: 'یەک ئەپ بۆ هەموو شتێک', body: 'حجز و بەڕێوەبردنی قیستەکان لە یەک شوێن لە ناو SuperQi.' },
    ],
  },
  who: {
    chapter: 'کێ دەیگرێتەوە', title: 'کێ دەیگرێتەوە و چۆن سوودی لێ دەبینیت؟',
    steps: [
      { title: 'مووچە لە ڕافیدەین', body: 'کارمەند یان خانەنشین کە مووچەکەی لە بانکی ڕافیدەینە.' },
      { title: 'چالاککردنی خزمەتگوزاری', body: 'کارتی Qi Card ی تۆمارکراو کە خزمەتگوزاری قیستی تێدا چالاکە.' },
      { title: 'شێوازی حجز', body: 'لە SuperQi بچۆ ناو ڕەحاڵ، فڕۆکە یان هوتێل حجز بکە، و «قیست» وەک ڕێگای پارەدان هەڵبژێرە.' },
    ],
    family: { title: 'یەک کارمەند لە ماڵەکەدا بەسە بۆ گەشتی هەموو خێزان!', body: 'ئەگەر خۆت کارمەند یان خانەنشین نیت، دەتوانیت سوود لە هەژماری ئەندامێکی خێزانەکەت ببینیت کە خزمەتگوزاری قیستی هەیە، و چەند گەشتیارێک بۆ حجزەکە زیاد بکەیت.', people: ['باوک', 'برا', 'هاوسەر'] },
  },
  terms: {
    chapter: 'مەرجەکان', title: 'سیاسەتی هەڵوەشاندنەوە و مەرج و ڕێساکان',
    timeline: { start: 'ڕۆژی حجز', day5: 'ڕۆژی 5', free: 'هەڵوەشاندنەوەی بێ بەرامبەر', after: 'کرێی هەڵوەشاندنەوەی قیست' },
    cancelTitle: 'سیاسەتی هەڵوەشاندنەوەی داواکاری قیست',
    cancel: ['هەڵوەشاندنەوەی بێ بەرامبەر لە ماوەی پێنج (5) ڕۆژ لە بەرواری تەواوکردنی حجز، بەبێ کرێی هەڵوەشاندنەوەی قیست.', 'هەر هەڵوەشاندنەوەیەک دوای پێنج ڕۆژ کرێی هەڵوەشاندنەوەی قیستی لەسەرە، کە کڕیار بە تەواوی دەیدات.'],
    feesTitle: 'تێبینی دەربارەی کرێ و سزای دابینکەران',
    fees: [
      'ڕێژەی 0% تەنها کرێی قیستی خزمەتگوزاری قیست دەگرێتەوە.',
      'باجی حکومی، کرێی خزمەتگوزاری و هەر سزایەکی کۆمپانیاکانی فڕۆکەوانی یان هوتێلەکان لەسەر کڕیارە.',
      'کۆمپانیاکانی فڕۆکەوانی و هوتێلەکان دەکرێت سزای هەڵوەشاندنەوەی خۆیان هەبێت تەنانەت لە پێنج ڕۆژی یەکەمدا.',
      'کرێی دابینکەران و خزمەتگوزاری و لایەنی سێیەم ناگەڕێنرێنەوە.',
      'ڕەحاڵ مافی گۆڕین، ڕاگرتن یان کۆتاییهێنانی کەمپینەکەی هەیە، و تەواوکردنی حجز واتە ڕەزامەندی لەسەر ئەم مەرجانە.',
    ],
    source: 'سەرچاوە: وتاری قیست لە بلۆگی ڕەحاڵ، دوایین نوێکردنەوە', read: 'وتارەکە بە تەواوی بخوێنەوە',
  },
  faq: { chapter: 'پرسیارەکان', title: 'پرسیارەکان دەربارەی پارەدان' },
  band: { title: 'ڕەحاڵ بکەرەوە و گەشتەکەت قیست بکە', body: 'حجز و بەڕێوەبردنی قیستەکان، هەمووی لە یەک شوێن لە ناو ئەپی SuperQi.' },
}

export const paymentsPage: Localized<PaymentsCopy> = { ar, en, ku }
