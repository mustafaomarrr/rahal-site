/**
 * eSIM country pages: /services/esim/<country> (e.g. /services/esim/turkiye) in ar, en and ckb, one per country
 * on the eSIM list (src/data/esim-destinations.ts). Built at deploy time; turn them all off with `on`.
 * - `index`: country codes whose page search engines may index and the sitemap lists. Empty while plans and
 *   prices are samples and the text is the same on every page (like the route pages). Off pages still open and
 *   are linked from the destinations page, they just carry noindex.
 * - `slugs`: the URL word for a country, where the English name doesn't make a good one. A country with a travel
 *   guide uses the guide's slug (src/data/guides.json) so /travel-guide/<x> and /services/esim/<x> match.
 * - `guides`: country code → travel guide slug, for guides whose English name doesn't match the country's.
 * - `plans`: the plan cards on each page (sample sizes from the design; prices show as placeholders).
 * - `related`: how many other popular countries to link at the bottom.
 * Copy: src/i18n/pages/esim-country.ts.
 */
export const ESIM_COUNTRY_PAGES = {
  on: true,
  index: [] as string[],
  slugs: {
    US: 'usa',
    GB: 'united-kingdom',
    HK: 'hong-kong',
    MO: 'macau',
    PS: 'palestine',
    CI: 'cote-divoire',
    CD: 'dr-congo',
    CG: 'congo',
    BA: 'bosnia-and-herzegovina',
    VC: 'saint-vincent-and-the-grenadines',
    KN: 'saint-kitts-and-nevis',
    LC: 'saint-lucia',
    ST: 'sao-tome-and-principe',
    TT: 'trinidad-and-tobago',
    AG: 'antigua-and-barbuda',
    BQ: 'caribbean-netherlands',
    VA: 'vatican-city',
    MM: 'myanmar',
  } as Record<string, string>,
  guides: { AE: 'united-arab-emirates' } as Record<string, string>,
  plans: [
    { gb: 1, days: 7 },
    { gb: 3, days: 15 },
    { gb: 5, days: 30 },
    { gb: 10, days: 30 },
    { gb: 20, days: 30 },
    { gb: 0, days: 15 },
  ],
  related: 8,
}
