/**
 * Explore anywhere (Skyscanner "Everywhere", Google Flights "Explore"): every place people can fly to from
 * Baghdad, Erbil, Basra or Najaf, sorted by the lowest fare for a month or a weekend.
 *
 * SAMPLE DATA for the design, until the booking API: `fare` is a sample round-trip fare per person from Baghdad
 * in IQD, `direct` lists the sample airports with a direct flight, and `origins` nudges the fare per airport.
 * The day-by-day price curve is the same one the results pages use (src/lib/day-price.ts), so a fare shown here
 * matches the date strip on the route's results page.
 *
 * Visa tags are not stored here: they come from each country's travel guide (src/data/guides.json, `visa.kind`),
 * which is Rahal's own content, so the two never disagree.
 *
 *  - Add a destination: add one line, with a city code from src/data/places.ts and a guide slug from guides.json.
 *  - `at` is [longitude, latitude] of the city, for the map.
 */
/**
 * Search engines: `index: false` keeps /explore out of search results and the sitemap while every fare is sample
 * data. Set it to true once the fares come from the booking API.
 */
export const EXPLORE_PAGE: { index: boolean } = { index: false }

export type ExploreOrigin = { code: string; at: [number, number]; factor: number }
export type ExploreDest = { code: string; guide: string; at: [number, number]; fare: number; direct: string[] }

/** Iraqi airports to explore from, in order. `factor` is a sample fare nudge per airport. */
export const exploreOrigins: ExploreOrigin[] = [
  { code: 'BGW', at: [44.23, 33.26], factor: 1 },
  { code: 'EBL', at: [43.96, 36.24], factor: 1.04 },
  { code: 'BSR', at: [47.66, 30.55], factor: 1.03 },
  { code: 'NJF', at: [44.4, 31.99], factor: 1.02 },
]

const ALL = ['BGW', 'EBL', 'BSR', 'NJF']
export const exploreDests: ExploreDest[] = [
  { code: 'IST', guide: 'turkiye', at: [28.98, 41.01], fare: 420000, direct: ALL },
  { code: 'DXB', guide: 'united-arab-emirates', at: [55.27, 25.2], fare: 330000, direct: ALL },
  { code: 'CAI', guide: 'egypt', at: [31.24, 30.04], fare: 460000, direct: ['BGW', 'EBL'] },
  { code: 'BEY', guide: 'lebanon', at: [35.5, 33.89], fare: 300000, direct: ALL },
  { code: 'AMM', guide: 'jordan', at: [35.93, 31.95], fare: 280000, direct: ['BGW', 'EBL', 'BSR'] },
  { code: 'DOH', guide: 'qatar', at: [51.53, 25.29], fare: 360000, direct: ALL },
  { code: 'BAH', guide: 'bahrain', at: [50.59, 26.23], fare: 340000, direct: ['BGW', 'NJF'] },
  { code: 'IKA', guide: 'iran', at: [51.39, 35.69], fare: 260000, direct: ['BGW', 'BSR', 'NJF'] },
  { code: 'TBS', guide: 'georgia', at: [44.78, 41.72], fare: 390000, direct: ['BGW', 'EBL'] },
  { code: 'GYD', guide: 'azerbaijan', at: [49.87, 40.41], fare: 410000, direct: ['BGW'] },
  { code: 'KUL', guide: 'malaysia', at: [101.69, 3.14], fare: 980000, direct: [] },
  { code: 'BKK', guide: 'thailand', at: [100.5, 13.76], fare: 1050000, direct: [] },
  { code: 'DPS', guide: 'indonesia', at: [115.22, -8.65], fare: 1350000, direct: [] },
  { code: 'MLE', guide: 'maldives', at: [73.51, 4.18], fare: 1150000, direct: [] },
  { code: 'LHR', guide: 'united-kingdom', at: [-0.13, 51.51], fare: 1250000, direct: [] },
]

/** Sample rules: a month search looks at trips of `nights` nights; a weekend is Thursday to Saturday, the next `weekends`. */
export const exploreRules = { nights: 7, weekends: 4, months: 12, budgetStep: 50000 }
