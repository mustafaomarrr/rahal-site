/**
 * /services/hotels copy. LIVE = rahal.net/services/hotels body (live API servicePages.hotels); ar and ku
 * match each other, the live en page is an older, different text ("one million properties"), so en here
 * translates the live ar page (Q30). Hotel counts are not shown until confirmed (Q9, V2 stats decision).
 * Everything else = NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'حجز فنادق | رحّال', description: 'الفندق المناسب، في الوجهة الصحيحة، بالسعر الواضح. من النجف إلى طوكيو، خطّط إقامتك وكمّل الحجز بتطبيق رحّال داخل سوبركي.' },
  hero: {
    eyebrow: 'حجز فنادق', // LIVE
    title: 'الفندق المناسب، في الوجهة الصحيحة، بالسعر الواضح', // LIVE
    lead: 'اختيار الفندق ليس قرارًا بسيطًا. هو الفرق بين رحلة تستريح فيها ورحلة تتحمّلها.', // LIVE
  },
  how: {
    chapter: 'شلون تحجز',
    title: 'بحث، مقارنة، حجز، بدون تعقيد', // LIVE
    body: 'حدّد وجهتك، أدخل تاريخ الوصول والمغادرة، واختر عدد النزلاء. تظهر لك الفنادق المتاحة مع أسعارها الكاملة، لا رسوم تظهر في آخر الخطوة.', // LIVE
    filterLead: 'وتقدر تصفّي النتائج حسب:', // LIVE («يمكنك تصفية النتائج حسب…»)
    filters: ['التقييم', 'السعر', 'الموقع', 'نوع الإقامة'], // LIVE
    demoLabel: 'جرّب الفلاتر',
    iqd: 'د.ع',
    screenLabel: 'واجهة توضيحية',
  },
  before: {
    chapter: 'قبل الحجز',
    title: 'قرار مبني على معلومة، لا على صورة جميلة', // LIVE
    items: [
      { title: 'موقع الفندق', body: 'تعرف إن كان قريبًا من المطار، من الحرم، من المركز التجاري، أو من أي نقطة تهمك. الموقع أحيانًا يساوي ساعة نوم إضافية.' }, // LIVE
      { title: 'مقارنة الأسعار', body: 'أسعار متعددة في مكان واحد. تختار ما يناسب ميزانيتك دون الحاجة لفتح عشر نوافذ.' }, // LIVE
    ],
    marks: { airport: 'المطار', center: 'المركز' },
  },
  stays: {
    chapter: 'فئات الفنادق',
    title: 'من الاقتصادي إلى الفاخر، الخيار لك', // LIVE
    items: [
      { stars: 5, title: 'فنادق 5 نجوم', body: 'لمن يريد أن تكون الإقامة جزءًا من التجربة. خدمات كاملة، وراحة لا تساوم عليها.' }, // LIVE
      { stars: 4, title: 'فنادق 4 نجوم', body: 'التوازن الذي يبحث عنه أغلب المسافرين. مستوى ممتاز بسعر معقول.' }, // LIVE
      { stars: 3, title: 'فنادق 3 نجوم', body: 'مريحة ونظيفة وكافية. لمن همّه الوصول إلى وجهته لا الجلوس في الفندق.' }, // LIVE
      { stars: 0, title: 'الفنادق الاقتصادية', body: 'سرير مريح وحمام نظيف. خيار ذكي لرحلات قصيرة أو ميزانيات ضيّقة.' }, // LIVE
    ],
  },
  places: {
    chapter: 'الوجهات',
    title: 'من النجف إلى طوكيو، نحجز لك أينما قرّرت', // LIVE
    lead: 'اضغط على مدينة ونفتحلك المخطط على الفنادق.',
    groups: [
      { title: 'داخل العراق', cities: ['بغداد', 'أربيل', 'البصرة', 'النجف', 'كربلاء', 'السليمانية'], note: 'لكل رحلة داخلية احتياجها الخاص، سواء كانت زيارة دينية أو عمل أو سياحة داخلية.' }, // LIVE
      { title: 'دول الخليج', cities: ['دبي', 'أبوظبي', 'مسقط', 'الرياض', 'جدة', 'الكويت', 'الدوحة', 'البحرين'], note: 'وجهات مألوفة للمسافر العراقي ونغطّيها بشكل كامل.' }, // LIVE
      { title: 'تركيا وأوروبا', cities: ['إسطنبول', 'أنقرة', 'باريس', 'لندن', 'أمستردام'], note: 'سواء كانت عبورًا أو وجهة نهائية.' }, // LIVE
      { title: 'آسيا والشرق الأوسط', cities: ['كوالالمبور', 'القاهرة', 'بيروت', 'عمّان', 'طوكيو'], note: 'لكل من قرّر أن تكون وجهته هذه المرة مختلفة.' }, // LIVE
      { title: 'أمريكا وكندا', cities: [] as string[], note: 'لمن يزور عائلته أو يسافر للدراسة أو العمل، خيارات متنوعة تناسب مختلف الميزانيات والمدن.' }, // LIVE
    ],
  },
  pay: {
    chapter: 'الدفع',
    title: 'ادفع بالطريقة التي تريحك', // LIVE
    body: 'الأقساط عبر أقساطي، لأن الإقامة الجيدة لا يجب أن تنتظر.', // LIVE
    cta: 'شلون تشتغل الأقساط',
  },
  partners: { chapter: 'شركاء' },
  iraqi: {
    chapter: 'للمسافر العراقي',
    title: 'تفاصيل تهمّك وتهمّنا', // LIVE
    body: 'بعض الوجهات لها اعتبارات خاصة بالمسافر العراقي، من قرب الفندق من السفارة للمقابلات، إلى الموقع من الأماكن الدينية وأحياء مناسبة للعائلات في إسطنبول ودبي.', // LIVE
    answer: 'إن كان لديك سؤال عن أيّ وجهة، فريقنا على واتساب ويجاوبك بمعرفة لا بردّ آلي.', // LIVE
    whatsapp: 'اسأل على واتساب',
    whatsappText: 'هلا رحّال، عندي سؤال عن فندق',
    tags: ['قرب السفارة', 'الأماكن الدينية', 'أحياء للعائلات'], // from the LIVE sentence
  },
  faq: { chapter: 'أسئلة', title: 'أسئلة عن الحجز والدفع' },
  band: {
    title: 'الفندق الصح لا يصنع رحلة ممتازة وحده، لكنه يبدأها بالطريقة الصحيحة', // LIVE
    body: 'رحلتنا خطوة. خذها.', // LIVE
  },
}

export type HotelsCopy = typeof ar

const en: Localized<HotelsCopy>['en'] = {
  meta: { title: 'Hotels | Rahal', description: 'The right hotel, in the right destination, at a clear price. From Najaf to Tokyo, plan your stay and finish booking in Rahal inside SuperQi.' },
  hero: { eyebrow: 'Hotels', title: 'The right hotel, in the right destination, at a clear price', lead: 'Choosing a hotel isn’t a simple decision. It’s the difference between a trip you rest on and a trip you endure.' },
  how: {
    chapter: 'How to book', title: 'Search, compare, book. No complications', body: 'Set your destination, enter your check-in and check-out dates, and choose the number of guests. Available hotels appear with their full prices: no fees appearing at the last step.',
    filterLead: 'And you can filter results by:', filters: ['Rating', 'Price', 'Location', 'Stay type'], demoLabel: 'Try the filters', iqd: 'IQD', screenLabel: 'Illustrative screen',
  },
  before: {
    chapter: 'Before you book', title: 'A decision built on information, not a pretty photo',
    items: [
      { title: 'Hotel location', body: 'Know whether it’s near the airport, the shrine, the shopping centre or any point that matters on your trip. Location is sometimes worth an extra hour of sleep.' },
      { title: 'Price comparison', body: 'Several prices in one place. Pick what fits your budget without opening ten windows.' },
    ],
    marks: { airport: 'Airport', center: 'Centre' },
  },
  stays: {
    chapter: 'Hotel categories', title: 'From budget to luxury, the choice is yours',
    items: [
      { stars: 5, title: '5-star hotels', body: 'For those who want the stay to be part of the experience. Full service and comfort without compromise.' },
      { stars: 4, title: '4-star hotels', body: 'The balance most travellers look for. Excellent standard at a reasonable price.' },
      { stars: 3, title: '3-star hotels', body: 'Comfortable, clean and enough. For those focused on the destination, not the hotel.' },
      { stars: 0, title: 'Budget hotels', body: 'A comfortable bed and a clean bathroom. A smart choice for short trips or tight budgets.' },
    ],
  },
  places: {
    chapter: 'Destinations', title: 'From Najaf to Tokyo, we book wherever you decide', lead: 'Tap a city and we’ll open the planner on hotels.',
    groups: [
      { title: 'Inside Iraq', cities: ['Baghdad', 'Erbil', 'Basra', 'Najaf', 'Karbala', 'Sulaymaniyah'], note: 'Every domestic trip has its own needs, whether a religious visit, work or local tourism.' },
      { title: 'The Gulf', cities: ['Dubai', 'Abu Dhabi', 'Muscat', 'Riyadh', 'Jeddah', 'Kuwait', 'Doha', 'Bahrain'], note: 'Familiar destinations for Iraqi travellers, fully covered.' },
      { title: 'Türkiye and Europe', cities: ['Istanbul', 'Ankara', 'Paris', 'London', 'Amsterdam'], note: 'Whether a transit stop or the final destination.' },
      { title: 'Asia and the Middle East', cities: ['Kuala Lumpur', 'Cairo', 'Beirut', 'Amman', 'Tokyo'], note: 'For anyone who decided this time would be different.' },
      { title: 'USA and Canada', cities: [], note: 'For family visits, study or work: varied options for different budgets and cities.' },
    ],
  },
  pay: { chapter: 'Payment', title: 'Pay the way that suits you', body: 'Installments through Aqsati, because a good stay shouldn’t have to wait.', cta: 'How installments work' },
  partners: { chapter: 'Partners' },
  iraqi: {
    chapter: 'For Iraqi travellers', title: 'Details that matter to you and to us', body: 'Some destinations have special considerations for Iraqi travellers, from a hotel near the embassy for interviews to the distance from religious sites and family-friendly neighbourhoods in Istanbul and Dubai.',
    answer: 'If you have a question about any destination, our team is on WhatsApp and answers with knowledge, not an automated reply.', whatsapp: 'Ask on WhatsApp', whatsappText: 'Hi Rahal, I have a question about a hotel',
    tags: ['Near the embassy', 'Religious sites', 'Family areas'],
  },
  faq: { chapter: 'Questions', title: 'Booking and payment questions' },
  band: { title: 'The right hotel doesn’t make a great trip on its own, but it starts it the right way', body: 'Our journey is a step. Take it.' },
}

const ku: Localized<HotelsCopy>['ku'] = {
  meta: { title: 'حجزکردنی هوتێل | ڕەحاڵ', description: 'هوتێلی گونجاو، لە شوێنی دروست، بە نرخی ڕوون. لە نەجەفەوە تا تۆکیۆ، مانەوەکەت پلان بکە و لە ئەپی ڕەحاڵ تەواوی بکە.' },
  hero: { eyebrow: 'حجزکردنی هوتێل', title: 'هوتێلی گونجاو، لە شوێنی دروست، بە نرخی ڕوون', lead: 'هەڵبژاردنی هوتێل بڕیارێکی سادە نییە. جیاوازییە لە نێوان گەشتێک کە تێیدا پشوو دەدەیت و گەشتێک کە بەرگەی دەگریت.' },
  how: {
    chapter: 'چۆن حجز بکەیت', title: 'گەڕان، بەراورد، حجز، بەبێ ئاڵۆزی', body: 'شوێنەکەت دیاری بکە، بەرواری گەیشتن و ڕۆیشتن بنووسە، و ژمارەی میوانەکان هەڵبژێرە. هوتێلە بەردەستەکان لەگەڵ نرخی تەواویان بۆت دەردەکەون، هیچ کرێیەک لە هەنگاوی کۆتاییدا دەرناکەوێت.',
    filterLead: 'دەتوانیت ئەنجامەکان پاڵاوتە بکەیت بەپێی:', filters: ['هەڵسەنگاندن', 'نرخ', 'شوێن', 'جۆری مانەوە'], demoLabel: 'فلتەرەکان تاقی بکەرەوە', iqd: 'د.ع', screenLabel: 'ڕووکاری ڕوونکەرەوە',
  },
  before: {
    chapter: 'پێش حجز', title: 'بڕیارێک لەسەر زانیاری، نەک لەسەر وێنەیەکی جوان',
    items: [
      { title: 'شوێنی هوتێلەکە', body: 'دەزانیت ئایا نزیکە لە فڕۆکەخانە، لە حەرەم، لە ناوەندی بازرگانی، یان لە هەر خاڵێک کە گرنگە. شوێن هەندێک جار بە کاتژمێرێک خەوی زیاتر دەژمێردرێت.' },
      { title: 'بەراوردی نرخ', body: 'چەندین نرخ لە یەک شوێندا. ئەوە هەڵدەبژێریت کە لەگەڵ بودجەکەت دەگونجێت بەبێ ئەوەی دە پەنجەرە بکەیتەوە.' },
    ],
    marks: { airport: 'فڕۆکەخانە', center: 'ناوەند' },
  },
  stays: {
    chapter: 'پۆلەکانی هوتێل', title: 'لە ئابوورییەوە تا خۆشگوزەرانی، هەڵبژاردنەکە هی تۆیە',
    items: [
      { stars: 5, title: 'هوتێلی 5 ئەستێرە', body: 'بۆ ئەوانەی دەیانەوێت مانەوەکە بەشێک بێت لە ئەزموونەکە. خزمەتگوزاری تەواو و ئاسوودەیی بێ سازش.' },
      { stars: 4, title: 'هوتێلی 4 ئەستێرە', body: 'ئەو هاوسەنگییەی زۆربەی گەشتیاران بەدوایدا دەگەڕێن. ئاستێکی نایاب بە نرخێکی گونجاو.' },
      { stars: 3, title: 'هوتێلی 3 ئەستێرە', body: 'ئاسوودە و پاک و بەس. بۆ ئەوەی مەبەستی گەیشتنە بە شوێنەکەی نەک دانیشتن لە هوتێل.' },
      { stars: 0, title: 'هوتێلی ئابووری', body: 'جێگایەکی ئاسوودە و حەمامێکی پاک. هەڵبژاردنێکی زیرەکانە بۆ گەشتی کورت یان بودجەی تەسک.' },
    ],
  },
  places: {
    chapter: 'شوێنەکان', title: 'لە نەجەفەوە تا تۆکیۆ، بۆت حجز دەکەین لە هەر شوێنێک بڕیارت دا', lead: 'لەسەر شارێک دابگرە و پلانەکەت لەسەر هوتێل بۆ دەکەینەوە.',
    groups: [
      { title: 'ناو عێراق', cities: ['بەغدا', 'هەولێر', 'بەسرە', 'نەجەف', 'کەربەلا', 'سلێمانی'], note: 'هەر گەشتێکی ناوخۆیی پێداویستی خۆی هەیە، جا سەردانی ئایینی بێت یان کار یان گەشتی ناوخۆیی.' },
      { title: 'وڵاتانی کەنداو', cities: ['دوبەی', 'ئەبووزەبی', 'مەسقەت', 'ڕیاز', 'جیددە', 'کوەیت', 'دۆحە', 'بەحرەین'], note: 'شوێنی ناسراو بۆ گەشتیاری عێراقی و بە تەواوی دایاندەپۆشین.' },
      { title: 'تورکیا و ئەورووپا', cities: ['ئەستەنبووڵ', 'ئەنقەرە', 'پاریس', 'لەندەن', 'ئەمستەردام'], note: 'جا تێپەڕبوون بێت یان شوێنی کۆتایی.' },
      { title: 'ئاسیا و ڕۆژهەڵاتی ناوەڕاست', cities: ['کوالالمپور', 'قاهیرە', 'بەیروت', 'عەمان', 'تۆکیۆ'], note: 'بۆ هەرکەسێک بڕیاری دا ئەم جارە شوێنەکەی جیاواز بێت.' },
      { title: 'ئەمریکا و کەنەدا', cities: [], note: 'بۆ ئەوانەی سەردانی خێزانەکەیان دەکەن یان بۆ خوێندن و کار دەڕۆن، هەڵبژاردنی جۆراوجۆر.' },
    ],
  },
  pay: { chapter: 'پارەدان', title: 'بەو شێوەیە پارە بدە کە بۆت ئاسانە', body: 'قیست لە ڕێگەی ئەقساتی، چونکە مانەوەی باش نابێت چاوەڕێ بکات.', cta: 'قیست چۆن کار دەکات' },
  partners: { chapter: 'هاوبەشەکان' },
  iraqi: {
    chapter: 'بۆ گەشتیاری عێراقی', title: 'وردەکارییەک کە گرنگە بۆ تۆ و بۆ ئێمە', body: 'هەندێک شوێن ڕەچاوکردنی تایبەتیان هەیە بۆ گەشتیاری عێراقی، لە نزیکی هوتێلەکە لە باڵیۆزخانە بۆ چاوپێکەوتنەکان، تا شوێن لە شوێنە ئایینییەکان و گەڕەکی گونجاو بۆ خێزان لە ئەستەنبووڵ و دوبەی.',
    answer: 'ئەگەر پرسیارت لەسەر هەر شوێنێک هەیە، تیمەکەمان لە واتساپدایە و بە زانیاری وەڵامت دەداتەوە نەک بە وەڵامێکی خۆکار.', whatsapp: 'لە واتساپ بپرسە', whatsappText: 'سڵاو ڕەحاڵ، پرسیارێکم هەیە دەربارەی هوتێلێک',
    tags: ['نزیک باڵیۆزخانە', 'شوێنە ئایینییەکان', 'گەڕەکی خێزان'],
  },
  faq: { chapter: 'پرسیارەکان', title: 'پرسیارەکان دەربارەی حجز و پارەدان' },
  band: { title: 'هوتێلی دروست بە تەنها گەشتێکی نایاب دروست ناکات، بەڵام بە شێوەی دروست دەستی پێدەکات', body: 'گەشتەکەمان هەنگاوێکە. هەڵیبگرە.' },
}

export const hotelsPage: Localized<HotelsCopy> = { ar, en, ku }
