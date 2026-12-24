/**
 * /services/flights copy (v4 layout, Dec 17 2026; design phase). Sources:
 * - LIVE = rahal.net/services/flights body (live API servicePages.flights). ar and ku match each other;
 *   en translates the live ar page (Q30).
 * - everything else = NEW MICROCOPY – review. Prices and airline logos are placeholders.
 * City names and airport codes come from src/i18n/pages/home-finder.ts (the shared search).
 * FAQ entries come from src/data/faq.json (live /api/faqs: booking + payments).
 */
import { bookingsName } from '../../data/bookings-name'
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'حجز تذاكر الطيران | رحّال', description: 'تذكرة طيران بجواز عراقي، من البحث حتى الوصول. دوّر على رحلتك من بغداد، أربيل، البصرة، النجف أو السليمانية، وادفع المبلغ كامل أو بالأقساط.' },
  hero: {
    title: 'تذكرة طيران بجواز عراقي، من البحث حتى الوصول', // LIVE
    lead: 'رحّال مبنيّ من داخل هذا السياق. نحجز لك، نرافقك، ونبقى معك حتى تصل.', // LIVE
  },
  routes: {
    title: 'رحلات من بغداد',
    lead: 'وجهات رائجة. اضغط وحدة وشوف الرحلات المتاحة.',
    price: 'من — د.ع',
  },
  airports: {
    title: 'منين تطير؟',
    lead: 'اختار مطارك وشوف الرحلات منه.',
    cta: 'رحلات من هنا',
  },
  how: {
    title: 'خطوات واضحة، لا لغز في المنتصف', // LIVE
    lead: 'حجز رحلتك عبر رحّال لا يحتاج خبرة سابقة ولا وقتًا طويلًا.', // LIVE
    steps: [
      { title: 'اختر رحلتك', body: 'ذهاب فقط، ذهاب وعودة، أو وجهات متعددة. حدّد مدينة الانطلاق، الوجهة، التاريخ، وعدد المسافرين.' }, // LIVE
      { title: 'قارن الخيارات', body: 'تظهر لك الخيارات المتاحة من شركات طيران متعددة، مع أسعار واضحة لا تفاجئك في آخر الخطوة.' }, // LIVE
      { title: 'أكمل وادفع', body: 'بعد اختيار الرحلة المناسبة، تُكمل بياناتك وتدفع بالطريقة التي تريحك.' }, // LIVE
      { title: 'توصلك التذكرة', body: `تصلك التذكرة، وتلقاها في ${bookingsName.ar}.` }, // LIVE (shortened)
    ],
    human: 'إن كان لديك سؤال في أي خطوة، فريقنا موجود. ليس روبوتًا. إنسان.', // LIVE
  },
  network: {
    title: 'شبكة شركات الطيران', // LIVE
    lead: 'رحّال يتيح لك الحجز على شبكة واسعة من شركات الطيران.', // LIVE
    regions: [
      { title: 'رحلات داخلية وإقليمية', body: 'رحلات منتظمة تربط بغداد بمحافظات العراق والمطارات المجاورة.' }, // LIVE
      { title: 'الخليج العربي وبقية الشرق الأوسط', body: 'وصول مريح إلى دبي، مسقط، الدوحة، وبيروت، مع خيارات تناسب مختلف الميزانيات.' }, // LIVE (shortened)
      { title: 'تركيا وأوروبا وآسيا', body: 'بوابة إلى إسطنبول وأنقرة، ومنهما إلى مئات الوجهات في أوروبا وآسيا وأمريكا.' }, // LIVE (shortened)
    ],
    logo: 'شعار',
  },
  pay: {
    title: 'ادفع بالطريقة التي تناسبك', // LIVE
    body: 'نعرف أن البنية المالية في العراق لها خصوصيتها. لذلك وفّرنا طرق دفع تناسب الواقع كالأقساط.', // LIVE
    cta: 'شلون تشتغل الأقساط',
  },
  changes: {
    title: 'تغيّرت خططك؟ نحن معك', // LIVE
    lead: 'طلبات التعديل والإلغاء تتم وفق سياسة شركة الطيران.', // LIVE
    body: `من ${bookingsName.ar}، اختر «طلب إلغاء أو استرجاع» وسيتواصل معك فريقنا لإعلامك بالحالة والخيارات المتاحة.`, // LIVE (shortened)
    note: 'لا تُترك وحدك أمام سياسات معقّدة.', // LIVE
    contact: 'تواصل ويانا',
  },
  faq: { title: 'أسئلة عن الحجز والدفع', help: 'كل الأسئلة', visa: 'متطلبات الدخول' },
  arrows: { prev: 'السابق', next: 'التالي' },
  image: 'صورة',
}

