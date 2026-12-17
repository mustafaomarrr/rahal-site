# Homepage banner slot

The homepage has one banner slot, under the Flights, Hotels and eSIM services. It shows the design team's finished banners, the same idea as the weekly banners in Rahal inside SuperQi. The website does not draw banners itself. The whole banner is the link: it opens that deal's page on the site, `/deals/<deal>` (rahal.net does its own booking). The deal pages are placeholders for now (`src/pages/[...lang]/deals/[deal].astro`).

- Component: `src/components/banners/PromoBanners.astro` (drop-in: `<PromoBanners locale={locale} page="home" />`)
- Content: `src/data/banners.json` → `home` list. Order in the file = order on the page.
- Art files: `src/assets/banners/`
- Size page for designers: `/lab/banners` (also `/en/lab/banners`). Not indexed, not in the nav.

**Design phase (now):** the three entries have no art, so the slot shows empty frames with the size to export and the safe zone.

## Spec for designers

Every banner is landscape on every screen. Make **3 files per banner, per language**:

| File | Size (px) | Ratio | Where it shows | Shown at (CSS px) | Safe zone (sides / top and bottom) |
|---|---|---|---|---|---|
| `desktop` | 1920 × 640 | 3:1 | laptops and desktops, 1024px and wider | about 1200 wide | 120px / 60px |
| `tablet` | 1536 × 768 | 2:1 | iPad, phones on their side (768–1023px) | 720 to 980 wide | 80px / 60px |
| `phone` | 1080 × 608 | 16:9 | phones, up to 767px | 330 to 400 wide | 60px / 40px |

- **Safe zone:** keep the headline, the big number, the code pill, the CTA and the logo inside it. The area outside can hold background, photo or a cut-out person that bleeds to the edge. Corners are rounded (20px on screen), so nothing important in the corners.
- **Why these sizes:** each file is a little wider than the largest screen it serves at 2x or 3x, so it stays sharp; phone stays 16:9 (not square) so the banner reads at a glance without pushing the page down.
- **Text size, so it's readable:** the phone file shows at about a third of its size. Headline at least **64px** in the 1080 file, small text (dates, terms) at least **36px**. In the desktop file: headline at least 72px, small text at least 28px.
- **Language:** Arabic art reads right to left (headline on the right). English art reads left to right. Kurdish pages use the Arabic art. If there's no English art, the English page shows the Arabic art.
- **Format and weight:** export WebP (or PNG), sRGB, flat brand colours. Aim for desktop ≤ 300 KB, tablet ≤ 250 KB, phone ≤ 180 KB. The site makes AVIF/WebP versions at the right widths by itself.
- **Names:** `<id>-<ar|en>-<desktop|tablet|phone>.webp`, for example `end-year-ar-phone.webp`.

## Add this week's banner (about 2 minutes)

1. Put the files in `src/assets/banners/`.
2. Add (or fill) an entry at the top of `home` in `src/data/banners.json`:

```json
{
  "id": "end-year",
  "active": true,
  "deal": "end-year",
  "endsAt": "2026-12-31T21:00:00Z",
  "alt": { "ar": "the banner's own words", "en": "…", "ku": "…" },
  "art": {
    "ar": { "desktop": "banners/end-year-ar-desktop.webp", "tablet": "banners/end-year-ar-tablet.webp", "phone": "banners/end-year-ar-phone.webp" },
    "en": { "desktop": "banners/end-year-en-desktop.webp", "tablet": "banners/end-year-en-tablet.webp", "phone": "banners/end-year-en-phone.webp" }
  }
}
```

- `deal`: the deal page the banner opens, `/deals/<deal>`. Lowercase letters, digits and dashes.
- `link` (optional): set this to send the banner's button somewhere else, such as an offer page or a deep link. It replaces `/deals/<deal>`.
- `alt`: what the banner says, for screen readers. Copy the banner's own words.
- `startsAt` / `endsAt` (optional): the banner shows only inside this window, and the browser hides it on time even before the next build.
- To take a banner off, set `"active": false` or delete it. With no active banners the slot disappears.

## How it behaves

- Phones and iPad: swipe, with a small peek of the next banner and dots under it.
- Laptops: one banner at the full content width, with dots and arrows.
- Auto-advance is **off** (rahal-ui rule: no autoplay). It's one setting: `<PromoBanners autoplay={6000} />`. It then shows a pause button, pauses on hover and focus, and stops for good once someone swipes.
- Reduced motion: no animation, everything still works.
