/**
 * Sticky search button on phones and tablets (Dec 17 2026).
 * On long service pages the search sits at the top, so once it scrolls away a small bar at the bottom
 * brings it back in one tap (Booking, Skyscanner and Airbnb all keep their main action in the thumb zone).
 * It shows only below laptop width, only after the search has left the screen, and hides near the footer.
 * Switch it off everywhere with `on`, or per page by removing the page from `pages`.
 */
export type StickyPage = 'flights' | 'hotels' | 'esim'

export const STICKY_CTA: { on: boolean; pages: StickyPage[] } = {
  on: true,
  pages: ['flights', 'hotels', 'esim'],
}
