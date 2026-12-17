/**
 * Every place the site knows, in one list: Iraqi airports people fly from, cities people fly to, and eSIM countries.
 * The search boxes, the popular chips under them and the results pages all read this list.
 *
 *  - Add a place: add one line. `popular: true` also shows it as a chip under the search.
 *  - Names are per language; a language left out falls back to Arabic.
 *  - `kind`: 'airport' = where people fly from, 'city' = flight and hotel destination, 'esim' = eSIM country or region.
 */
import type { Locale } from '../lib/i18n'

type Text = { ar: string; en?: string; ku?: string }
export interface Place {
  code: string
  kind: 'airport' | 'city' | 'esim'
  name: Text
  line: Text
  popular?: boolean
}

export const places: Place[] = [
  { code: 'BGW', kind: 'airport', name: { ar: 'بغداد', en: 'Baghdad', ku: 'بەغدا' }, line: { ar: 'مطار بغداد الدولي', en: 'Baghdad International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی بەغدا' } },
  { code: 'EBL', kind: 'airport', name: { ar: 'أربيل', en: 'Erbil', ku: 'هەولێر' }, line: { ar: 'مطار أربيل الدولي', en: 'Erbil International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی هەولێر' } },
  { code: 'BSR', kind: 'airport', name: { ar: 'البصرة', en: 'Basra', ku: 'بەسرە' }, line: { ar: 'مطار البصرة الدولي', en: 'Basra International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی بەسرە' } },
  { code: 'NJF', kind: 'airport', name: { ar: 'النجف', en: 'Najaf', ku: 'نەجەف' }, line: { ar: 'مطار النجف الدولي', en: 'Al Najaf International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی نەجەف' } },
  { code: 'ISU', kind: 'airport', name: { ar: 'السليمانية', en: 'Sulaymaniyah', ku: 'سلێمانی' }, line: { ar: 'مطار السليمانية الدولي', en: 'Sulaymaniyah International Airport', ku: 'فڕۆکەخانەی نێودەوڵەتی سلێمانی' } },
  { code: 'IST', kind: 'city', name: { ar: 'اسطنبول', en: 'Istanbul', ku: 'ئەستەنبوڵ' }, line: { ar: 'تركيا', en: 'Türkiye', ku: 'تورکیا' }, popular: true },
  { code: 'DXB', kind: 'city', name: { ar: 'دبي', en: 'Dubai', ku: 'دوبەی' }, line: { ar: 'الإمارات', en: 'UAE', ku: 'ئیمارات' }, popular: true },
  { code: 'CAI', kind: 'city', name: { ar: 'القاهرة', en: 'Cairo', ku: 'قاهیرە' }, line: { ar: 'مصر', en: 'Egypt', ku: 'میسر' }, popular: true },
  { code: 'BEY', kind: 'city', name: { ar: 'بيروت', en: 'Beirut', ku: 'بەیروت' }, line: { ar: 'لبنان', en: 'Lebanon', ku: 'لوبنان' }, popular: true },
  { code: 'AMM', kind: 'city', name: { ar: 'عمّان', en: 'Amman', ku: 'عەممان' }, line: { ar: 'الأردن', en: 'Jordan', ku: 'ئوردن' } },
  { code: 'DOH', kind: 'city', name: { ar: 'الدوحة', en: 'Doha', ku: 'دۆحە' }, line: { ar: 'قطر', en: 'Qatar', ku: 'قەتەر' } },
  { code: 'TBS', kind: 'city', name: { ar: 'تبليسي', en: 'Tbilisi', ku: 'تبلیسی' }, line: { ar: 'جورجيا', en: 'Georgia', ku: 'جۆرجیا' } },
  { code: 'GYD', kind: 'city', name: { ar: 'باكو', en: 'Baku', ku: 'باکۆ' }, line: { ar: 'أذربيجان', en: 'Azerbaijan', ku: 'ئازەربایجان' } },
  { code: 'KUL', kind: 'city', name: { ar: 'كوالالمبور', en: 'Kuala Lumpur', ku: 'کوالالامپور' }, line: { ar: 'ماليزيا', en: 'Malaysia', ku: 'مالیزیا' } },
  { code: 'TR', kind: 'esim', name: { ar: 'تركيا', en: 'Türkiye', ku: 'تورکیا' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' }, popular: true },
  { code: 'AE', kind: 'esim', name: { ar: 'الإمارات', en: 'UAE', ku: 'ئیمارات' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' }, popular: true },
  { code: 'EG', kind: 'esim', name: { ar: 'مصر', en: 'Egypt', ku: 'میسر' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' }, popular: true },
  { code: 'EU', kind: 'esim', name: { ar: 'أوروبا', en: 'Europe', ku: 'ئەورووپا' }, line: { ar: 'باقة لأكثر من دولة', en: 'One plan, many countries', ku: 'یەک پاکێج بۆ چەند وڵاتێک' }, popular: true },
  { code: 'GE', kind: 'esim', name: { ar: 'جورجيا', en: 'Georgia', ku: 'جۆرجیا' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'TH', kind: 'esim', name: { ar: 'تايلاند', en: 'Thailand', ku: 'تایلاند' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'AZ', kind: 'esim', name: { ar: 'أذربيجان', en: 'Azerbaijan', ku: 'ئازەربایجان' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'LB', kind: 'esim', name: { ar: 'لبنان', en: 'Lebanon', ku: 'لوبنان' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'QA', kind: 'esim', name: { ar: 'قطر', en: 'Qatar', ku: 'قەتەر' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
  { code: 'MY', kind: 'esim', name: { ar: 'ماليزيا', en: 'Malaysia', ku: 'مالیزیا' }, line: { ar: 'باقات محلية', en: 'Local plans', ku: 'پاکێجی ناوخۆیی' } },
]

export const say = (t: Text, locale: Locale) => t[locale] ?? t.ar

/** Places of one kind, in this language: { code, city, line } as the search boxes use them. */
export const placesFor = (kind: Place['kind'], locale: Locale) =>
  places.filter((p) => p.kind === kind).map((p) => ({ code: p.code, city: say(p.name, locale), line: say(p.line, locale), popular: Boolean(p.popular) }))

/** Name for any code (BGW → Baghdad), for results pages and summaries. */
export const placeName = (code: string, locale: Locale) => {
  const p = places.find((x) => x.code === code)
  return p ? say(p.name, locale) : code
}
