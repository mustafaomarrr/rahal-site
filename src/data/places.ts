/**
 * Every place the site knows, in one list: Iraqi airports people fly from, cities people fly to, and eSIM countries.
 * The search boxes, the popular chips under them and the results pages all read this list.
 *
 *  - Add a place: add one line. `popular: true` also shows it as a chip under the search.
 *  - Names are per language; a language left out falls back to Arabic. A place that is also in src/data/glossary.ts
 *    is spelled the same way in both. `also` holds other names people type; they are only searched, never shown.
 *  - `kind`: 'airport' = where people fly from, 'city' = flight and hotel destination, 'esim' = eSIM country or region.
 *  - `country` (cities): ISO country code. It links the city to its travel guide, eSIM country and blog posts
 *    (src/lib/trip-links.ts), so a new city line with a country links itself across the site.
 */
import type { Locale } from '../lib/i18n'

type Text = { ar: string; en?: string; ku?: string }
export interface Place {
  code: string
  kind: 'airport' | 'city' | 'esim'
  name: Text
  line: Text
  popular?: boolean
  /** Other names people type for this place (search only). */
  also?: string[]
  /** ISO country code of a city (links it to the guide, eSIM and blog pages). */
  country?: string
  /** An older photo from the live site ('live/...') and how to crop it. Cards take their photo from src/data/photos.ts. */
  image?: string
  imagePos?: 'object-left' | 'object-center' | 'object-right'
  /** eSIM countries: the city code people usually fly to there (used to offer flights with an eSIM). */
  hub?: string
}

