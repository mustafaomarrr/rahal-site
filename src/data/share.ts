/**
 * Share cards (Open Graph + Twitter/X) per page type (Dec 17 2026). Base.astro builds the card from the page's
 * `share` prop, so every new route, guide or eSIM country page gets its own picture with no extra work.
 * - `on`: turn the per-page pictures off (every page then uses public/og-default.jpg).
 * - `width`/`height`: the card size platforms ask for (1200×630). Local photos are cropped to it; a photo smaller
 *   than that is skipped and the page falls back to public/og-default.jpg.
 * - `home`: photo for the homepage; `esim`: picture per language for the eSIM page (a language left out uses the
 *   default card). Paths are under src/assets, as in src/lib/images.ts.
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
  /** Rahal's own 1200×630 eSIM cover; its words are Arabic, so only the Arabic page uses it for now. */
  esim: { ar: 'live/posts/what-is-rahal-esim.webp' } as Partial<Record<'ar' | 'en' | 'ku', string>>,
}
