/**
 * Deal alert sign-up (design only, Dec 17 2026): the form sends nothing yet.
 * - `on`: the homepage newsletter slot shows the deal alert form (false = the plain newsletter again).
 * - `interests`: which service chips show, in this order (all picked at first).
 * - `previewNote`: after "Turn on alerts", say plainly that nothing was sent (keep true until it is wired up).
 * Destinations in the "Where to?" list are the cities in src/data/places.ts, with their names in each language.
 * Route pages can pass `route={{ from, to }}` to DealAlert for a price alert on one route.
 */
export const DEAL_ALERT = {
  on: true,
  interests: ['flights', 'hotels', 'esim'] as const,
  previewNote: true,
}
