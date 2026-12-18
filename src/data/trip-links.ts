/**
 * Links between a destination's pages (Dec 17 2026), the way big travel sites connect them: a travel guide links to
 * its flights, hotels and eSIM; a route page links to its guide, hotels and eSIM; a blog post about a place gets a
 * small "Plan this trip" box. Everything comes from src/data/places.ts (cities and their `country`), the route pages
 * (src/data/route-pages.ts) and the guides (src/data/guides.json), so a new city or guide links itself.
 *
 * - `from`: the airport flight links start from.
 * - `esimCountryPath`: leave null to link each country's own eSIM page (src/lib/esim-country-pages.ts); set a
 *   function to send eSIM links somewhere else. Countries with no page open the eSIM results for that country.
 * - `blogBox` / `blogSkip`: the "Plan this trip" box on blog posts, and categories that never get it (offers).
 * - `postCountry`: set a post's country by hand ('' hides the box). Others are found from the post's title and URL.
 * - `GUIDE_COUNTRY`: the ISO country each travel guide is about. Add one line for a new guide.
 */
export const TRIP_LINKS = {
  on: true,
  from: 'BGW',
  esimCountryPath: null as ((iso: string) => string) | null,
  blogBox: true,
  blogSkip: ['offers'] as string[],
  postCountry: {
    'giza-pyramids-secrets': 'EG', // Giza is not a city in places.ts
    'summer-shakar-latin-america-rahal-ambassador': '', // "أمريكا اللاتينية" is not the United States
  } as Record<string, string>,
}

export const GUIDE_COUNTRY: Record<string, string> = {
  netherlands: 'NL', greece: 'GR', usa: 'US', bahrain: 'BH', india: 'IN', lebanon: 'LB', sweden: 'SE', jordan: 'JO',
  japan: 'JP', portugal: 'PT', russia: 'RU', 'cape-verde': 'CV', 'saudi-arabia': 'SA', germany: 'DE', spain: 'ES',
  morocco: 'MA', argentina: 'AR', 'united-arab-emirates': 'AE', turkiye: 'TR', maldives: 'MV', malaysia: 'MY',
  iran: 'IR', thailand: 'TH', egypt: 'EG', azerbaijan: 'AZ', georgia: 'GE', syria: 'SY', qatar: 'QA', indonesia: 'ID',
  'united-kingdom': 'GB', france: 'FR', italy: 'IT', canada: 'CA', mexico: 'MX',
}
