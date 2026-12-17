/**
 * Route landing pages: /flights/<from>-<to> (e.g. /flights/baghdad-istanbul) in ar, en and ckb, one per origin
 * airport × destination below. Built at deploy time and listed in the sitemap; turn them all off with `on`.
 * - `from`: Iraqi airport codes to build pages from (names come from the shared search, home-finder.ts).
 *   Add 'EBL', 'BSR', 'NJF' or 'ISU' to get pages from those airports too.
 * - `places`: destination code (must exist in home-finder.ts `places`), the URL word, the travel guide slug
 *   (src/data/guides.json) and the eSIM country code (home-finder.ts `countries`, or null when there is none).
 * - `ku`: Sorani city names (home-finder.ts has no Sorani list yet). NEW – review.
 * Prices on these pages are placeholders until the real fares arrive.
 */
export const ROUTE_PAGES = {
  on: true,
  from: ['BGW'],
  places: [
    { to: 'IST', slug: 'istanbul', guide: 'turkiye', esim: 'TR' },
    { to: 'DXB', slug: 'dubai', guide: 'united-arab-emirates', esim: 'AE' },
    { to: 'CAI', slug: 'cairo', guide: 'egypt', esim: 'EG' },
    { to: 'BEY', slug: 'beirut', guide: 'lebanon', esim: 'LB' },
    { to: 'AMM', slug: 'amman', guide: 'jordan', esim: null },
    { to: 'DOH', slug: 'doha', guide: 'qatar', esim: 'QA' },
    { to: 'TBS', slug: 'tbilisi', guide: 'georgia', esim: 'GE' },
    { to: 'GYD', slug: 'baku', guide: 'azerbaijan', esim: 'AZ' },
    { to: 'KUL', slug: 'kuala-lumpur', guide: 'malaysia', esim: 'MY' },
  ],
  /** URL word for each origin airport. */
  fromSlugs: { BGW: 'baghdad', EBL: 'erbil', BSR: 'basra', NJF: 'najaf', ISU: 'sulaymaniyah' } as Record<string, string>,
  ku: {
    BGW: 'بەغدا', EBL: 'هەولێر', BSR: 'بەسرە', NJF: 'نەجەف', ISU: 'سلێمانی',
    IST: 'ئەستەنبوڵ', DXB: 'دوبەی', CAI: 'قاهیرە', BEY: 'بەیروت', AMM: 'عەممان', DOH: 'دەوحە', TBS: 'تبلیسی', GYD: 'باکۆ', KUL: 'کوالالەمپوور',
  } as Record<string, string>,
}
