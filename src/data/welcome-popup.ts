/**
 * Welcome pop-up (Dec 24 2026): the only place for its offer, its pages and its timing. Words are in
 * src/i18n/pages/welcome-popup.ts. The offer is the one live on rahal.net: 25% off a first booking, up to 31,000 IQD.
 * - `on`: false takes the pop-up off the whole site.
 * - `preview`: true while no mailing list is connected. The last step then says plainly that nothing was sent or
 *   saved. Set it to false only once the form really sends (src/scripts/welcome-popup.ts, "Connect here").
 * - `pages`: page ids it may open on, and `prefixes` for families of pages (blog posts, guides). It never opens where
 *   someone is searching, choosing, paying, signing in or looking at their own bookings.
 * - It opens after `screens` screens of scrolling and `seconds` counted from their first scroll, once the scrolling
 *   rests, and not again for `againAfterDays` days. Add ?welcome to an address to open it at once (for showing it to someone).
 */
export const WELCOME = {
  on: true,
  preview: true,
  percent: 25,
  max: 31000,
  screens: 1,
  seconds: 12,
  againAfterDays: 30,
  pages: ['home', 'services', 'flights', 'hotels', 'esim', 'payments', 'offers', 'offers_page', 'travel-guide', 'blog', 'about', 'why-rahal', 'app'],
  prefixes: ['blog_', 'guide_', 'offer_'],
}

export const welcomeOn = (pageId: string) => WELCOME.on && (WELCOME.pages.includes(pageId) || WELCOME.prefixes.some((p) => pageId.startsWith(p)))