export type FlightsCopy = typeof ar

const en: Localized<FlightsCopy>['en'] = {
  meta: { title: 'Flights | Rahal', description: 'Flights with an Iraqi passport, from search to arrival. Search flights from Baghdad, Erbil, Basra, Najaf or Sulaymaniyah, and pay in full or in instalments.' },
  hero: { title: 'Flights with an Iraqi passport, from search to arrival', lead: 'Rahal is built from inside this reality. We book for you, travel with you, and stay with you until you arrive.' },
  routes: { title: 'Flights from Baghdad', lead: 'Popular destinations. Tap one to see available flights.', price: 'From — IQD' },
  airports: { title: 'Where are you flying from?', lead: 'Pick your airport and see flights from it.', cta: 'Flights from here' },
  how: {
    title: 'Clear steps, no mystery in the middle',
    lead: 'Booking through Rahal needs no experience and very little time.',
    steps: [
      { title: 'Choose your trip', body: 'One way, round trip or multi-city. Set your departure city, destination, dates and number of travellers.' },
      { title: 'Compare options', body: 'Available options from several airlines appear, with clear prices that don’t surprise you at the last step.' },
      { title: 'Finish and pay', body: 'After choosing the right flight, add your details and pay the way that suits you.' },
      { title: 'Get your ticket', body: `Your ticket arrives, and you’ll find it in ${bookingsName.en}.` },
    ],
    human: 'If you have a question at any step, our team is there. Not a bot. A person.',
  },
  network: {
    title: 'Airline network',
    lead: 'Rahal lets you book across a wide network of airlines.',
    regions: [
      { title: 'Domestic and regional', body: 'Regular flights linking Baghdad with Iraq’s provinces and neighbouring airports.' },
      { title: 'The Gulf and the Middle East', body: 'Easy access to Dubai, Muscat, Doha and Beirut, with options for every budget.' },
      { title: 'Türkiye, Europe and Asia', body: 'A gateway to Istanbul and Ankara, and from there to hundreds of destinations in Europe, Asia and America.' },
    ],
    logo: 'Logo',
  },
  pay: { title: 'Pay the way that suits you', body: 'We know Iraq’s financial set-up has its own reality. That’s why we offer payment methods that fit it, like instalments.', cta: 'How instalments work' },
  changes: {
    title: 'Plans changed? We’re with you',
    lead: 'Change and cancellation requests follow the airline’s policy.',
    body: `From ${bookingsName.en}, choose “Request cancellation or refund” and our team will contact you about the status and your options.`,
    note: 'You’re never left alone with complicated policies.',
    contact: 'Contact us',
  },
  faq: { title: 'Booking and payment questions', help: 'All questions', visa: 'Entry requirements' },
  arrows: { prev: 'Previous', next: 'Next' },
  image: 'Image',
}

