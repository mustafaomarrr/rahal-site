/**
 * Footer words (src/components/astro/Footer.astro). Links and their order are in src/data/footer.ts.
 * Arabic and English follow the live rahal.net wording where it exists; Kurdish is a DRAFT for team review.
 */
import { bookingsName } from '../../data/bookings-name'
import type { Localized } from '../../lib/i18n'
import type { FooterColumn, FooterLabel } from '../../data/footer'

export interface FooterCopy {
  columns: Record<FooterColumn['id'], string>
  links: Record<FooterLabel, string>
  app: { title: string; lead: string; get: string; appStore: string; googlePlay: string; soon: string }
  pay: string
  language: string
  legal: string
  follow: string
}

const ar: FooterCopy = {
  columns: { book: 'احجز', esim: 'eSIM', help: 'المساعدة', company: 'الشركة' },
  links: {
    flights: 'طيران', hotels: 'فنادق', visa: 'التأشيرات', instalments: 'الدفع بالأقساط', offers: 'العروض', guide: 'دليل السفر', explore: 'استكشف كل الوجهات',
    esimPlans: 'باقات eSIM', esimBuy: 'اشترِ eSIM حسب البلد', esimCountries: 'البلدان المشمولة', esimCheck: 'تأكد إذا تلفونك يدعم eSIM',
    aqsati: 'أقساطي: شلون يشتغل', paymentMethods: 'طرق الدفع والأمان', whyRahal: 'ليش تحجز ويا رحّال', help: 'مركز المساعدة', contact: 'تواصل معنا', bookings: bookingsName.ar, travellers: 'المسافرين المحفوظين', facts: 'رحّال بأرقام', app: 'التطبيق',
    about: 'من نحن', maktab: 'مكتب رحّال', careers: 'الوظائف', blog: 'المدونة',
    privacy: 'سياسة الخصوصية', sitemap: 'خريطة الموقع',
  },
  app: { title: 'رحّال داخل تطبيق SuperQi', lead: 'احجز وادفع وفعّل الـ eSIM من نفس التطبيق.', get: 'حمّل SuperQi من', appStore: 'App Store', googlePlay: 'Google Play', soon: 'الرابط قريبًا' },
  pay: 'طرق الدفع',
  language: 'اللغة',
  legal: 'روابط قانونية',
  follow: 'تابعنا',
}

const en: FooterCopy = {
  columns: { book: 'Book', esim: 'eSIM', help: 'Help', company: 'Company' },
  links: {
    flights: 'Flights', hotels: 'Hotels', visa: 'Visas', instalments: 'Pay in instalments', offers: 'Offers', guide: 'Travel guide', explore: 'Explore everywhere',
    esimPlans: 'eSIM plans', esimBuy: 'Buy an eSIM by country', esimCountries: 'Countries covered', esimCheck: 'Check if your phone supports eSIM',
    aqsati: 'How Aqsati works', paymentMethods: 'Payment methods and security', whyRahal: 'Why book with Rahal', help: 'Help centre', contact: 'Contact us', bookings: bookingsName.en, travellers: 'Saved travellers', facts: 'Rahal in numbers', app: 'The app',
    about: 'About us', maktab: 'Maktab Rahal', careers: 'Careers', blog: 'Blog',
    privacy: 'Privacy policy', sitemap: 'Sitemap',
  },
  app: { title: 'Rahal lives inside the SuperQi app', lead: 'Book, pay and set up your eSIM in one app.', get: 'Get SuperQi on', appStore: 'App Store', googlePlay: 'Google Play', soon: 'Link coming soon' },
  pay: 'Ways to pay',
  language: 'Language',
  legal: 'Legal',
  follow: 'Follow us',
}

/* DRAFT SORANI – needs review by the Rahal team. */
const ku: FooterCopy = {
  columns: { book: 'حجز', esim: 'eSIM', help: 'یارمەتی', company: 'کۆمپانیا' },
  links: {
    flights: 'فڕین', hotels: 'هوتێل', visa: 'ڤیزا', instalments: 'پارەدان بە قیست', offers: 'ئۆفەرەکان', guide: 'ڕێبەری گەشت', explore: 'هەموو شوێنەکان بگەڕێ',
    esimPlans: 'پاکێجەکانی eSIM', esimBuy: 'eSIM بەپێی وڵات بکڕە', esimCountries: 'وڵاتە داپۆشراوەکان', esimCheck: 'بزانە مۆبایلەکەت eSIM پشتگیری دەکات',
    aqsati: 'ئەقساتی چۆن کار دەکات', paymentMethods: 'ڕێگاکانی پارەدان و پاراستن', whyRahal: 'بۆچی لەگەڵ ڕەحاڵ حجز بکەیت', help: 'ناوەندی یارمەتی', contact: 'پەیوەندیمان پێوە بکە', bookings: bookingsName.ku, travellers: 'گەشتیارە پاشەکەوتکراوەکان', facts: 'ڕەحاڵ بە ژمارە', app: 'ئەپەکە',
    about: 'دەربارەمان', maktab: 'مەکتەبی ڕەحاڵ', careers: 'هەلی کار', blog: 'بلۆگ',
    privacy: 'سیاسەتی تایبەتمەندی', sitemap: 'نەخشەی ماڵپەڕ',
  },
  app: { title: 'ڕەحاڵ لەناو ئەپی SuperQi ـدایە', lead: 'حجز بکە، پارە بدە و eSIM ـەکەت لە یەک ئەپدا دابمەزرێنە.', get: 'SuperQi دابەزێنە لە', appStore: 'App Store', googlePlay: 'Google Play', soon: 'بەستەرەکە بەم زووانە' },
  pay: 'ڕێگاکانی پارەدان',
  language: 'زمان',
  legal: 'یاسایی',
  follow: 'فۆڵۆمان بکە',
}

export const footer: Localized<FooterCopy> = { ar, en, ku }
