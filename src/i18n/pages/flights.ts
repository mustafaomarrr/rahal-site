/**
 * /services/flights copy. Sources:
 * - LIVE = rahal.net/services/flights body (live API servicePages.flights). ar and ku match each other;
 *   the live en page is a different, older text (it claims "700 international airlines", absent in ar/ku),
 *   so en here is a translation of the live ar page (Q30) — marked EN-TR.
 * - everything else = NEW MICROCOPY – review.
 * FAQ entries come from src/data/faq.json (live /api/faqs: booking + payments).
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'حجز تذاكر الطيران | رحّال', description: 'تذكرة طيران بجواز عراقي، من البحث حتى الوصول. خطّط رحلتك من بغداد، أربيل، البصرة أو النجف وكمّل الحجز بتطبيق رحّال داخل سوبركي.' },
  hero: {
    eyebrow: 'حجز تذاكر الطيران', // LIVE
    title: 'تذكرة طيران بجواز عراقي، من البحث حتى الوصول', // LIVE
    lead: 'رحّال مبنيّ من داخل هذا السياق. نحجز لك، نرافقك، ونبقى معك حتى تصل.', // LIVE
  },
  airports: {
    chapter: 'من وين',
    title: 'منين تطير؟',
    lead: 'اختار مطارك، ونجهّزلك الرحلة بالمخطط.',
    plan: 'خطّط من هنا',
    note: 'حسب التوفر بالتطبيق',
  },
  how: {
    chapter: 'شلون تحجز',
    title: 'خطوات واضحة، لا لغز في المنتصف', // LIVE
    lead: 'حجز رحلتك عبر رحّال لا يحتاج خبرة سابقة ولا وقتًا طويلًا.', // LIVE
    steps: [
      { title: 'اختر رحلتك', body: 'ذهاب فقط، ذهاب وعودة، أو وجهات متعددة. حدّد مدينة الانطلاق، الوجهة، التاريخ، وعدد المسافرين.' }, // LIVE
      { title: 'قارن الخيارات', body: 'تظهر لك الخيارات المتاحة من شركات طيران متعددة، مع أسعار واضحة لا تفاجئك في آخر الخطوة.' }, // LIVE
      { title: 'أكمل وادفع', body: 'بعد اختيار الرحلة المناسبة، تُكمل بياناتك وتدفع بالطريقة التي تريحك.' }, // LIVE
      { title: 'توصلك التذكرة', body: 'تصلك التذكرة، وتلقاها ضمن حجوزاتك بالتطبيق.' }, // LIVE («لتصلك التذكرة» + «حجوزاتك في التطبيق»)
    ],
    human: 'إن كان لديك سؤال في أي خطوة، فريقنا موجود. ليس روبوتًا. إنسان.', // LIVE
    screen: { from: 'من', to: 'إلى', search: 'ابحث', iqd: 'د.ع', plan: 'أقساط', ticket: 'تذكرتك', label: 'واجهة توضيحية' },
  },
  routes: {
    chapter: 'وجهات',
    title: 'رحلات من بغداد',
    lead: 'وجهات من دليل السفر. اضغط وحدة ونعبّيلك المخطط.',
    plan: 'خطّط هالرحلة',
    guide: 'اقرأ الدليل',
  },
  network: {
    chapter: 'شركات الطيران',
    title: 'شبكة شركات الطيران', // LIVE
    lead: 'رحّال يتيح لك الحجز على شبكة واسعة من شركات الطيران.', // LIVE
    regions: [
      { title: 'رحلات داخلية وإقليمية', body: 'رحلات منتظمة تربط بغداد بمحافظات العراق والمطارات المجاورة.' }, // LIVE
      { title: 'الخليج العربي وبقية الشرق الأوسط', body: 'طيران السلام، طيران الشرق الأوسط، طيران العربية، طيران الإمارات. وصول مريح إلى دبي، مسقط، الدوحة، وبيروت، مع خيارات تناسب مختلف الميزانيات.' }, // LIVE
      { title: 'تركيا وأوروبا وآسيا', body: 'الخطوط الجوية التركية، طيران بيجاسوس. بوابة إلى إسطنبول وأنقرة، ومنهما إلى مئات الوجهات في أوروبا وآسيا وأمريكا.' }, // LIVE
    ],
  },
  board: { chapter: 'المغادرون الآن' },
  pay: {
    chapter: 'الدفع',
    title: 'ادفع بالطريقة التي تناسبك', // LIVE
    body: 'نعرف أن البنية المالية في العراق لها خصوصيتها. لذلك وفّرنا طرق دفع تناسب الواقع كالأقساط.', // LIVE
    cta: 'شلون تشتغل الأقساط',
    chips: ['د.ع', 'SuperQi', 'Qi Card', 'أقساط'],
  },
  iraqi: {
    chapter: 'للمسافر العراقي',
    title: 'المسافر العراقي يعرف ما الذي يعنيه هذا', // LIVE
    lead: 'السفر بجواز عراقي يعني أنك تفكر بأشياء لا تفكر بها المنصات العالمية:', // LIVE
    questions: ['هل تحتاج هذه الوجهة تأشيرة مسبقة؟', 'هل يمكن الحصول عليها عند الوصول؟', 'هل الرحلة المتاحة تتيح وقتًا كافيًا قبل موعد التأشيرة؟'], // LIVE
    answer: 'رحّال لا يتجاهل هذه الأسئلة. نجيب عنها. وإن لم تجد الإجابة في الصفحة، فريقنا على واتساب في دقائق.', // LIVE
    visaCta: 'متطلبات الدخول',
    whatsapp: 'اسأل على واتساب',
    whatsappText: 'هلا رحّال، عندي سؤال عن السفر بالجواز العراقي',
  },
  changes: {
    chapter: 'التعديل والإلغاء',
    title: 'تغيّرت خططك؟ نحن معك', // LIVE
    lead: 'طلبات التعديل والإلغاء تتم وفق سياسة شركة الطيران.', // LIVE
    body: 'من حجوزاتك في التطبيق، اختر «طلب إلغاء أو استرجاع» وسيتواصل معك فريقنا لإعلامك بالحالة والخيارات المتاحة.', // LIVE
    note: 'لا تُترك وحدك أمام سياسات معقّدة.', // LIVE
    screen: { tab: 'حجوزاتي', action: 'طلب إلغاء أو استرجاع' }, // app tab label + LIVE action name
  },
  faq: { chapter: 'أسئلة', title: 'أسئلة عن الحجز والدفع' },
  band: {
    title: 'رحلتنا خطوة. خذها.', // LIVE
    body: 'رحّال ليس مجرد محرّك بحث عن رحلات. نعرف من أين تنطلق، وما الذي يعني أن تسافر من العراق.', // LIVE (shortened)
  },
}

export type FlightsCopy = typeof ar

const en: Localized<FlightsCopy>['en'] = {
  meta: { title: 'Flights | Rahal', description: 'Flight booking with an Iraqi passport, from search to arrival. Plan your trip from Baghdad, Erbil, Basra or Najaf and finish booking in Rahal inside SuperQi.' },
  hero: { eyebrow: 'Flights', title: 'Flights with an Iraqi passport, from search to arrival', lead: 'Rahal is built from inside this reality. We book for you, travel with you, and stay with you until you arrive.' },
  airports: { chapter: 'From', title: 'Where are you flying from?', lead: 'Pick your airport and we’ll set up the planner.', plan: 'Plan from here', note: 'Subject to availability in the app' },
  how: {
    chapter: 'How to book', title: 'Clear steps, no mystery in the middle', lead: 'Booking through Rahal needs no experience and very little time.',
    steps: [
      { title: 'Choose your trip', body: 'One way, round trip or multi-city. Set your departure city, destination, dates and number of travellers.' },
      { title: 'Compare options', body: 'Available options from several airlines appear, with clear prices that don’t surprise you at the last step.' },
      { title: 'Finish and pay', body: 'After choosing the right flight, add your details and pay the way that suits you.' },
      { title: 'Get your ticket', body: 'Your ticket arrives, and you’ll find it in your bookings in the app.' },
    ],
    human: 'If you have a question at any step, our team is there. Not a bot. A person.',
    screen: { from: 'From', to: 'To', search: 'Search', iqd: 'IQD', plan: 'Installments', ticket: 'Your ticket', label: 'Illustrative screen' },
  },
  routes: { chapter: 'Destinations', title: 'Flights from Baghdad', lead: 'Destinations from our travel guide. Tap one and we’ll fill in the planner.', plan: 'Plan this trip', guide: 'Read the guide' },
  network: {
    chapter: 'Airlines', title: 'Airline network', lead: 'Rahal lets you book across a wide network of airlines.',
    regions: [
      { title: 'Domestic and regional', body: 'Regular flights linking Baghdad with Iraq’s provinces and neighbouring airports.' },
      { title: 'The Gulf and the Middle East', body: 'Salam Air, Middle East Airlines, Air Arabia and Emirates: easy access to Dubai, Muscat, Doha and Beirut, with options for every budget.' },
      { title: 'Türkiye, Europe and Asia', body: 'Turkish Airlines and Pegasus: a gateway to Istanbul and Ankara, and from there to hundreds of destinations in Europe, Asia and America.' },
    ],
  },
  board: { chapter: 'Departing now' },
  pay: { chapter: 'Payment', title: 'Pay the way that suits you', body: 'We know Iraq’s financial set-up has its own reality. That’s why we offer payment methods that fit it, like installments.', cta: 'How installments work', chips: ['IQD', 'SuperQi', 'Qi Card', 'Installments'] },
  iraqi: {
    chapter: 'For Iraqi travellers', title: 'Iraqi travellers know what this means', lead: 'Travelling on an Iraqi passport means thinking about things global platforms don’t:',
    questions: ['Does this destination need a visa in advance?', 'Can I get it on arrival?', 'Does the available flight leave enough time before the visa date?'],
    answer: 'Rahal doesn’t ignore these questions. We answer them. And if you can’t find the answer on the page, our team is on WhatsApp within minutes.',
    visaCta: 'Entry requirements', whatsapp: 'Ask on WhatsApp', whatsappText: 'Hi Rahal, I have a question about travelling on an Iraqi passport',
  },
  changes: {
    chapter: 'Changes', title: 'Plans changed? We’re with you', lead: 'Change and cancellation requests follow the airline’s policy.',
    body: 'From your bookings in the app, choose “Request cancellation or refund” and our team will contact you about the status and your options.', note: 'You’re never left alone with complicated policies.',
    screen: { tab: 'My bookings', action: 'Request cancellation or refund' },
  },
  faq: { chapter: 'Questions', title: 'Booking and payment questions' },
  band: { title: 'Our journey is a step. Take it.', body: 'Rahal isn’t just a flight search engine. We know where you start from, and what it means to travel from Iraq.' },
}

const ku: Localized<FlightsCopy>['ku'] = {
  meta: { title: 'حجزکردنی بلیتی فڕۆکە | ڕەحاڵ', description: 'حجزکردنی بلیتی فڕۆکە بە پاسپۆرتی عێراقی، لە گەڕانەوە تا گەیشتن. گەشتەکەت لە بەغدا، هەولێر، بەسرە یان نەجەف پلان بکە و لە ئەپی ڕەحاڵ تەواوی بکە.' },
  hero: { eyebrow: 'حجزکردنی بلیتی فڕۆکە', title: 'بلیتی فڕۆکە بە پاسپۆرتی عێراقی، لە گەڕانەوە تا گەیشتن', lead: 'ڕەحاڵ لە ناو هەمان چوارچێوەدا دروست کراوە. بۆت حجز دەکەین، لەگەڵت دەبین، و لەگەڵت دەمێنینەوە تا دەگەیت.' },
  airports: { chapter: 'لە کوێوە', title: 'لە کوێوە دەفڕیت؟', lead: 'فڕۆکەخانەکەت هەڵبژێرە و پلانەکەت بۆ ئامادە دەکەین.', plan: 'لێرەوە پلان بکە', note: 'بەپێی بەردەستبوون لە ئەپەکە' },
  how: {
    chapter: 'چۆن حجز بکەیت', title: 'هەنگاوی ڕوون، هیچ نهێنییەک لە ناوەڕاستدا نییە', lead: 'حجزکردنی گەشتەکەت لە ڕێگەی ڕەحاڵ پێویستی بە ئەزموونی پێشوو و کاتێکی زۆر نییە.',
    steps: [
      { title: 'گەشتەکەت هەڵبژێرە', body: 'تەنها چوون، چوون و گەڕانەوە، یان چەند شوێنێک. شاری دەستپێک، شوێنی مەبەست، بەروار و ژمارەی گەشتیاران دیاری بکە.' },
      { title: 'هەڵبژاردنەکان بەراورد بکە', body: 'هەڵبژاردنە بەردەستەکان لە چەندین کۆمپانیای فڕۆکەوانییەوە بۆت دەردەکەون، لەگەڵ نرخی ڕوون.' },
      { title: 'تەواو بکە و پارە بدە', body: 'دوای هەڵبژاردنی گەشتی گونجاو، زانیارییەکانت تەواو دەکەیت و بەو شێوەیە پارە دەدەیت کە بۆت ئاسانە.' },
      { title: 'بلیتەکەت بۆ دێت', body: 'بلیتەکەت بۆ دێت، و لە حجزەکانت لە ناو ئەپەکە دەیدۆزیتەوە.' },
    ],
    human: 'ئەگەر لە هەر هەنگاوێکدا پرسیارت هەیە، تیمەکەمان لەوێیە. بۆت نییە. مرۆڤە.',
    screen: { from: 'لە', to: 'بۆ', search: 'گەڕان', iqd: 'د.ع', plan: 'قیست', ticket: 'بلیتەکەت', label: 'ڕووکاری ڕوونکەرەوە' },
  },
  routes: { chapter: 'شوێنەکان', title: 'گەشت لە بەغداوە', lead: 'شوێنەکان لە ڕێبەری گەشت. یەکێکیان دابگرە و پلانەکەت بۆ پڕ دەکەینەوە.', plan: 'ئەم گەشتە پلان بکە', guide: 'ڕێبەرەکە بخوێنەوە' },
  network: {
    chapter: 'کۆمپانیاکانی فڕۆکەوانی', title: 'تۆڕی کۆمپانیاکانی فڕۆکەوانی', lead: 'ڕەحاڵ ڕێگەت پێدەدات لەسەر تۆڕێکی فراوان لە کۆمپانیاکانی فڕۆکەوانی حجز بکەیت.',
    regions: [
      { title: 'گەشتی ناوخۆیی و هەرێمی', body: 'گەشتی ڕێکخراو کە بەغدا بە پارێزگاکانی عێراق و فڕۆکەخانە دراوسێکانەوە دەبەستێتەوە.' },
      { title: 'کەنداوی عەرەبی و ڕۆژهەڵاتی ناوەڕاست', body: 'فڕینی سەلام، فڕینی ڕۆژهەڵاتی ناوەڕاست، فڕینی عەرەبیە، فڕینی ئیمارات، گەیشتنی ئاسوودە بۆ دوبەی، مەسقەت، دۆحە و بەیروت.' },
      { title: 'تورکیا و ئەورووپا و ئاسیا', body: 'هێڵی ئاسمانی تورکیا، فڕینی پێگاسوس، دەروازەیەک بۆ ئەستەنبووڵ و ئەنقەرە، و لەوێشەوە بۆ سەدان شوێن لە ئەورووپا و ئاسیا و ئەمریکا.' },
    ],
  },
  board: { chapter: 'ئێستا دەفڕن' },
  pay: { chapter: 'پارەدان', title: 'بەو شێوەیە پارە بدە کە لەگەڵت دەگونجێت', body: 'دەزانین پێکهاتەی دارایی لە عێراقدا تایبەتمەندی خۆی هەیە. بۆیە ڕێگای پارەدانمان دابین کردووە کە لەگەڵ ڕاستییەکەدا دەگونجێت، وەک قیست.', cta: 'قیست چۆن کار دەکات', chips: ['د.ع', 'SuperQi', 'Qi Card', 'قیست'] },
  iraqi: {
    chapter: 'بۆ گەشتیاری عێراقی', title: 'گەشتیاری عێراقی دەزانێت ئەمە واتای چییە', lead: 'گەشتکردن بە پاسپۆرتی عێراقی واتە بیر لە شتانێک دەکەیتەوە کە پلاتفۆرمە جیهانییەکان بیری لێ ناکەنەوە:',
    questions: ['ئایا ئەم شوێنە ڤیزای پێشوەختەی دەوێت؟', 'ئایا دەکرێت لە کاتی گەیشتندا وەربگیرێت؟', 'ئایا ئەو گەشتەی بەردەستە کاتی پێویست پێش بەرواری ڤیزا دەدات؟'],
    answer: 'ڕەحاڵ ئەم پرسیارانە پشتگوێ ناخات. وەڵامیان دەدەینەوە. و ئەگەر وەڵامەکەت لە پەڕەکەدا نەدۆزییەوە، تیمەکەمان لە واتساپدا لە چەند خولەکێکدا لەوێیە.',
    visaCta: 'مەرجەکانی چوونەژوورەوە', whatsapp: 'لە واتساپ بپرسە', whatsappText: 'سڵاو ڕەحاڵ، پرسیارێکم هەیە دەربارەی گەشتکردن بە پاسپۆرتی عێراقی',
  },
  changes: {
    chapter: 'گۆڕین و هەڵوەشاندنەوە', title: 'پلانەکانت گۆڕان؟ ئێمە لەگەڵتین', lead: 'داواکاری گۆڕین و هەڵوەشاندنەوە بەپێی سیاسەتی کۆمپانیای فڕۆکەوانی جێبەجێ دەکرێت.',
    body: 'لە حجزەکانت لە ناو ئەپەکە، «داوای هەڵوەشاندنەوە یان گەڕاندنەوە» هەڵبژێرە و تیمەکەمان پەیوەندیت پێوە دەکات.', note: 'بەتەنها نایەڵینەوە لەبەردەم سیاسەتی ئاڵۆزدا.',
    screen: { tab: 'حجزەکانم', action: 'داوای هەڵوەشاندنەوە یان گەڕاندنەوە' },
  },
  faq: { chapter: 'پرسیارەکان', title: 'پرسیارەکان دەربارەی حجز و پارەدان' },
  band: { title: 'گەشتەکەمان هەنگاوێکە. هەڵیبگرە.', body: 'ڕەحاڵ تەنها مەکینەیەکی گەڕان بۆ گەشت نییە. دەزانین لەکوێوە دەست پێدەکەیت، و گەشتکردن لە عێراقەوە واتای چییە.' },
}

export const flightsPage: Localized<FlightsCopy> = { ar, en, ku }
