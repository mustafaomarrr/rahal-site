/**
 * Route landing pages: /flights/<from>-<to> (e.g. /flights/baghdad-istanbul) in ar, en and ckb, one per origin
 * airport × destination below. Built at deploy time and listed in the sitemap; turn them all off with `on`.
 * - `from`: Iraqi airport codes to build pages from (names in all three languages come from src/data/places.ts).
 *   Add 'EBL', 'BSR', 'NJF' or 'ISU' to get pages from those airports too.
 * - `places`: destination code (must exist in src/data/places.ts as a city), the URL word, the travel guide slug
 *   (src/data/guides.json) and the eSIM country code (home-finder.ts `countries`, or null when there is none).
 * - `priceAlert`: show the price alert sign-up for the route at the bottom of each page (design only, sends nothing).
 * Prices on these pages are placeholders until the real fares arrive.
 */
export const ROUTE_PAGES = {
  on: true,
  priceAlert: true,
  from: ['BGW'],
  /**
   * Search engines: a route page is indexed and listed in the sitemap only when its place has `index: true`.
   * All are off while fares are placeholders and the copy is the same on every route; switch a route on once it
   * has real fares or its own text. Off pages still open and are linked, they just carry noindex.
   */
  places: [
    { to: 'IST', slug: 'istanbul', guide: 'turkiye', esim: 'TR', index: false },
    { to: 'DXB', slug: 'dubai', guide: 'united-arab-emirates', esim: 'AE', index: false },
    { to: 'CAI', slug: 'cairo', guide: 'egypt', esim: 'EG', index: false },
    { to: 'BEY', slug: 'beirut', guide: 'lebanon', esim: 'LB', index: false },
    { to: 'AMM', slug: 'amman', guide: 'jordan', esim: null, index: false },
    { to: 'DOH', slug: 'doha', guide: 'qatar', esim: 'QA', index: false },
    { to: 'TBS', slug: 'tbilisi', guide: 'georgia', esim: 'GE', index: false },
    { to: 'GYD', slug: 'baku', guide: 'azerbaijan', esim: 'AZ', index: false },
    { to: 'KUL', slug: 'kuala-lumpur', guide: 'malaysia', esim: 'MY', index: false },
  ],
  /** URL word for each origin airport. */
  fromSlugs: { BGW: 'baghdad', EBL: 'erbil', BSR: 'basra', NJF: 'najaf', ISU: 'sulaymaniyah' } as Record<string, string>,
}
