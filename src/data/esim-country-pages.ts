/**
 * eSIM country pages: /services/esim/<country> (e.g. /services/esim/turkiye) in ar, en and ckb, one per country
 * on the eSIM list (src/data/esim-destinations.ts). Built at deploy time; turn them all off with `on`.
 * - `index`: country codes whose page search engines may index and the sitemap lists. Empty while plans and
 *   prices are samples and the text is the same on every page (like the route pages). Off pages still open and
 *   are linked from the destinations page, they just carry noindex.
 * - `slugs`: the URL word for a country, where the English name doesn't make a good one. A country with a travel
 *   guide uses the guide's slug (src/data/guides.json) so /travel-guide/<x> and /services/esim/<x> match.
 * - `guides`: country code → travel guide slug, for guides whose English name doesn't match the country's.
 * - `allLanguages`: every country has an Arabic page. English and Kurdish pages are built only for the popular ones:
 *   the "most asked for" row (POPULAR in esim-destinations.ts), countries with a travel guide or a flight route page,
 *   and `popular` below. Set it to true to build every country in all three languages. Where a page isn't built, links
 *   and the language switch open the eSIM results for that country instead.
 * - `plans`: the plan cards on each page (sizes and days; each must be a plan in search-sample.ts, which holds its sample price).
 * - `related`: how many other popular countries to link at the bottom.
 * Copy: src/i18n/pages/esim-country.ts.
 */
export const ESIM_COUNTRY_PAGES = {
  on: true,
  index: [] as string[],
  allLanguages: false,
  popular: ['US', 'KW', 'OM', 'CN', 'KR', 'SG', 'AM', 'CH', 'AT', 'BE', 'CY', 'TN'] as string[],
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
