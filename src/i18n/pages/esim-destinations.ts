/**
 * eSIM destinations page copy (Dec 17 2026). NEW MICROCOPY – review (ar, en, ku).
 * Layout follows the Airalo store: one search box, then Countries / Regions / Global.
 * Countries, bundles and aliases live in src/data/esim-destinations.ts.
 */
import type { Localized } from '../../lib/i18n'

const ar = {
  meta: {
    title: 'باقات eSIM لكل الدول | رحّال',
    description: 'اختار البلد أو المنطقة اللي مسافر لها وشوف باقات eSIM رحّال: تركيا، الإمارات، جورجيا، أوروبا، دول الخليج وأكثر من 190 دولة.',
  },
  crumb: 'كل الدول',
  title: 'وين مسافر؟',
  lead: 'اختار البلد أو المنطقة، وشوف باقات الـ eSIM مالتها.',
  search: { label: 'دوّر على بلد أو منطقة', placeholder: 'مثلاً: تركيا، أوروبا', clear: 'مسح' },
  tabs: { countries: 'الدول', regions: 'المناطق', global: 'عالمية' },
  popular: 'الأكثر طلباً',
  all: 'كل الدول',
  showAll: 'اعرض كل الدول ({n})',
  local: 'باقات محلية',
  inRegion: 'ضمن باقة {r}',
  countries: '{n} دولة',
  countriesFew: '{n} دول',
  covered: 'الدول المشمولة',
  see: 'شوف الباقات',
  results: '{n} نتيجة',
  region: 'باقة منطقة',
  empty: { title: 'ما لقينا هالبلد', body: 'جرّب اسم ثاني، أو كلّمنا ونشوف إذا نكدر نوفرلك باقة.', cta: 'تواصل ويانا' },
  sample: 'قائمة تجريبية للتصميم',
  tip: { title: 'رايح لأكثر من بلد؟', body: 'باقة المنطقة تشتغل بكل دولها بنفس الشريحة، وغالباً أرخص من باقة لكل بلد.' },
  back: 'كل الدول',
}

export type EsimDestinationsCopy = typeof ar

const en: EsimDestinationsCopy = {
  meta: {
    title: 'eSIM plans for every country | Rahal',
    description: 'Pick the country or region you are travelling to and see Rahal eSIM plans: Türkiye, UAE, Georgia, Europe, the Gulf and 190+ countries.',
  },
  crumb: 'All countries',
  title: 'Where are you going?',
  lead: 'Pick a country or region to see its eSIM plans.',
  search: { label: 'Search a country or region', placeholder: 'e.g. Türkiye, Europe', clear: 'Clear' },
  tabs: { countries: 'Countries', regions: 'Regions', global: 'Global' },
  popular: 'Most popular',
  all: 'All countries',
  showAll: 'Show all countries ({n})',
  local: 'Local plans',
  inRegion: 'Also in the {r} plan',
  countries: '{n} countries',
  countriesFew: '{n} countries',
  covered: 'Countries covered',
  see: 'See plans',
  results: '{n} results',
  region: 'Regional plan',
  empty: { title: 'We couldn’t find that country', body: 'Try another name, or message us and we’ll see if we can get you a plan.', cta: 'Contact us' },
  sample: 'Sample list for the design',
  tip: { title: 'Visiting more than one country?', body: 'A regional plan works in all its countries on one eSIM, and usually costs less than one plan per country.' },
  back: 'All countries',
}

const ku: EsimDestinationsCopy = {
  meta: {
    title: 'پاکێجی eSIM بۆ هەموو وڵاتان | ڕەحاڵ',
    description: 'ئەو وڵات یان ناوچەیەی گەشتی بۆ دەکەیت هەڵبژێرە و پاکێجەکانی eSIMی ڕەحاڵ ببینە: تورکیا، ئیمارات، جۆرجیا، ئەورووپا، کەنداو و زیاتر لە 190 وڵات.',
  },
  crumb: 'هەموو وڵاتان',
  title: 'بۆ کوێ دەچیت؟',
  lead: 'وڵاتێک یان ناوچەیەک هەڵبژێرە بۆ بینینی پاکێجەکانی eSIM.',
  search: { label: 'بگەڕێ بۆ وڵات یان ناوچە', placeholder: 'بۆ نموونە: تورکیا، ئەورووپا', clear: 'سڕینەوە' },
  tabs: { countries: 'وڵاتان', regions: 'ناوچەکان', global: 'جیهانی' },
  popular: 'زۆرترین داواکراو',
  all: 'هەموو وڵاتان',
  showAll: 'هەموو وڵاتان پیشان بدە ({n})',
  local: 'پاکێجی ناوخۆیی',
  inRegion: 'لە پاکێجی {r}یشدا هەیە',
  countries: '{n} وڵات',
  countriesFew: '{n} وڵات',
  covered: 'وڵاتانی گرتووەتەوە',
  see: 'پاکێجەکان ببینە',
  results: '{n} ئەنجام',
  region: 'پاکێجی ناوچە',
  empty: { title: 'ئەو وڵاتەمان نەدۆزییەوە', body: 'ناوێکی تر تاقی بکەرەوە، یان نامەمان بۆ بنێرە و دەبینین دەتوانین پاکێجێکت بۆ دابین بکەین.', cta: 'پەیوەندیمان پێوە بکە' },
  sample: 'لیستی نموونە بۆ دیزاین',
  tip: { title: 'سەردانی چەند وڵاتێک دەکەیت؟', body: 'پاکێجی ناوچە لە هەموو وڵاتەکانیدا بە یەک eSIM کار دەکات، و زۆرجار هەرزانترە لە پاکێجێک بۆ هەر وڵاتێک.' },
  back: 'هەموو وڵاتان',
}

export const esimDestinations: Localized<EsimDestinationsCopy> = { ar, en, ku }
