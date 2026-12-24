/**
 * eSIM destinations: every country, the regional bundles and the global plan, in one file.
 * The destinations page (/services/esim/destinations), the eSIM results page header and the
 * finder's eSIM box all read it.
 *
 *  - Countries come from COUNTRY_CODES (countries.ts). Names come from places.ts where a place has one,
 *    otherwise from the browser's own country names (Intl.DisplayNames) in each language.
 *  - Add a regional bundle: add one entry to REGIONS with its country codes.
 *  - POPULAR is the order of the "most asked for" row.
 *  - ALIASES are extra words people type ("امريكا", "turkey"); add one line per country.
 *
 * Sample coverage for the design. Rahal's real eSIM coverage per country and bundle is still owed by
 * the team (QUESTIONS Q33). IL is never listed (Iraqi law, 2022).
 */
import type { Locale } from '../lib/i18n'
import { COUNTRY_CODES } from './countries'
import { places, say } from './places'

type Text = { ar: string; en?: string; ku?: string }

/**
 * Search engines: `index: false` keeps /services/esim/destinations out of search results and the sitemap while the
 * coverage is sample data. Set it to true once Rahal's real coverage list is in (Q33).
 */
export const ESIM_DESTINATIONS_PAGE: { index: boolean } = { index: false }

export interface EsimRegion {
  code: string
  name: Text
  /** Short line under the name. */
  line: Text
  /** ISO codes; empty means "every country on the list" (the global plan). */
  countries: string[]
}

export const POPULAR = ['TR', 'AE', 'GE', 'AZ', 'EG', 'LB', 'JO', 'SA', 'QA', 'TH', 'MY', 'GB'] as const

export const REGIONS: EsimRegion[] = [
  {
    code: 'EU',
    name: { ar: 'أوروبا', en: 'Europe', ku: 'ئەورووپا' },
    line: { ar: 'باقة وحدة لكل أوروبا', en: 'One plan across Europe', ku: 'یەک پاکێج بۆ هەموو ئەورووپا' },
    countries: 'AT BE BG CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK'.split(' '),
  },
  {
    code: 'GCC',
    name: { ar: 'دول الخليج', en: 'Gulf countries', ku: 'وڵاتانی کەنداو' },
    line: { ar: 'الإمارات والسعودية وقطر وجيرانهم', en: 'UAE, Saudi Arabia, Qatar and neighbours', ku: 'ئیمارات، سعودیە، قەتەر و دراوسێکانیان' },
    countries: 'AE SA QA KW BH OM'.split(' '),
  },
  {
    code: 'MENA',
    name: { ar: 'الشرق الأوسط وشمال أفريقيا', en: 'Middle East & North Africa', ku: 'ڕۆژهەڵاتی ناوەڕاست و باکووری ئەفریقا' },
    line: { ar: 'من تركيا لحد المغرب', en: 'From Türkiye to Morocco', ku: 'لە تورکیاوە بۆ مەغریب' },
    countries: 'AE BH DZ EG JO KW LB MA OM QA SA TN TR'.split(' '),
  },
  {
    code: 'CAU',
    name: { ar: 'القوقاز', en: 'Caucasus', ku: 'قەوقاز' },
    line: { ar: 'جورجيا وأذربيجان وأرمينيا', en: 'Georgia, Azerbaijan and Armenia', ku: 'جۆرجیا، ئازەربایجان و ئەرمینیا' },
    countries: 'GE AZ AM'.split(' '),
  },
  {
    code: 'ASIA',
    name: { ar: 'آسيا', en: 'Asia', ku: 'ئاسیا' },
    line: { ar: 'تايلاند وماليزيا واليابان وغيرها', en: 'Thailand, Malaysia, Japan and more', ku: 'تایلاند، مالیزیا، ژاپۆن و زیاتر' },
    countries: 'BD CN HK ID IN JP KH KR LA LK MO MY PH PK SG TH TW VN'.split(' '),
  },
  {
    code: 'AFRICA',
    name: { ar: 'أفريقيا', en: 'Africa', ku: 'ئەفریقا' },
    line: { ar: 'من مصر لحد جنوب أفريقيا', en: 'From Egypt to South Africa', ku: 'لە میسرەوە بۆ باشووری ئەفریقا' },
    countries: 'DZ EG GH KE MA MG MU MZ NG RW SN TN TZ UG ZA ZM'.split(' '),
  },
  {
    code: 'AMERICAS',
    name: { ar: 'الأمريكيتين', en: 'Americas', ku: 'ئەمریکاکان' },
    line: { ar: 'أمريكا وكندا والمكسيك وأمريكا الجنوبية', en: 'USA, Canada, Mexico and South America', ku: 'ئەمریکا، کەنەدا، مەکسیک و ئەمریکای باشوور' },
    countries: 'AR BR CA CL CO CR DO EC GT MX PA PE US UY'.split(' '),
  },
]

export const GLOBAL: EsimRegion = {
  code: 'GLOBAL',
  name: { ar: 'باقة عالمية', en: 'Global plan', ku: 'پاکێجی جیهانی' },
  line: { ar: 'إذا تزور أكثر من منطقة بنفس الرحلة', en: 'For trips across more than one region', ku: 'ئەگەر لە یەک گەشتدا سەردانی چەند ناوچەیەک دەکەیت' },
  countries: [],
}

