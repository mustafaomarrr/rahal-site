/**
 * /services hub copy (v4 layout, Dec 17 2026; design phase). Service names and the lead come from
 * src/i18n/ui.ts (LIVE nav); the "how it works" steps come from home-layout.ts. NEW MICROCOPY – review.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: { title: 'خدماتنا | رحّال', description: 'طيران، فنادق، eSIM، وتأشيرات. كل سفرتك من العراق بمكان واحد.' },
  hero: { title: 'كل سفرتك بمكان واحد' },
  list: {
    title: 'شنو تحتاج لسفرتك؟',
    lines: {
      flights: 'دوّر على رحلات من مطارات العراق وقارن الخيارات.',
      hotels: 'فنادق من الاقتصادي إلى الفاخر، بأسعار واضحة.',
      esim: 'باقات إنترنت لأكثر من 190 دولة، تدفعها بالدينار.', // 190: LIVE stat
      visa: 'شنو تحتاج حتى تدخل كل بلد بالجواز العراقي: الخطوات، الكلفة والأوراق.', // LIVE-ART facts
    },
  },
  help: { title: 'عندك سؤال؟', lead: 'تلقى الأجوبة بمركز المساعدة، أو تواصل ويا فريقنا.', faq: 'مركز المساعدة', contact: 'تواصل ويانا' },
  image: 'صورة',
}

export type ServicesCopy = typeof ar

export const servicesPage: Localized<ServicesCopy> = {
  ar,
  en: {
    meta: { title: 'Services | Rahal', description: 'Flights, hotels, eSIM, and visas. Your whole trip from Iraq in one place.' },
    hero: { title: 'Your whole trip in one place' },
    list: {
      title: 'What do you need for your trip?',
      lines: {
        flights: 'Search flights from Iraq’s airports and compare options.',
        hotels: 'Hotels from budget to luxury, at clear prices.',
        esim: 'Data bundles for 190+ countries, paid in dinars.',
        visa: 'What you need to enter each country on an Iraqi passport: the steps, the cost and the documents.',
      },
    },
    help: { title: 'Have a question?', lead: 'Find answers in the help centre, or talk to our team.', faq: 'Help centre', contact: 'Contact us' },
    image: 'Image',
  },
  ku: {
    meta: { title: 'خزمەتگوزارییەکانمان | ڕەحاڵ', description: 'فڕۆکە، هوتێل، eSIM، و پارەدان بە تەواوی یان بە قیست. هەموو گەشتەکەت لە عێراقەوە لە یەک شوێن.' },
    hero: { title: 'هەموو گەشتەکەت لە یەک شوێن' },
    list: {
      title: 'چیت پێویستە بۆ گەشتەکەت؟',
      lines: {
        flights: 'لە فڕۆکەخانەکانی عێراقەوە بەدوای گەشت بگەڕێ و بەراوردی بکە.',
        hotels: 'هوتێل لە ئابوورییەوە تا خۆشگوزەرانی، بە نرخی ڕوون.',
        esim: 'پاکێجی ئینتەرنێت بۆ زیاتر لە 190 وڵات، بە دینار.',
        visa: 'بۆ چوونە ناو هەر وڵاتێک بە پاسپۆرتی عێراقی پێویستت بە چییە: هەنگاوەکان، تێچوون و بەڵگەنامەکان.',
      },
    },
    help: { title: 'پرسیارت هەیە؟', lead: 'وەڵامەکان لە ناوەندی یارمەتی بدۆزەوە، یان لەگەڵ تیمەکەمان قسە بکە.', faq: 'ناوەندی یارمەتی', contact: 'پەیوەندیمان پێوە بکە' },
    image: 'وێنە',
  },
}
