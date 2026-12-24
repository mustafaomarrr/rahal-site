/**
 * Shared names in Arabic, English and Sorani (ku = ckb): cities and airports, countries, payment methods and a
 * few labels that repeat across the booking flow. Pages read names from here (directly or through the
 * home-finder lists, which are built from this file), so a name is fixed once and shows the same everywhere.
 *
 * Sorani: every `ku` value is a DRAFT for Rahal team review (NEW MICROCOPY – review), Dec 17 2026.
 * Arabic and English are the names the site already used.
 */
import type { Locale } from '../lib/i18n'

export type Names = Record<Locale, string>

/**
 * The brand, spelled one way per language. Sorani is ڕەحاڵ everywhere (not ڕەحاڵ or ڕەحاڵ); DRAFT for Rahal
 * team review. Copy that writes the name inline in Sorani uses this same spelling.
 */
export const brand: Names = { ar: 'رحّال', en: 'Rahal', ku: 'ڕەحاڵ' }

/** Cities the search offers (IATA codes), each with its country (ISO code). */
export const cities: Record<string, Names & { country: string; airport?: Names }> = {
  BGW: { ar: 'بغداد', en: 'Baghdad', ku: 'بەغدا', country: 'IQ', airport: { ar: 'مطار بغداد الدولي', en: 'Baghdad International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی بەغدا' } },
  EBL: { ar: 'أربيل', en: 'Erbil', ku: 'هەولێر', country: 'IQ', airport: { ar: 'مطار أربيل الدولي', en: 'Erbil International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی هەولێر' } },
  BSR: { ar: 'البصرة', en: 'Basra', ku: 'بەسرە', country: 'IQ', airport: { ar: 'مطار البصرة الدولي', en: 'Basra International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی بەسرە' } },
  NJF: { ar: 'النجف', en: 'Najaf', ku: 'نەجەف', country: 'IQ', airport: { ar: 'مطار النجف الدولي', en: 'Al Najaf International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی نەجەف' } },
  ISU: { ar: 'السليمانية', en: 'Sulaymaniyah', ku: 'سلێمانی', country: 'IQ', airport: { ar: 'مطار السليمانية الدولي', en: 'Sulaymaniyah International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی سلێمانی' } },
  IST: { ar: 'إسطنبول', en: 'Istanbul', ku: 'ئەستەنبوڵ', country: 'TR' },
  DXB: { ar: 'دبي', en: 'Dubai', ku: 'دوبەی', country: 'AE' },
  CAI: { ar: 'القاهرة', en: 'Cairo', ku: 'قاهیرە', country: 'EG' },
  BEY: { ar: 'بيروت', en: 'Beirut', ku: 'بەیروت', country: 'LB' },
  AMM: { ar: 'عمّان', en: 'Amman', ku: 'عەممان', country: 'JO' },
  DOH: { ar: 'الدوحة', en: 'Doha', ku: 'دۆحە', country: 'QA' },
  TBS: { ar: 'تبليسي', en: 'Tbilisi', ku: 'تبلیسی', country: 'GE' },
  GYD: { ar: 'باكو', en: 'Baku', ku: 'باکۆ', country: 'AZ' },
  KUL: { ar: 'كوالالمبور', en: 'Kuala Lumpur', ku: 'کوالالامپوور', country: 'MY' },
}

/** Countries and regions (ISO codes; EU = the multi-country Europe plan). */
export const countries: Record<string, Names> = {
  IQ: { ar: 'العراق', en: 'Iraq', ku: 'عێراق' },
  TR: { ar: 'تركيا', en: 'Türkiye', ku: 'تورکیا' },
  AE: { ar: 'الإمارات', en: 'UAE', ku: 'ئیمارات' },
  EG: { ar: 'مصر', en: 'Egypt', ku: 'میسر' },
  LB: { ar: 'لبنان', en: 'Lebanon', ku: 'لوبنان' },
  JO: { ar: 'الأردن', en: 'Jordan', ku: 'ئوردن' },
  QA: { ar: 'قطر', en: 'Qatar', ku: 'قەتەر' },
  GE: { ar: 'جورجيا', en: 'Georgia', ku: 'جۆرجیا' },
  AZ: { ar: 'أذربيجان', en: 'Azerbaijan', ku: 'ئازەربایجان' },
  MY: { ar: 'ماليزيا', en: 'Malaysia', ku: 'مالیزیا' },
  TH: { ar: 'تايلاند', en: 'Thailand', ku: 'تایلاند' },
  EU: { ar: 'أوروبا', en: 'Europe', ku: 'ئەورووپا' },
}

