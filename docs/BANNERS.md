# Homepage promo banners

The banners at the top of the homepage replace the search bar. Each one opens the handoff sheet and then Rahal inside SuperQi (UTM placement `promo_banner`).

- Component: `src/components/banners/PromoBanners.astro` (drop-in: `<PromoBanners locale={locale} page="home" />`)
- Weekly content: `src/data/banners.json` → `home` list. Order in the file = order on the page.
- Review page with the three directions: `/lab/banners` (also `/en/lab/banners`, `/ku/lab/banners`). Not indexed, not in the nav.

## Design phase (now)

The homepage shows four placeholder boarding passes (`draft-*` entries: flights, hotels, eSIM, installments), alternating forest and mint. Every text starts with ✎. The real entries sit below them with `"active": false`. When content is ready, switch the real ones on and delete the drafts.

## Swap in this week's banner (about 2 minutes)

The homepage uses the **boarding pass** style (`kind: "ticket"`), chosen on Dec 17. It is built in code, so no picture is needed and it reads in Arabic, English and Kurdish.

1. Make sure the offer is in `src/data/offers.json` with `"status": "active"`, its code and its titles.
2. Add one entry at the top of `home` in `src/data/banners.json`:

```json
{
  "id": "winter-sale",
  "kind": "ticket",
  "active": true,
  "offer": "the-offer-slug",
  "value": { "ar": "25", "en": "25K", "ku": "25" },
  "unit": { "ar": "ألف د.ع", "en": "IQD", "ku": "هەزار دینار" },
  "endsAt": "2026-12-31T23:59:00+03:00"
}
```

3. Push. Vercel rebuilds the site.

To show the team's own picture instead, use `"kind": "art"` with `"art": "live/posts/winter-sale.webp"` (exported at **1600×840**) and `"artLocales": ["ar"]`.

## Kinds

| kind | What it shows | Needs |
|---|---|---|
| `art` | The team's own banner image, whole banner tappable | `art`, `offer` |
| `ticket` | A coded boarding pass: title, copyable code, big value in the stub | `offer`, `value`, `unit` |
| `esim` | Rahal eSIM: live eSIM line, 190+ countries, signal bars | nothing |
| `guide` | A blog post as "where to go": headline, cities, arch photos | `post`, `places` |

- `artLocales: ["ar"]` means the art has Arabic text baked in. English and Kurdish visitors then see the coded `ticket` version of the same offer automatically, so nobody sees a banner they can't read.
- `endsAt` (with time zone) shows a live countdown and hides the banner after that moment, even before the next rebuild. `startsAt` hides it until that moment.
- `active: false` hides an entry without deleting it.
- An `offer` whose status is not `active` is skipped.

## Rules the component follows

- Brand: four flat colours, volt only as a fill or one key word on forest, no gradients, glow or shadows.
- Mobile first: one banner plus a peek of the next, native swipe (scroll-snap), 48px targets, dots and arrows.
- RTL first: forward is right to left; keyboard arrows and the dots follow the reading direction.
- No autoplay by default (rahal-ui rule). `autoplay={6000}` turns on auto-advance with a visible pause button; it pauses on hover, focus, when off screen, and stops for good once someone swipes or taps an arrow.
- Motion: the rail arrives once, the active banner's words settle in, banners shrink slightly as they leave focus (scroll-driven, CSS only). Everything is off with reduced motion.
- Works without JavaScript (plain swipe row).
