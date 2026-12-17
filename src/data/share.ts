/**
 * Share cards (Open Graph + Twitter/X) per page type (Dec 17 2026). Base.astro builds the card from the page's
 * `share` prop, so every new route, guide or eSIM country page gets its own picture with no extra work.
 * - `on`: turn the per-page pictures off (every page then uses public/og-default.png).
 * - `width`/`height`: the card size platforms ask for (1200×630); local photos are resized to this width.
 * - `home`, `esim`: photo for those pages (path under src/assets, as in src/lib/images.ts).
 * - Route, guide and eSIM country pages use their destination's travel guide photo: the free Unsplash photo in
 *   src/data/guide-local.ts when there is one, else the guide's own photo in src/data/guides.json.
 * Alt text per language: src/i18n/pages/share.ts.
 */
export const SHARE = {
  on: true,
  width: 1200,
  height: 630,
  /** JPEG quality for share images (0-100). 75 keeps each card well under 200 KB. */
  quality: 75,
  home: 'live/misc/mountain-hero.webp',
  esim: 'live/posts/what-is-rahal-esim-photo.webp',
}
