/**
 * /services/hotels copy (v4 layout, Dec 17 2026; design phase). LIVE = rahal.net/services/hotels body
 * (live API servicePages.hotels); ar and ku match each other, en translates the live ar page (Q30).
 * Hotel counts are not shown until confirmed (Q9). Hotel cards, ratings and prices are placeholders.
 * City names come from src/i18n/pages/home-finder.ts (the shared search). Everything else = NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'حجز فنادق | رحّال', description: 'الفندق المناسب، في الوجهة الصحيحة، بالسعر الواضح. من النجف إلى طوكيو، دوّر على إقامتك وادفع كاش أو بالأقساط.' },
  hero: {
    title: 'الفندق المناسب، في الوجهة الصحيحة، بالسعر الواضح', // LIVE
    lead: 'اختيار الفندق ليس قرارًا بسيطًا. هو الفرق بين رحلة تستريح فيها ورحلة تتحمّلها.', // LIVE
  },
  places: {
    title: 'من النجف إلى طوكيو، نحجز لك أينما قرّرت', // LIVE
    lead: 'اختار مدينة وشوف الفنادق المتاحة.',
  },
  hotels: { title: 'فنادق مختارة', lead: 'إقامات مريحة بأسعار واضحة.' },
  why: {
    title: 'قرار مبني على معلومة، لا على صورة جميلة', // LIVE
    items: [
      { title: 'موقع الفندق', body: 'تعرف إن كان قريبًا من المطار، من الحرم، من المركز التجاري، أو من أي نقطة تهمك.' }, // LIVE (shortened)
      { title: 'مقارنة الأسعار', body: 'أسعار متعددة في مكان واحد. تختار ما يناسب ميزانيتك دون الحاجة لفتح عشر نوافذ.' }, // LIVE
      { title: 'من الاقتصادي إلى الفاخر', body: 'فنادق 5 و4 و3 نجوم، وفنادق اقتصادية للرحلات القصيرة.' }, // LIVE title (shortened) + NEW line
      { title: 'تفاصيل تهمّك وتهمّنا', body: 'من قرب الفندق من السفارة للمقابلات، إلى الأماكن الدينية وأحياء مناسبة للعائلات.' }, // LIVE (shortened)
    ],
  },
  pay: {
    title: 'ادفع بالطريقة التي تريحك', // LIVE
    body: 'الأقساط عبر أقساطي، لأن الإقامة الجيدة لا يجب أن تنتظر.', // LIVE
    cta: 'شلون تشتغل الأقساط',
  },
  faq: { title: 'أسئلة عن الحجز والدفع', help: 'كل الأسئلة' },
  ph: { title: 'اسم الفندق', line: 'المدينة', price: 'السعر لليلة', image: 'صورة', save: 'احفظ' },
  arrows: { prev: 'السابق', next: 'التالي' },
}

export type HotelsCopy = typeof ar

const en: Localized<HotelsCopy>['en'] = {
  meta: { title: 'Hotels | Rahal', description: 'The right hotel, in the right destination, at a clear price. From Najaf to Tokyo, search your stay and pay in full or in instalments.' },
  hero: { title: 'The right hotel, in the right destination, at a clear price', lead: 'Choosing a hotel isn’t a simple decision. It’s the difference between a trip you rest on and a trip you endure.' },
  places: { title: 'From Najaf to Tokyo, we book wherever you decide', lead: 'Pick a city and see available hotels.' },
  hotels: { title: 'Picked hotels', lead: 'Comfortable stays at clear prices.' },
  why: {
    title: 'A decision built on information, not a pretty picture',
    items: [
      { title: 'Hotel location', body: 'Know whether it’s near the airport, the shrine, the shopping centre or any point that matters to you.' },
      { title: 'Price comparison', body: 'Several prices in one place. Pick what fits your budget without opening ten windows.' },
      { title: 'From budget to luxury', body: '5, 4 and 3-star hotels, and budget stays for short trips.' },
      { title: 'Details that matter', body: 'From a hotel near the embassy for interviews to religious sites and family-friendly neighbourhoods.' },
    ],
  },
  pay: { title: 'Pay the way that suits you', body: 'Instalments through Aqsati, because a good stay shouldn’t have to wait.', cta: 'How instalments work' },
  faq: { title: 'Booking and payment questions', help: 'All questions' },
  ph: { title: 'Hotel name', line: 'City', price: 'Price per night', image: 'Image', save: 'Save' },
  arrows: { prev: 'Previous', next: 'Next' },
}

const ku: Localized<HotelsCopy>['ku'] = {
  meta: { title: 'حجزکردنی هوتێل | ڕەحاڵ', description: 'هوتێلی گونجاو، لە شوێنی دروست، بە نرخی ڕوون. لە نەجەفەوە تا تۆکیۆ، بەدوای مانەوەکەت بگەڕێ و بە نەقد یان بە قیست پارە بدە.' },
  hero: { title: 'هوتێلی گونجاو، لە شوێنی دروست، بە نرخی ڕوون', lead: 'هەڵبژاردنی هوتێل بڕیارێکی سادە نییە. جیاوازییە لە نێوان گەشتێک کە تێیدا پشوو دەدەیت و گەشتێک کە بەرگەی دەگریت.' },
  places: { title: 'لە نەجەفەوە تا تۆکیۆ، لە هەر شوێنێک بڕیار بدەیت بۆت حجز دەکەین', lead: 'شارێک هەڵبژێرە و هوتێلە بەردەستەکان ببینە.' },
  hotels: { title: 'هوتێلی هەڵبژێردراو', lead: 'مانەوەی ئاسوودە بە نرخی ڕوون.' },
  why: {
    title: 'بڕیارێک لەسەر زانیاری، نەک لەسەر وێنەیەکی جوان',
    items: [
      { title: 'شوێنی هوتێلەکە', body: 'دەزانیت ئایا نزیکە لە فڕۆکەخانە، لە حەرەم، لە ناوەندی بازرگانی، یان لە هەر خاڵێک کە گرنگە.' },
      { title: 'بەراوردی نرخ', body: 'چەندین نرخ لە یەک شوێندا. ئەوە هەڵدەبژێریت کە لەگەڵ بودجەکەت دەگونجێت بەبێ ئەوەی دە پەنجەرە بکەیتەوە.' },
      { title: 'لە ئابوورییەوە تا خۆشگوزەرانی', body: 'هوتێلی 5 و 4 و 3 ئەستێرە، و مانەوەی ئابووری بۆ گەشتی کورت.' },
      { title: 'وردەکاری گرنگ', body: 'لە نزیکی هوتێلەکە لە باڵیۆزخانە بۆ چاوپێکەوتن، تا شوێنە ئایینییەکان و گەڕەکی گونجاو بۆ خێزان.' },
    ],
  },
  pay: { title: 'بەو شێوەیە پارە بدە کە بۆت ئاسانە', body: 'قیست لە ڕێگەی ئەقساتی، چونکە مانەوەی باش نابێت چاوەڕێ بکات.', cta: 'قیست چۆن کار دەکات' },
  faq: { title: 'پرسیارەکان دەربارەی حجز و پارەدان', help: 'هەموو پرسیارەکان' },
  ph: { title: 'ناوی هوتێل', line: 'شار', price: 'نرخی شەوێک', image: 'وێنە', save: 'پاشەکەوت' },
  arrows: { prev: 'پێشوو', next: 'دواتر' },
}

export const hotelsPage: Localized<HotelsCopy> = { ar, en, ku }
