/**
 * eSIM country page copy (/services/esim/<country>, Dec 17 2026). NEW COPY – review (ar, en).
 * Kurdish (ku) is a DRAFT for the Rahal team to review before launch.
 * Placeholders: {country} country name; {in} "in <country>" as the language writes it (Arabic: بتركيا،
 * بالإمارات); {regions} the wider plans that include the country; {days} "15 days"; {from}, {to} city names.
 * Install steps and the general eSIM questions come from the eSIM page copy and src/data/faq.json (live copy).
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: {
    title: '{country}: باقات eSIM للسفر | رحّال',
    description: 'باقات eSIM من رحّال لسفرتك إلى {country}: اختار حجم الباقة وعدد الأيام، تأكد إن تلفونك يدعم eSIM، وشوف شلون تنصّبها قبل السفر.',
  },
  title: '{country}: باقات eSIM',
  lead: 'إنترنت يشتغل {in} من أول ما تنزل. اختار الباقة، نصّبها قبل السفر، وشغّلها لما توصل.',
  actions: { plans: 'شوف الباقات', phone: 'افحص تلفونك' },
  plans: {
    title: 'باقات {country}',
    sample: 'باقات تجريبية للتصميم. الباقات والأسعار الحقيقية توصل قريباً.',
    days: 'لمدة {days}',
    unlimited: 'غير محدودة',
    price: '— د.ع',
    choose: 'اختار',
    all: 'كل الباقات',
  },
  wider: {
    title: 'باقات أوسع تشمل {country}',
    lead: 'إذا رحلتك بيها أكثر من بلد.',
  },
  install: { title: 'شلون تنصّبها؟' },
  trip: {
    title: 'خطط باقي رحلتك',
    flight: 'طيران من {from} إلى {to}',
    flightLine: 'شوف الرحلات المتاحة.',
    guide: 'دليل السفر: {country}',
    guideLine: 'شنو تعرف قبل ما تسافر.',
  },
  faq: {
    title: 'أسئلة متكررة',
    q: 'أي باقة تشتغل {in}؟',
    a: 'باقة {country}، والباقة العالمية إذا رحلتك بيها أكثر من منطقة.',
    aRegions: 'باقة {country}، وباقات {regions}، والباقة العالمية إذا رحلتك بيها أكثر من منطقة.',
    and: ' و',
    help: 'كل الأسئلة',
  },
  more: { title: 'وجهات ثانية مطلوبة', all: 'كل الدول' },
}

export type EsimCountryCopy = typeof ar

const en: EsimCountryCopy = {
  meta: {
    title: '{country} eSIM plans for travel | Rahal',
    description: 'Rahal eSIM plans for your trip to {country}: pick a data size and number of days, check your phone supports eSIM and see how to install it before you fly.',
  },
  title: 'eSIM for {country}',
  lead: 'Get online {in} the moment you land. Pick a plan, install it before you fly and switch it on when you arrive.',
  actions: { plans: 'See plans', phone: 'Check my phone' },
  plans: {
    title: '{country} plans',
    sample: 'Sample plans for the design. Real plans and prices are coming.',
    days: 'for {days}',
    unlimited: 'Unlimited',
    price: '— IQD',
    choose: 'Choose',
    all: 'All plans',
  },
  wider: {
    title: 'Wider plans that include {country}',
    lead: 'For trips that take in more than one country.',
  },
  install: { title: 'How do I install it?' },
  trip: {
    title: 'Plan the rest of your trip',
    flight: 'Flights from {from} to {to}',
    flightLine: 'See available flights.',
    guide: 'Travel guide: {country}',
    guideLine: 'What to know before you go.',
  },
  faq: {
    title: 'Questions',
    q: 'Which plan works {in}?',
    a: 'The {country} plan, or the global plan if your trip covers more than one region.',
    aRegions: 'The {country} plan, the {regions} plans, or the global plan if your trip covers more than one region.',
    and: ' and ',
    help: 'All questions',
  },
  more: { title: 'Other popular destinations', all: 'All countries' },
}

/* DRAFT – Kurdish (Sorani) for team review */
const ku: EsimCountryCopy = {
  meta: {
    title: 'eSIM بۆ {country} | پاکێجی ئینتەرنێتی گەشت | ڕەحاڵ',
    description: 'پاکێجی eSIMی ڕەحاڵ بۆ گەشتەکەت بۆ {country}: قەبارەی داتا و ژمارەی ڕۆژەکان هەڵبژێرە، دڵنیابە مۆبایلەکەت eSIM پشتگیری دەکات و ببینە چۆن پێش گەشت دایدەمەزرێنیت.',
  },
  title: 'eSIM بۆ {country}',
  lead: 'هەر کە گەیشتیت {in} ئینتەرنێتت هەیە. پاکێجێک هەڵبژێرە، پێش گەشت دایبمەزرێنە و کە گەیشتیت چالاکی بکە.',
  actions: { plans: 'پاکێجەکان ببینە', phone: 'مۆبایلەکەت بپشکنە' },
  plans: {
    title: 'پاکێجەکانی {country}',
    sample: 'پاکێجی نموونەیی بۆ دیزاین. پاکێج و نرخە ڕاستەقینەکان بەم زووانە دێن.',
    days: 'بۆ {days}',
    unlimited: 'بێسنوور',
    price: '— د.ع',
    choose: 'هەڵبژێرە',
    all: 'هەموو پاکێجەکان',
  },
  wider: {
    title: 'پاکێجی فراوانتر کە {country} دەگرێتەوە',
    lead: 'ئەگەر گەشتەکەت زیاتر لە یەک وڵات دەگرێتەوە.',
  },
  install: { title: 'چۆن دایبمەزرێنم؟' },
  trip: {
    title: 'باقی گەشتەکەت پلان بکە',
    flight: 'فڕین لە {from} بۆ {to}',
    flightLine: 'گەشتە بەردەستەکان ببینە.',
    guide: 'ڕێبەری گەشت: {country}',
    guideLine: 'ئەوەی پێش گەشت پێویستە بیزانیت.',
  },
  faq: {
    title: 'پرسیارە باوەکان',
    q: 'کام پاکێج {in} کار دەکات؟',
    a: 'پاکێجی {country}، یان پاکێجی جیهانی ئەگەر گەشتەکەت زیاتر لە یەک ناوچە دەگرێتەوە.',
    aRegions: 'پاکێجی {country}، پاکێجەکانی {regions}، یان پاکێجی جیهانی ئەگەر گەشتەکەت زیاتر لە یەک ناوچە دەگرێتەوە.',
    and: ' و ',
    help: 'هەموو پرسیارەکان',
  },
  more: { title: 'شوێنی تری بەناوبانگ', all: 'هەموو وڵاتەکان' },
}

export const esimCountry: Localized<EsimCountryCopy> = { ar, en, ku }

/** "in <country>" as each language writes it: Arabic joins ب to the name (بتركيا، بالإمارات). */
export function inCountry(name: string, locale: 'ar' | 'en' | 'ku'): string {
  if (locale === 'ar') return `ب${name}`
  if (locale === 'ku') return `لە ${name}`
  return `in ${name}`
}
