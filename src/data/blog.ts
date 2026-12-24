/**
 * Blog settings (Dec 24 2026). Posts come from src/data/posts.json (written by the importer, don't edit it) and their
 * photos from src/data/photos.ts; everything the blog adds on top is set here, so a new post works with no code change.
 *
 * - `lead`: posts at the top of /blog and the category pages, in this order. Posts left out (or not in the page's
 *   language) are skipped and the newest ones fill the space.
 * - `topics`: the order of the topic filter. A post's topics come from three places: POST_TOPICS below, the services of
 *   the offer with the same slug (src/data/offers.json), and 'places' for a post about one destination.
 * - `placePhotos`: a heading or list item that starts with a place (a country or city from the travel guides and
 *   places.ts) gets that place's photo and links to its flights and guide.
 * - `emoji`: false drops emoji from the imported titles and texts when they are shown.
 */
export type BlogTopic = 'places' | 'flights' | 'hotels' | 'esim' | 'instalments'

export const BLOG = {
  lead: ['new-year-travel-destinations-iraqis', 'istanbul-tourist-places', 'cheapest-travel-destinations-iraqis-2026'] as string[],
  leadCount: 3,
  related: 3,
  /** The contents list shows from this many headings. */
  contentsFrom: 3,
  wordsPerMinute: 200,
  topics: ['places', 'flights', 'hotels', 'esim', 'instalments'] as BlogTopic[],
  placePhotos: true,
  emoji: false,
}

export const POST_TOPICS: Record<string, BlogTopic[]> = {
  'new-year-travel-destinations-iraqis': ['places'],
  'family-travel-from-iraq': ['places'],
  'cheapest-travel-destinations-iraqis-2026': ['places'],
  'rahal-guide-best-destinations-from-iraq-may': ['places'],
  'summer-shakar-latin-america-rahal-ambassador': ['places'],
  'best-budget-airlines-from-iraq': ['flights'],
  'what-is-rahal-esim': ['esim'],
  'installments-with-zero-fees': ['instalments', 'flights', 'hotels'],
  'budget-travel-for-iraqis-2026': ['places', 'instalments'],
}

/** Other spellings of a place that posts use, next to the names in guides.json and places.ts (ISO country code). */
export const PLACE_ALIASES: Record<string, string> = {
  turkey: 'TR',
  'united arab emirates': 'AE',
  'the uae': 'AE',
  'جزر المالديف': 'MV',
}