/** Extra words people type for a country, any language. Folded before matching, so spelling doesn't matter. */
export const ALIASES: Record<string, string[]> = {
  TR: ['turkey', 'تركيه', 'اسطنبول', 'istanbul', 'انطاليا', 'طرابزون'],
  AE: ['uae', 'emirates', 'dubai', 'الامارات', 'دبي', 'ابوظبي'],
  GB: ['uk', 'england', 'britain', 'london', 'بريطانيا', 'انكلترا', 'انجلترا', 'لندن'],
  US: ['usa', 'america', 'امريكا', 'أمريكا', 'ئەمریکا'],
  SA: ['ksa', 'saudi', 'السعوديه', 'مكه', 'المدينه', 'mecca'],
  GE: ['تبليسي', 'tbilisi', 'batumi', 'باتومي'],
  AZ: ['باكو', 'baku'],
  EG: ['القاهره', 'cairo', 'شرم'],
  LB: ['بيروت', 'beirut'],
  JO: ['عمان', 'amman'],
  TH: ['بانكوك', 'bangkok', 'phuket', 'بوكيت'],
  MY: ['كوالالمبور', 'kuala lumpur'],
  ID: ['بالي', 'bali'],
  KR: ['korea', 'كوريا'],
  CZ: ['czech', 'التشيك'],
  NL: ['holland', 'هولندا'],
}

/** Names people here use, where the browser's own name is long or not the usual one. */
const NAMES: Record<string, Text> = {
  PS: { ar: 'فلسطين', en: 'Palestine', ku: 'فەلەستین' },
  SA: { ar: 'السعودية', en: 'Saudi Arabia', ku: 'سعودیە' },
  US: { ar: 'أمريكا', en: 'United States', ku: 'ئەمریکا' },
  GB: { ar: 'بريطانيا', en: 'United Kingdom', ku: 'بەریتانیا' },
}

/** Flags with detailed crests are small WebP pictures (256 px); the rest are tiny SVGs. Every file is under 11 KB. */
const WEBP_FLAGS = new Set('AD AF AL AR BN BO BR BT BZ CY DM DO EC EG ER ES FJ GQ GT HR HT KG KH KI KZ LI LK MD ME MT MW MX NI OM PT PY RS SA SM SV SZ TM UG VA XK ZM ZW'.split(' '))
/** Round flag picture in public/flags (flag-icons, MIT); '' for regions, the EU plan included. Pictures, not emoji, so Windows shows real flags. */
export const flag = (code: string) => (code !== 'EU' && /^[A-Z]{2}$/.test(code) ? `/flags/${code.toLowerCase()}.${WEBP_FLAGS.has(code) ? 'webp' : 'svg'}` : '')

const INTL: Record<Locale, string> = { ar: 'ar', en: 'en-GB', ku: 'ckb' }
const display = new Map<Locale, Intl.DisplayNames>()
const intlName = (code: string, locale: Locale) => {
  if (!display.has(locale)) display.set(locale, new Intl.DisplayNames([INTL[locale]], { type: 'region' }))
  try {
    return display.get(locale)!.of(code) ?? code
  } catch {
    return code
  }
}

const allRegions = [...REGIONS, GLOBAL]
const regionOf = (code: string) => allRegions.find((r) => r.code === code)

/** Name of a country, region or the global plan in this language. */
export function esimName(code: string, locale: Locale): string {
  const r = regionOf(code)
  if (r) return say(r.name, locale)
  const p = places.find((x) => x.code === code && x.kind === 'esim')
  if (p) return say(p.name, locale)
  return NAMES[code] ? say(NAMES[code], locale) : intlName(code, locale)
}

/** Every name a country or region goes by, in all three languages plus aliases, for search. */
export function esimSearchWords(code: string): string[] {
  const r = regionOf(code)
  if (r) return [r.name.ar, r.name.en ?? '', r.name.ku ?? '', code]
  return [...new Set([esimName(code, 'ar'), esimName(code, 'en'), esimName(code, 'ku'), intlName(code, 'ar'), intlName(code, 'en'), code, ...(ALIASES[code] ?? [])])]
}

/** Bundles a country is part of (not counting the global plan). */
export const regionsFor = (code: string) => REGIONS.filter((r) => r.countries.includes(code))

/** Countries of a bundle; the global plan covers every country on the list. */
export const countriesOf = (r: EsimRegion) => (r.countries.length ? r.countries : COUNTRY_CODES).filter((c) => c !== 'IL')

/** Sort key: Arabic and Kurdish names sort without the leading "ال", as people look them up ("الأردن" under أ). */
export const sortKey = (name: string) => name.replace(/^ال(?=\S{2})/, '')

/** All countries, sorted by name in this language. */
export function esimCountries(locale: Locale) {
  const coll = new Intl.Collator(INTL[locale])
  return COUNTRY_CODES.filter((c) => c !== 'IL')
    .map((code) => ({ code, name: esimName(code, locale), flag: flag(code), regions: regionsFor(code).map((r) => say(r.name, locale)) }))
    .sort((a, b) => coll.compare(sortKey(a.name), sortKey(b.name)))
}

/** Codes the eSIM results page can show a name for (countries, bundles, global). */
export const esimCodes = () => [...COUNTRY_CODES.filter((c) => c !== 'IL'), ...allRegions.map((r) => r.code)]

/** Code to name for everything on the list, for pages that name the country from the address. */
export const esimPlaceNames = (locale: Locale): Record<string, string> => Object.fromEntries(esimCodes().map((c) => [c, esimName(c, locale)]))