/** The eSIM countries the search lists, in order (codes from `countries`). */
export const esimCountries = ['TR', 'AE', 'EG', 'EU', 'GE', 'TH', 'AZ', 'LB', 'QA', 'MY'] as const
/** Departure airports and destinations the search lists, in order (codes from `cities`). */
export const airportCodes = ['BGW', 'EBL', 'BSR', 'NJF', 'ISU'] as const
export const placeCodes = ['IST', 'DXB', 'CAI', 'BEY', 'AMM', 'DOH', 'TBS', 'GYD', 'KUL'] as const

/** Payment methods (ids match checkout). Wallet and bank brand names stay as the brands write them. */
export const paymentMethods: Record<string, { name: Names; line: Names }> = {
  card: {
    name: { ar: 'بطاقة', en: 'Card', ku: 'کارت' },
    line: { ar: 'كي كارد وفيزا وماستركارد', en: 'Visa · Mastercard · Qi Card', ku: 'کی کارد، ڤیزا و ماستەرکارد' },
  },
  superqi: {
    name: { ar: 'SuperQi', en: 'SuperQi', ku: 'SuperQi' },
    line: { ar: 'ادفع من محفظة Qi بالتطبيق', en: 'Pay from your Qi wallet in the app', ku: 'لە جزدانی Qi لە ئەپەکەدا پارە بدە' },
  },
  zaincash: {
    name: { ar: 'زين كاش', en: 'ZainCash', ku: 'زەین کاش' },
    line: { ar: 'وافق على الدفع من تطبيق زين كاش', en: 'Approve the payment in the ZainCash app', ku: 'لە ئەپی زەین کاش پارەدانەکە پەسەند بکە' },
  },
  fib: {
    name: { ar: 'المصرف العراقي الأول FIB', en: 'First Iraqi Bank (FIB)', ku: 'بانکی یەکەمی عێراقی FIB' },
    line: { ar: 'امسح الرمز بتطبيق FIB', en: 'Scan the code with the FIB app', ku: 'کۆدەکە بە ئەپی FIB سکان بکە' },
  },
  aqsati: {
    name: { ar: 'أقساطي', en: 'Aqsati', ku: 'ئەقساتی' },
    line: { ar: 'لرواتب مصرف الرافدين مع كي كارد', en: 'For Rafidain Bank salaries, with a Qi Card', ku: 'بۆ مووچەی بانکی ڕافیدەین، لەگەڵ Qi Card' },
  },
}

/** Labels that repeat across the search, results, detail pages, checkout and My bookings. */
export const labels = {
  localPlans: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' },
  multiCountry: { ar: 'باقة لأكثر من دولة', en: 'One plan, many countries', ku: 'یەک پاکێج بۆ چەند وڵاتێک' },
  day: { ar: 'يوم', en: 'day', ku: 'ڕۆژ' },
  daysFew: { ar: 'أيام', en: 'days', ku: 'ڕۆژ' },
  days: { ar: 'يوم', en: 'days', ku: 'ڕۆژ' },
  unlimited: { ar: 'بلا حدود', en: 'Unlimited', ku: 'بێ سنوور' },
  currency: { ar: 'د.ع', en: 'IQD', ku: 'د.ع' },
} satisfies Record<string, Names>

/** One name in one language; unknown codes come back as the code itself. */
export const nameOf = (map: Record<string, Names>, code: string, locale: Locale) => map[code]?.[locale] ?? code
export const cityName = (code: string, locale: Locale) => cities[code]?.[locale] ?? code
export const countryName = (code: string, locale: Locale) => countries[code]?.[locale] ?? code
export const methodName = (id: string, locale: Locale) => paymentMethods[id]?.name[locale] ?? id
export const methodLine = (id: string, locale: Locale) => paymentMethods[id]?.line[locale] ?? ''

/** The search's picker lists (code, name, second line) for one language. */
export function searchLists(locale: Locale) {
  return {
    airports: airportCodes.map((code) => ({ code, city: cityName(code, locale), line: cities[code].airport?.[locale] ?? '' })),
    places: placeCodes.map((code) => ({ code, city: cityName(code, locale), line: countryName(cities[code].country, locale) })),
    countries: esimCountries.map((code) => ({ code, city: countryName(code, locale), line: (code === 'EU' ? labels.multiCountry : labels.localPlans)[locale] })),
  }
}