export const places: Place[] = [
  { code: 'BGW', kind: 'airport', name: { ar: 'بغداد', en: 'Baghdad', ku: 'بەغدا' }, line: { ar: 'مطار بغداد الدولي', en: 'Baghdad International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی بەغدا' } },
  { code: 'EBL', kind: 'airport', name: { ar: 'أربيل', en: 'Erbil', ku: 'هەولێر' }, line: { ar: 'مطار أربيل الدولي', en: 'Erbil International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی هەولێر' } },
  { code: 'BSR', kind: 'airport', name: { ar: 'البصرة', en: 'Basra', ku: 'بەسرە' }, line: { ar: 'مطار البصرة الدولي', en: 'Basra International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی بەسرە' } },
  { code: 'NJF', kind: 'airport', name: { ar: 'النجف', en: 'Najaf', ku: 'نەجەف' }, line: { ar: 'مطار النجف الدولي', en: 'Al Najaf International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی نەجەف' } },
  { code: 'ISU', kind: 'airport', name: { ar: 'السليمانية', en: 'Sulaymaniyah', ku: 'سلێمانی' }, line: { ar: 'مطار السليمانية الدولي', en: 'Sulaymaniyah International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی سلێمانی' } },
  { code: 'IST', kind: 'city', country: 'TR', name: { ar: 'إسطنبول', en: 'Istanbul', ku: 'ئەستەنبوڵ' }, line: { ar: 'تركيا', en: 'Türkiye', ku: 'تورکیا' }, popular: true, image: 'live/posts/istanbul-tourist-places-photo.webp', imagePos: 'object-left' },
  { code: 'DXB', kind: 'city', country: 'AE', name: { ar: 'دبي', en: 'Dubai', ku: 'دوبەی' }, line: { ar: 'الإمارات', en: 'UAE', ku: 'ئیمارات' }, popular: true, image: 'live/places/dubai.webp', imagePos: 'object-center' },
  { code: 'CAI', kind: 'city', country: 'EG', name: { ar: 'القاهرة', en: 'Cairo', ku: 'قاهیرە' }, line: { ar: 'مصر', en: 'Egypt', ku: 'میسر' }, popular: true, image: 'live/posts/cairo-tourist-places-photo.webp', imagePos: 'object-left' },
  { code: 'BEY', kind: 'city', country: 'LB', name: { ar: 'بيروت', en: 'Beirut', ku: 'بەیروت' }, line: { ar: 'لبنان', en: 'Lebanon', ku: 'لوبنان' }, popular: true, image: 'live/places/beirut.webp', imagePos: 'object-right' },
  { code: 'AMM', kind: 'city', country: 'JO', name: { ar: 'عمّان', en: 'Amman', ku: 'عەممان' }, line: { ar: 'الأردن', en: 'Jordan', ku: 'ئوردن' } },
  { code: 'DOH', kind: 'city', country: 'QA', name: { ar: 'الدوحة', en: 'Doha', ku: 'دۆحە' }, line: { ar: 'قطر', en: 'Qatar', ku: 'قەتەر' }, image: 'live/places/doha.webp', imagePos: 'object-center' },
  { code: 'TBS', kind: 'city', country: 'GE', name: { ar: 'تبليسي', en: 'Tbilisi', ku: 'تبلیسی' }, line: { ar: 'جورجيا', en: 'Georgia', ku: 'جۆرجیا' } },
  { code: 'GYD', kind: 'city', country: 'AZ', name: { ar: 'باكو', en: 'Baku', ku: 'باکۆ' }, line: { ar: 'أذربيجان', en: 'Azerbaijan', ku: 'ئازەربایجان' } },
  { code: 'KUL', kind: 'city', country: 'MY', name: { ar: 'كوالالمبور', en: 'Kuala Lumpur', ku: 'کوالالامپوور' }, line: { ar: 'ماليزيا', en: 'Malaysia', ku: 'مالیزیا' } },
  { code: 'AQJ', kind: 'city', country: 'JO', name: { ar: 'البتراء', en: 'Petra', ku: 'پێترا' }, line: { ar: 'الأردن', en: 'Jordan', ku: 'ئوردن' }, image: 'live/places/petra.webp', imagePos: 'object-center' },
  { code: 'DPS', kind: 'city', country: 'ID', name: { ar: 'بالي', en: 'Bali', ku: 'بالی' }, line: { ar: 'إندونيسيا', en: 'Indonesia', ku: 'ئیندۆنیزیا' }, image: 'live/places/bali.webp', imagePos: 'object-center' },
  { code: 'LHR', kind: 'city', country: 'GB', name: { ar: 'لندن', en: 'London', ku: 'لەندەن' }, line: { ar: 'بريطانيا', en: 'United Kingdom', ku: 'بەریتانیا' }, also: ['المملكة المتحدة', 'UK', 'England'], image: 'live/places/london.webp', imagePos: 'object-center' },
  { code: 'IKA', kind: 'city', country: 'IR', name: { ar: 'طهران', en: 'Tehran', ku: 'تاران' }, line: { ar: 'إيران', en: 'Iran', ku: 'ئێران' } },
  { code: 'BAH', kind: 'city', country: 'BH', name: { ar: 'المنامة', en: 'Manama', ku: 'مەنامە' }, line: { ar: 'البحرين', en: 'Bahrain', ku: 'بەحرەین' } },
  { code: 'BKK', kind: 'city', country: 'TH', name: { ar: 'بانكوك', en: 'Bangkok', ku: 'بانکۆک' }, line: { ar: 'تايلاند', en: 'Thailand', ku: 'تایلاند' } },
  { code: 'MLE', kind: 'city', country: 'MV', name: { ar: 'ماليه', en: 'Malé', ku: 'مالێ' }, line: { ar: 'جزر المالديف', en: 'Maldives', ku: 'مالدیڤ' } },
  { code: 'TR', kind: 'esim', hub: 'IST', name: { ar: 'تركيا', en: 'Türkiye', ku: 'تورکیا' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' }, popular: true },
  { code: 'AE', kind: 'esim', hub: 'DXB', name: { ar: 'الإمارات', en: 'UAE', ku: 'ئیمارات' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' }, popular: true },
  { code: 'EG', kind: 'esim', hub: 'CAI', name: { ar: 'مصر', en: 'Egypt', ku: 'میسر' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' }, popular: true },
  { code: 'EU', kind: 'esim', name: { ar: 'أوروبا', en: 'Europe', ku: 'ئەورووپا' }, line: { ar: 'باقة لأكثر من دولة', en: 'One plan, many countries', ku: 'یەک پاکێج بۆ چەند وڵاتێک' }, popular: true },
  { code: 'GE', kind: 'esim', hub: 'TBS', name: { ar: 'جورجيا', en: 'Georgia', ku: 'جۆرجیا' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'TH', kind: 'esim', name: { ar: 'تايلاند', en: 'Thailand', ku: 'تایلاند' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'AZ', kind: 'esim', hub: 'GYD', name: { ar: 'أذربيجان', en: 'Azerbaijan', ku: 'ئازەربایجان' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'LB', kind: 'esim', hub: 'BEY', name: { ar: 'لبنان', en: 'Lebanon', ku: 'لوبنان' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'QA', kind: 'esim', hub: 'DOH', name: { ar: 'قطر', en: 'Qatar', ku: 'قەتەر' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'MY', kind: 'esim', hub: 'KUL', name: { ar: 'ماليزيا', en: 'Malaysia', ku: 'مالیزیا' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
]

export const say = (t: Text, locale: Locale) => t[locale] ?? t.ar

/** Places of one kind, in this language: { code, city, line, flag } as the search boxes use them (no flag inside Iraq), plus `hay`: every name in every language, to search in. */
export const placesFor = (kind: Place['kind'], locale: Locale) =>
  places.filter((p) => p.kind === kind).map((p) => ({ code: p.code, city: say(p.name, locale), line: say(p.line, locale), popular: Boolean(p.popular), flag: p.country ? `/flags/${p.country.toLowerCase()}.svg` : undefined, hay: [...Object.values(p.name), ...Object.values(p.line), ...(p.also ?? [])].join(' ') }))

/** Places by code, in the order given (for hand-picked rows such as the homepage destinations). */
export const placesByCode = (codes: readonly string[], locale: Locale) =>
  codes.flatMap((code) => {
    const p = places.find((x) => x.code === code)
    return p ? [{ ...p, city: say(p.name, locale), place: say(p.line, locale) }] : []
  })

/** Name for any code (BGW → Baghdad), for results pages and summaries. */
export const placeName = (code: string, locale: Locale) => {
  const p = places.find((x) => x.code === code)
  return p ? say(p.name, locale) : code
}
