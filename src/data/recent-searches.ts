/**
 * "Your recent searches" under the homepage finder (Dec 17 2026), the pattern Booking.com, Skyscanner and
 * Airalo use to bring a visitor back to what they looked at last. Saved only in the visitor's own browser
 * (localStorage), never sent anywhere. Turn it off here; copy is in src/i18n/pages/recent-searches.ts.
 */
export const RECENT_SEARCHES = {
  on: true,
  /** How many searches to keep and show, newest first. */
  max: 4,
  /** localStorage key; one list per language so labels stay in the visitor's language. */
  storageKey: 'rahal:recent-searches',
}
