/**
 * "Welcome back" on the homepage (Dec 18 2026), what Booking.com and Airbnb show returning visitors:
 *  - Recently viewed: hotel and eSIM plan pages this browser opened (newest first).
 *  - Popular from your city: cheapest places from Baghdad, Erbil, Basra or Najaf (src/data/explore.ts),
 *    for the city the visitor picks. The pick is remembered; until then it follows their last flight search.
 * "Continue your search" is the recent-searches chips under the finder (src/data/recent-searches.ts).
 *
 * Everything is kept in the visitor's own browser (localStorage) and never sent anywhere. A first-time visitor
 * (nothing saved yet) never sees this block, so the homepage stays clean. Copy: src/i18n/pages/home-personal.ts.
 */
export const HOME_PERSONAL = {
  on: true,
  /** Popular from your city. Off since Dec 24 2026: the homepage's one row of places does that job. */
  popular: false,
  /** How many viewed pages to keep and show, newest first. */
  viewedMax: 8,
  /** localStorage keys. Viewed pages: one list per language so titles stay in the visitor's language. */
  viewedKey: 'rahal:viewed',
  cityKey: 'rahal:home-city',
  /** How many places to show per city, cheapest first. Places with a direct flight from that city come first. */
  popularCount: 6,
}

/** Page kinds that record a visit, and the icon each shows on its card. */
export const VIEWED_KINDS = { hotel: 'hotel', esim: 'sim' } as const
export type ViewedKind = keyof typeof VIEWED_KINDS
