/**
 * Copy for the trust pages: /aqsati, /payment-methods and /why-rahal (Dec 18 2026).
 * Only headings, labels and short connecting lines live here (NEW MICROCOPY – review). Every fact on those pages
 * (terms, who qualifies, methods, security, pillars, numbers, support) is read from copy that already lives on the
 * site: src/i18n/pages/payments.ts (live instalments article), account.ts (checkout methods), company.ts (about,
 * app), home-layout.ts (numbers) and src/data/faq.json (live payment FAQ).
 * ku: draft, needs review by a Sorani speaker.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  nav: { aqsati: 'أقساطي: شلون يشتغل', paymentMethods: 'طرق الدفع والأمان', whyRahal: 'ليش تحجز ويا رحّال' },
  newTab: 'تنفتح بصفحة جديدة',
  aqsati: {
    meta: { title: 'أقساطي: قسّط حجزك بدون فوائد | رحّال', description: 'شلون تقسّط حجز الطيران والفنادق ويا رحّال: منو المشمولين، 3 أو 5 أو 10 أشهر بدون فوائد، حاسبة الدفعات، وسياسة الإلغاء.' },
    crumb: 'أقساطي',
    toCalc: 'احسب أقساطك',
    toWho: 'منو المشمولين؟',
    whyTitle: 'ليش أقساطي؟',
    calc: {
      title: 'احسب أقساطك',
      lead: 'اكتب مبلغ الحجز واختار عدد الأشهر، وشوف شلون تتوزع الدفعات.',
      amount: 'مبلغ الحجز',
      months: 'عدد الأشهر',
      monthly: 'تقريباً بالشهر',
      schedule: 'جدول الدفعات',
      payment: 'الدفعة {n}',
      total: 'المجموع',
      example: 'هذا مثال حتى تشوف شلون تتوزع الدفعات، مو سعر ولا عرض. المبالغ الحقيقية تطلعلك بصفحة الدفع.',
      rounding: 'كل دفعة مقرّبة لأقرب 250 دينار، والدفعة الأخيرة تكمّل الباقي.',
      invalid: 'اكتب مبلغ بالأرقام، مثلاً 1500000.',
      tooBig: 'المبلغ أكبر من اللازم. جرّب مبلغ أصغر.',
    },
    questionsTitle: 'أسئلة عن الأقساط',
    payMethods: 'كل طرق الدفع',
  },
  pay: {
    meta: { title: 'طرق الدفع والأمان | رحّال', description: 'شلون تدفع ويا رحّال بالدينار العراقي: بكي كارد أو محفظة Qi من داخل SuperQi، المبلغ كامل أو بأقساطي، وشلون نحمي معلوماتك ودفعاتك.' },
    crumb: 'طرق الدفع والأمان',
    title: 'طرق الدفع والأمان',
    lead: 'كل طرق الدفع بمكان واحد، وشلون نحافظ على معلوماتك ودفعاتك.',
    methodsTitle: 'طرق الدفع',
    aqsatiMore: 'شلون تشتغل أقساطي',
    securityTitle: 'دفعاتك ومعلوماتك بأمان',
    refundsTitle: 'استرجاع المبلغ',
    questionsTitle: 'أسئلة عن الدفع',
    help: 'عندك سؤال عن دفعة؟ تواصل ويانا',
  },
  why: {
    meta: { title: 'ليش تحجز ويا رحّال | رحّال', description: 'وكيل معتمد من IATA وجزء من منظومة SuperQi: طيران وفنادق وeSIM بمكان واحد، دفع بالدينار العراقي أو بالأقساط، ودعم على واتساب.' },
    crumb: 'ليش رحّال',
    title: 'ليش تحجز ويا رحّال؟',
    proofTitle: 'رحّال بالأرقام',
    supportTitle: 'وياك طول السفرة',
    servicesTitle: 'كل سفرتك بمكان واحد',
    contactTitle: 'تحتاج مساعدة؟',
  },
}

export type TrustPagesCopy = typeof ar

const en: Localized<TrustPagesCopy>['en'] = {
  nav: { aqsati: 'How Aqsati works', paymentMethods: 'Payment methods and security', whyRahal: 'Why book with Rahal' },
  newTab: 'opens in a new tab',
  aqsati: {
    meta: { title: 'Aqsati: interest-free instalments | Rahal', description: 'How to split flight and hotel bookings with Rahal: who qualifies, 3, 5 or 10 months with no interest, a payment calculator and the cancellation policy.' },
    crumb: 'Aqsati',
    toCalc: 'Work out your payments',
    toWho: 'Who qualifies?',
    whyTitle: 'Why Aqsati?',
    calc: {
      title: 'Work out your payments',
      lead: 'Type the booking amount and pick the months to see how the payments split.',
      amount: 'Booking amount',
      months: 'Months',
      monthly: 'About a month',
      schedule: 'Payment schedule',
      payment: 'Payment {n}',
      total: 'Total',
      example: 'This is an example to show how the payments split, not a price or an offer. Your real amounts show at checkout.',
      rounding: 'Each payment is rounded up to the nearest 250 IQD, and the last one covers what is left.',
      invalid: 'Type the amount in numbers, for example 1500000.',
      tooBig: 'That amount is too large. Try a smaller one.',
    },
    questionsTitle: 'Questions about instalments',
    payMethods: 'All payment methods',
  },
  pay: {
    meta: { title: 'Payment methods and security | Rahal', description: 'How to pay Rahal in Iraqi dinars: with a Qi Card or Qi wallet inside SuperQi, in full or in Aqsati instalments, and how your details and payments are kept safe.' },
    crumb: 'Payment methods and security',
    title: 'Payment methods and security',
    lead: 'Every way to pay in one place, and how your details and payments are kept safe.',
    methodsTitle: 'Ways to pay',
    aqsatiMore: 'How Aqsati works',
    securityTitle: 'Your payments and details are safe',
    refundsTitle: 'Refunds',
    questionsTitle: 'Payment questions',
    help: 'A question about a payment? Contact us',
  },
  why: {
    meta: { title: 'Why book with Rahal | Rahal', description: 'An IATA accredited agent inside SuperQi: flights, hotels and eSIM in one place, paying in Iraqi dinars or in instalments, and support on WhatsApp.' },
    crumb: 'Why Rahal',
    title: 'Why book with Rahal?',
    proofTitle: 'Rahal in numbers',
    supportTitle: 'With you for the whole trip',
    servicesTitle: 'Your whole trip in one place',
    contactTitle: 'Need help?',
  },
}

const ku: Localized<TrustPagesCopy>['ku'] = {
  nav: { aqsati: 'ئەقساتی چۆن کار دەکات', paymentMethods: 'ڕێگاکانی پارەدان و پاراستن', whyRahal: 'بۆچی لەگەڵ ڕەحاڵ حجز بکەیت' },
  newTab: 'لە پەڕەیەکی نوێدا دەکرێتەوە',
  aqsati: {
    meta: { title: 'ئەقساتی: قیستی بێ سوود | ڕەحاڵ', description: 'چۆن حجزی فڕۆکە و هوتێل لەگەڵ ڕەحاڵ بە قیست بدەیت: کێ دەگرێتەوە، 3 یان 5 یان 10 مانگ بێ سوود، ژمێرەری پارەدان و سیاسەتی هەڵوەشاندنەوە.' },
    crumb: 'ئەقساتی',
    toCalc: 'قیستەکانت بژمێرە',
    toWho: 'کێ دەگرێتەوە؟',
    whyTitle: 'بۆچی ئەقساتی؟',
    calc: {
      title: 'قیستەکانت بژمێرە',
      lead: 'بڕی حجزەکە بنووسە و ژمارەی مانگەکان هەڵبژێرە، بزانە پارەدانەکان چۆن دابەش دەبن.',
      amount: 'بڕی حجز',
      months: 'ژمارەی مانگ',
      monthly: 'نزیکەی لە مانگێکدا',
      schedule: 'خشتەی پارەدان',
      payment: 'پارەدانی {n}',
      total: 'کۆی گشتی',
      example: 'ئەمە نموونەیەکە بۆ ئەوەی ببینیت پارەدانەکان چۆن دابەش دەبن، نرخ یان ئۆفەر نییە. بڕە ڕاستەقینەکان لە پەڕەی پارەداندا دەردەکەون.',
      rounding: 'هەر پارەدانێک بۆ نزیکترین 250 دینار بەرز دەکرێتەوە، و دوایین پارەدان ئەوەی ماوە تەواو دەکات.',
      invalid: 'بڕەکە بە ژمارە بنووسە، بۆ نموونە 1500000.',
      tooBig: 'ئەو بڕە زۆر گەورەیە. بڕێکی بچووکتر تاقی بکەرەوە.',
    },
    questionsTitle: 'پرسیار دەربارەی قیست',
    payMethods: 'هەموو ڕێگاکانی پارەدان',
  },
  pay: {
    meta: { title: 'ڕێگاکانی پارەدان و پاراستن | ڕەحاڵ', description: 'چۆن بە دیناری عێراقی پارە بە ڕەحاڵ بدەیت: بە Qi Card یان جزدانی Qi لەناو SuperQi، بە تەواوی یان بە ئەقساتی، و چۆن زانیاری و پارەدانەکانت پارێزراون.' },
    crumb: 'ڕێگاکانی پارەدان و پاراستن',
    title: 'ڕێگاکانی پارەدان و پاراستن',
    lead: 'هەموو ڕێگاکانی پارەدان لە یەک شوێندا، و چۆن زانیاری و پارەدانەکانت دەپارێزین.',
    methodsTitle: 'ڕێگاکانی پارەدان',
    aqsatiMore: 'ئەقساتی چۆن کار دەکات',
    securityTitle: 'پارەدان و زانیارییەکانت پارێزراون',
    refundsTitle: 'گەڕاندنەوەی پارە',
    questionsTitle: 'پرسیار دەربارەی پارەدان',
    help: 'پرسیارێکت دەربارەی پارەدانێک هەیە؟ پەیوەندیمان پێوە بکە',
  },
  why: {
    meta: { title: 'بۆچی لەگەڵ ڕەحاڵ حجز بکەیت | ڕەحاڵ', description: 'بریکارێکی پەسەندکراوی IATA لەناو SuperQi: فڕۆکە و هوتێل و eSIM لە یەک شوێندا، پارەدان بە دیناری عێراقی یان بە قیست، و پشتگیری لە واتسئاپ.' },
    crumb: 'بۆچی ڕەحاڵ',
    title: 'بۆچی لەگەڵ ڕەحاڵ حجز بکەیت؟',
    proofTitle: 'ڕەحاڵ بە ژمارە',
    supportTitle: 'لەگەڵتین بە درێژایی گەشتەکە',
    servicesTitle: 'هەموو گەشتەکەت لە یەک شوێندا',
    contactTitle: 'یارمەتیت پێویستە؟',
  },
}

export const trustPages: Localized<TrustPagesCopy> = { ar, en, ku }
