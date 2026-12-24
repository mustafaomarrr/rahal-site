/**
 * "Where to go this month" on the homepage (Dec 18 2026; Tripadvisor and Booking.com seasonal picks).
 * Each line is a travel guide (a guide may have two lines for two seasons) (slug from src/data/guides.json) with the months it suits best and why.
 * The homepage shows the guides whose `months` include the current month (Baghdad time), in this order,
 * up to `max`. Change the picks by editing `months`; add a place by adding a line. SAMPLE: the months follow
 * each country's usual weather and season and should be checked by the Rahal team.
 *
 * `why` picks the short line under the card (copy in src/i18n/pages/where-to-go.ts):
 *   sun = warm winter sun, mild = mild weather, cool = cooler than Iraq in summer, beach = beach season,
 *   snow = snow and winter fun, bloom = spring flowers.
 */
export type WhereWhy = 'sun' | 'mild' | 'cool' | 'beach' | 'snow' | 'bloom'
export type WherePick = { guide: string; months: number[]; why: WhereWhy }

export const WHERE_TO_GO = {
  on: true,
  /** How many cards to show for a month. */
  max: 4,
  picks: [
    { guide: 'united-arab-emirates', months: [11, 12, 1, 2, 3], why: 'sun' },
    { guide: 'egypt', months: [10, 11, 12, 1, 2, 3, 4], why: 'sun' },
    { guide: 'qatar', months: [11, 12, 1, 2, 3], why: 'sun' },
    { guide: 'maldives', months: [12, 1, 2, 3, 4], why: 'beach' },
    { guide: 'thailand', months: [11, 12, 1, 2, 3], why: 'beach' },
    { guide: 'saudi-arabia', months: [11, 12, 1, 2], why: 'mild' },
    { guide: 'bahrain', months: [11, 12, 1, 2, 3], why: 'mild' },
    { guide: 'india', months: [11, 12, 1, 2, 3], why: 'mild' },
    { guide: 'georgia', months: [12, 1, 2], why: 'snow' },
    { guide: 'turkiye', months: [4, 5, 6, 9, 10], why: 'mild' },
    { guide: 'jordan', months: [3, 4, 5, 10, 11], why: 'mild' },
    { guide: 'iran', months: [3, 4, 5, 10, 11], why: 'bloom' },
    { guide: 'lebanon', months: [5, 6, 7, 8, 9, 10], why: 'cool' },
    { guide: 'georgia', months: [5, 6, 7, 8, 9, 10], why: 'cool' },
    { guide: 'azerbaijan', months: [5, 6, 7, 8, 9], why: 'cool' },
    { guide: 'malaysia', months: [3, 4, 5, 6, 7, 8, 9], why: 'beach' },
    { guide: 'indonesia', months: [5, 6, 7, 8, 9], why: 'beach' },
    { guide: 'morocco', months: [3, 4, 5, 10, 11], why: 'mild' },
    { guide: 'japan', months: [3, 4, 10, 11], why: 'bloom' },
    { guide: 'greece', months: [5, 6, 7, 8, 9], why: 'beach' },
    { guide: 'italy', months: [4, 5, 6, 9, 10], why: 'mild' },
    { guide: 'spain', months: [4, 5, 6, 9, 10], why: 'mild' },
    { guide: 'portugal', months: [4, 5, 6, 7, 8, 9, 10], why: 'beach' },
    { guide: 'united-kingdom', months: [5, 6, 7, 8, 9], why: 'cool' },
    { guide: 'netherlands', months: [4, 5, 6, 7, 8], why: 'bloom' },
    { guide: 'germany', months: [6, 7, 8], why: 'cool' },
    { guide: 'france', months: [5, 6, 7, 8, 9], why: 'cool' },
  ] satisfies WherePick[],
}

/** The picks for a month (1–12), in data order, up to `max`. */
export const picksFor = (month: number, picks: readonly WherePick[] = WHERE_TO_GO.picks, max = WHERE_TO_GO.max) =>
  picks.filter((p) => p.months.includes(month)).slice(0, max)
