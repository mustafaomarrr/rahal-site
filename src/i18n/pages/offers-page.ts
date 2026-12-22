/**
 * /offers page copy (Dec 18 2026). NEW MICROCOPY – review. Kurdish is a draft for the Rahal team to check.
 * Offer titles, codes and terms come from src/data/offers.ts; words reused from the old offers pages
 * (code, copy, copied, service names) stay in editorial.ts.
 */
import type { Localized } from '../../lib/i18n'

interface OffersPageCopy {
  meta: { title: string; description: string }
  title: string
  lead: string
  filterLabel: string
  all: string
  /** '{n}' = how many offers are showing. */
  showing: string
  validUntil: string
  validFrom: string
  validRange: string
  terms: string
  termsArabic: string
  termsSoon: string
  details: string
  empty: string
  emptyAll: string
  past: string
  pastLine: string
  how: { title: string; steps: string[] }
}

const ar: OffersPageCopy = {
  meta: {
    title: 'عروض رحّال وأكواد الخصم',
    description: 'كل العروض وأكواد الخصم الساريّة هسه على الطيران والفنادق وeSIM من رحّال، بمكان واحد. انسخ الكود وحطه بخطوة الدفع.',
  },
  title: 'العروض وأكواد الخصم',
  lead: 'كل العروض الساريّة بمكان واحد. انسخ الكود وحطه بخطوة الدفع.',
  filterLabel: 'نوع العرض',
  all: 'الكل',
  showing: 'العروض الظاهرة: {n}',
  validUntil: 'ساري لحد {date}',
  validFrom: 'يبدي من {date}',
  validRange: 'من {from} لحد {to}',
  terms: 'الشروط',
  termsArabic: 'الشروط مكتوبة بالعربي',
  termsSoon: 'نص مؤقت: الشروط توصل من فريق رحّال.',
  details: 'تفاصيل العرض',
  empty: 'ماكو عروض على هذا النوع هسه.',
  emptyAll: 'ماكو عروض ساريّة هسه.',
  past: 'العروض اللي انتهت',
  pastLine: 'العروض تختفي من هنا لمن ينتهي وقتها.',
  how: {
    title: 'شلون تستخدم الكود',
    steps: ['انسخ الكود من العرض.', 'اختار الخدمة واحجز.', 'حط الكود بخطوة الدفع.'],
  },
}

const en: OffersPageCopy = {
  meta: {
    title: 'Rahal offers and promo codes',
    description: 'Every Rahal offer and promo code running now on flights, hotels and eSIM, in one place. Copy the code and add it at checkout.',
  },
  title: 'Offers and promo codes',
  lead: 'Every running offer in one place. Copy the code and add it at checkout.',
  filterLabel: 'Offer type',
  all: 'All',
  showing: 'Offers showing: {n}',
  validUntil: 'Valid until {date}',
  validFrom: 'Starts {date}',
  validRange: '{from} to {to}',
  terms: 'Terms',
  termsArabic: 'Terms are in Arabic',
  termsSoon: 'Placeholder: terms will come from the Rahal team.',
  details: 'Offer details',
  empty: 'No offers of this type right now.',
  emptyAll: 'No offers running right now.',
  past: 'Past offers',
  pastLine: 'Offers leave this page when they end.',
  how: {
    title: 'How to use a code',
    steps: ['Copy the code from the offer.', 'Pick the service and book.', 'Add the code at checkout.'],
  },
}

// Kurdish (Sorani): DRAFT, review with the Rahal team.
const ku: OffersPageCopy = {
  meta: {
    title: 'ئۆفەر و کۆدی داشکاندنی ڕەحاڵ',
    description: 'هەموو ئۆفەر و کۆدە داشکاندنەکانی ئێستای ڕەحاڵ بۆ فڕین، هوتێل و eSIM، لە یەک شوێندا. کۆدەکە کۆپی بکە و لە هەنگاوی پارەدان دایبنێ.',
  },
  title: 'ئۆفەر و کۆدی داشکاندن',
  lead: 'هەموو ئۆفەرە کاراکان لە یەک شوێندا. کۆدەکە کۆپی بکە و لە هەنگاوی پارەدان دایبنێ.',
  filterLabel: 'جۆری ئۆفەر',
  all: 'هەمووی',
  showing: 'ئۆفەرە پیشاندراوەکان: {n}',
  validUntil: 'کارایە تا {date}',
  validFrom: 'دەست پێدەکات لە {date}',
  validRange: 'لە {from} تا {to}',
  terms: 'مەرجەکان',
  termsArabic: 'مەرجەکان بە عەرەبین',
  termsSoon: 'دەقی کاتی: مەرجەکان لە تیمی ڕەحاڵەوە دێن.',
  details: 'وردەکاری ئۆفەر',
  empty: 'ئێستا هیچ ئۆفەرێک لەم جۆرە نییە.',
  emptyAll: 'ئێستا هیچ ئۆفەرێکی کارا نییە.',
  past: 'ئۆفەرە تەواوبووەکان',
  pastLine: 'ئۆفەرەکان کە کاتیان تەواو بوو لێرە لادەبرێن.',
  how: {
    title: 'چۆن کۆدەکە بەکاربهێنیت',
    steps: ['کۆدەکە لە ئۆفەرەکە کۆپی بکە.', 'خزمەتگوزارییەکە هەڵبژێرە و حجز بکە.', 'کۆدەکە لە هەنگاوی پارەدان دابنێ.'],
  },
}

export const offersPage: Localized<OffersPageCopy> = { ar, en, ku }
