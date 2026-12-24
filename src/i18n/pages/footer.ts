/**
 * Footer words (src/components/astro/Footer.astro). Links and their order are in src/data/footer.ts.
 * Arabic and English follow the live rahal.net wording where it exists; Kurdish is a DRAFT for team review.
 */
import { bookingsName } from '../../data/bookings-name'
import type { Localized } from '../../lib/i18n'
import type { FooterLabel } from '../../data/footer'

export interface FooterCopy {
  links: Record<FooterLabel, string>
  /** The company's name for the last line, from the copyright line on rahal.net. */
  rights: string
  follow: string
}

const ar: FooterCopy = {
  links: {
    flights: 'طيران', hotels: 'فنادق', visa: 'التأشيرات', instalments: 'الدفع بالأقساط', offers: 'العروض', guide: 'دليل السفر', explore: 'استكشف كل الوجهات',
    esimPlans: 'باقات eSIM', esimBuy: 'اشترِ eSIM حسب البلد', esimCountries: 'البلدان المشمولة', esimCheck: 'تأكد إذا تلفونك يدعم eSIM',
    aqsati: 'أقساطي: شلون يشتغل', paymentMethods: 'طرق الدفع والأمان', whyRahal: 'ليش تحجز ويا رحّال', help: 'مركز المساعدة', contact: 'تواصل معنا', bookings: bookingsName.ar, travellers: 'المسافرين المحفوظين', facts: 'رحّال بأرقام', app: 'رحّال بـ SuperQi',
    about: 'من نحن', maktab: 'مكتب رحّال', careers: 'الوظائف', blog: 'المدونة',
    privacy: 'سياسة الخصوصية', sitemap: 'خريطة الموقع',
  },
  rights: '© 2026 رحّال للسياحة والسفر',
  follow: 'تابعنا',
}

const en: FooterCopy = {
  links: {
    flights: 'Flights', hotels: 'Hotels', visa: 'Visas', instalments: 'Pay in instalments', offers: 'Offers', guide: 'Travel guide', explore: 'Explore everywhere',
    esimPlans: 'eSIM plans', esimBuy: 'Buy an eSIM by country', esimCountries: 'Countries covered', esimCheck: 'Check if your phone supports eSIM',
    aqsati: 'How Aqsati works', paymentMethods: 'Payment methods and security', whyRahal: 'Why book with Rahal', help: 'Help centre', contact: 'Contact us', bookings: bookingsName.en, travellers: 'Saved travellers', facts: 'Rahal in numbers', app: 'Rahal in SuperQi',
    about: 'About us', maktab: 'Maktab Rahal', careers: 'Careers', blog: 'Blog',
    privacy: 'Privacy policy', sitemap: 'Sitemap',
  },
  rights: '© 2026 Rahal Tourism & Travel',
  follow: 'Follow us',
}

/* DRAFT SORANI – needs review by the Rahal team. */
const ku: FooterCopy = {
  links: {
    flights: 'فڕین', hotels: 'هوتێل', visa: 'ڤیزا', instalments: 'پارەدان بە قیست', offers: 'ئۆفەرەکان', guide: 'ڕێبەری گەشت', explore: 'هەموو شوێنەکان بگەڕێ',
    esimPlans: 'پاکێجەکانی eSIM', esimBuy: 'eSIM بەپێی وڵات بکڕە', esimCountries: 'وڵاتە داپۆشراوەکان', esimCheck: 'بزانە مۆبایلەکەت eSIM پشتگیری دەکات',
    aqsati: 'ئەقساتی چۆن کار دەکات', paymentMethods: 'ڕێگاکانی پارەدان و پاراستن', whyRahal: 'بۆچی لەگەڵ ڕەحاڵ حجز بکەیت', help: 'ناوەندی یارمەتی', contact: 'پەیوەندیمان پێوە بکە', bookings: bookingsName.ku, travellers: 'گەشتیارە پاشەکەوتکراوەکان', facts: 'ڕەحاڵ بە ژمارە', app: 'ڕەحاڵ لە SuperQi',
    about: 'دەربارەمان', maktab: 'مەکتەبی ڕەحاڵ', careers: 'هەلی کار', blog: 'بلۆگ',
    privacy: 'سیاسەتی تایبەتمەندی', sitemap: 'نەخشەی ماڵپەڕ',
  },
  rights: '© 2026 ڕەحاڵ بۆ گەشت و گوزار',
  follow: 'فۆڵۆمان بکە',
}

export const footer: Localized<FooterCopy> = { ar, en, ku }