const ku: Localized<FlightsCopy>['ku'] = {
  meta: { title: 'حجزکردنی بلیتی فڕۆکە | ڕەحاڵ', description: 'بلیتی فڕۆکە بە پاسپۆرتی عێراقی، لە گەڕانەوە تا گەیشتن. لە بەغدا، هەولێر، بەسرە، نەجەف یان سلێمانییەوە بەدوای گەشت بگەڕێ، و بە تەواوی یان بە قیست پارە بدە.' },
  hero: { title: 'بلیتی فڕۆکە بە پاسپۆرتی عێراقی، لە گەڕانەوە تا گەیشتن', lead: 'ڕەحاڵ لە ناو هەمان چوارچێوەدا دروست کراوە. بۆت حجز دەکەین، لەگەڵت دەبین، و لەگەڵت دەمێنینەوە تا دەگەیت.' },
  routes: { title: 'گەشت لە بەغداوە', lead: 'شوێنە بەناوبانگەکان. یەکێکیان دابگرە و گەشتە بەردەستەکان ببینە.', price: 'لە — د.ع' },
  airports: { title: 'لە کوێوە دەفڕیت؟', lead: 'فڕۆکەخانەکەت هەڵبژێرە و گەشتەکانی ببینە.', cta: 'گەشت لێرەوە' },
  how: {
    title: 'هەنگاوی ڕوون، هیچ نهێنییەک لە ناوەڕاستدا نییە',
    lead: 'حجزکردنی گەشتەکەت لە ڕێگەی ڕەحاڵ پێویستی بە ئەزموونی پێشوو و کاتێکی زۆر نییە.',
    steps: [
      { title: 'گەشتەکەت هەڵبژێرە', body: 'تەنها چوون، چوون و گەڕانەوە، یان چەند شوێنێک. شاری دەستپێک، شوێنی مەبەست، بەروار و ژمارەی گەشتیاران دیاری بکە.' },
      { title: 'هەڵبژاردنەکان بەراورد بکە', body: 'هەڵبژاردنە بەردەستەکان لە چەندین کۆمپانیای فڕۆکەوانییەوە بۆت دەردەکەون، لەگەڵ نرخی ڕوون.' },
      { title: 'تەواو بکە و پارە بدە', body: 'دوای هەڵبژاردنی گەشتی گونجاو، زانیارییەکانت تەواو دەکەیت و بەو شێوەیە پارە دەدەیت کە بۆت ئاسانە.' },
      { title: 'بلیتەکەت بۆ دێت', body: `بلیتەکەت بۆ دێت، و لە ${bookingsName.ku} دەیدۆزیتەوە.` },
    ],
    human: 'ئەگەر لە هەر هەنگاوێکدا پرسیارت هەیە، تیمەکەمان لەوێیە. بۆت نییە. مرۆڤە.',
  },
  network: {
    title: 'تۆڕی کۆمپانیاکانی فڕۆکەوانی',
    lead: 'ڕەحاڵ ڕێگەت پێدەدات لەسەر تۆڕێکی فراوان لە کۆمپانیاکانی فڕۆکەوانی حجز بکەیت.',
    regions: [
      { title: 'گەشتی ناوخۆیی و هەرێمی', body: 'گەشتی ڕێکخراو کە بەغدا بە پارێزگاکانی عێراق و فڕۆکەخانە دراوسێکانەوە دەبەستێتەوە.' },
      { title: 'کەنداوی عەرەبی و ڕۆژهەڵاتی ناوەڕاست', body: 'گەیشتنی ئاسوودە بۆ دوبەی، مەسقەت، دۆحە و بەیروت، بە هەڵبژاردنی گونجاو بۆ هەموو بودجەیەک.' },
      { title: 'تورکیا و ئەورووپا و ئاسیا', body: 'دەروازەیەک بۆ ئەستەنبوڵ و ئەنقەرە، و لەوێشەوە بۆ سەدان شوێن لە ئەورووپا و ئاسیا و ئەمریکا.' },
    ],
    logo: 'لۆگۆ',
  },
  pay: { title: 'بەو شێوەیە پارە بدە کە لەگەڵت دەگونجێت', body: 'دەزانین پێکهاتەی دارایی لە عێراقدا تایبەتمەندی خۆی هەیە. بۆیە ڕێگای پارەدانمان دابین کردووە کە لەگەڵ ڕاستییەکەدا دەگونجێت، وەک قیست.', cta: 'قیست چۆن کار دەکات' },
  changes: {
    title: 'پلانەکانت گۆڕان؟ ئێمە لەگەڵتین',
    lead: 'داواکاری گۆڕین و هەڵوەشاندنەوە بەپێی سیاسەتی کۆمپانیای فڕۆکەوانی جێبەجێ دەکرێت.',
    body: `لە ${bookingsName.ku}، «داوای هەڵوەشاندنەوە یان گەڕاندنەوە» هەڵبژێرە و تیمەکەمان پەیوەندیت پێوە دەکات.`,
    note: 'بەتەنها نایەڵینەوە لەبەردەم سیاسەتی ئاڵۆزدا.',
    contact: 'پەیوەندیمان پێوە بکە',
  },
  faq: { title: 'پرسیارەکان دەربارەی حجز و پارەدان', help: 'هەموو پرسیارەکان', visa: 'مەرجەکانی چوونەژوورەوە' },
  arrows: { prev: 'پێشوو', next: 'دواتر' },
  image: 'وێنە',
}

export const flightsPage: Localized<FlightsCopy> = { ar, en, ku }
