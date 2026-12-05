# Sources: where every board comes from

The assemble reset ([RAHAL-ASSEMBLE-PROMPT.md](../RAHAL-ASSEMBLE-PROMPT.md)) allows four sources and nothing else:
1. the component system,
2. a recorded block,
3. one Mobbin reference per page (its structure only),
4. a real Rahal asset.

This page records all four for every board. Decisions are AS-xx in [DECISIONS.md](../DECISIONS.md); what was removed from Direction A is in [CUT-LIST.md](CUT-LIST.md).

**Boards:** built from `design/kit/` into `design/boards/assemble/`. Run `node scripts/serve-design.mjs`, then open <http://127.0.0.1:4400/design/boards/assemble/>.

**Local copies of the references:** `docs/design/refs/assemble/` and `docs/design/refs/holafly/`. Like every Mobbin download, they are third-party screenshots: kept locally and gitignored. The Mobbin links below are the citation.

**Side-by-side pairs** (board next to its reference, at 390 and 1440): `docs/design/compare/`, made by `node scripts/assemble-compare.mjs`. They are gitignored for the same reason.

## 1. Component system: shadcn/ui
- Radix base, Maia style, `rtl: true`, Lucide icons. Installed with the shadcn CLI 4.24 into `design/kit/src/components/ui/`.
- Every control on every board is one of these: accordion, aspect-ratio, badge, breadcrumb, button, button-group, calendar, card, carousel, command, dialog, direction, drawer, empty, field, input, input-group, item, kbd, label, navigation-menu, popover, scroll-area, select, separator, sheet, sonner (toast), table, tabs, textarea, toggle, toggle-group, tooltip.
- The brand goes in through tokens only (AS-04). The one change inside the components is the 48px touch-size pass (AS-05).

## 2. Blocks: shadcnblocks (free)
Installed with `npx shadcn add https://www.shadcnblocks.com/r/<name>.json`. The originals are in `design/kit/src/blocks/` and are not built. No text, brand or image was taken from any block; only the layout.

| Block | Its layout | Adapted as (`design/kit/src/components/site/`) | Used on |
|---|---|---|---|
| navbar1 | Logo, menu, actions; a Sheet with the menu on phones | `header.tsx` · SiteHeader (dropdowns and sign-in removed) | every board |
| footer7 | Brand column, three link columns, bordered legal row | `footer.tsx` · SiteFooter (social icons removed: no confirmed links) | every board |
| hero7 | Centred headline, line, action | `sections.tsx` · SearchHero (aligned to the start, the planner as the action) | home, flights, hotels |
| hero1 | Two columns: text and one action, then media | `sections.tsx` · PageHero (badge removed, one action) | inner pages |
| feature72 | Heading, then cards with an image on top, title and text | `sections.tsx` · MediaCard, card style 1 | services, destinations, guides |
| feature3 | A grid of shadcn Cards | `sections.tsx` · OfferCard, card style 2 (the image slot removed) | home, offers |
| process1 | Numbered steps in rows with a top border | `sections.tsx` · Steps (no sticky heading, asterisk or orange) | home, and how-it-works sections |
| logos8 | Heading over one wrapping row of logos | `sections.tsx` · LogoRow (real airline logos) | home |
| faq3 | Heading and line over a single-open accordion | `sections.tsx` · Faq | service pages, help |
| cta10 | A contained band: heading and text, actions inline on desktop | `sections.tsx` · CtaBand (on forest, so the button is the one volt fill) | most boards |
| contact7 | Contact channels as cards with icon, text and link | Help: contact rows (as system Items) | help |
| blog7 | A grid of cards: cover, title, line | Guides grid (as MediaCards) | guides |
| resource1 | An article with a sidebar | The guide's text with its facts beside it | guide |
| list2 | Divided rows: icon, title, line, action | Rows where a page lists items | see each page |
| gallery6 | A heading with a horizontal card row | (installed; used only where a page needs a scrolling row) | see each page |
| download1 | Headline, then one card per platform with a store button | App: the "no SuperQi" store links | app |

## 3. One Mobbin reference per page
We follow each reference's **structure**: the section order, the density, how much sits on one screen and where the main action is. We don't follow its visuals or text.

| Page | Reference (one) | Mobbin | Local copy | What we follow | What we leave out |
|---|---|---|---|---|---|
| Home | **Booking.com home** (iOS app; Booking's web pages aren't on Mobbin) | [search card](https://mobbin.com/screens/0671272e-b4a4-4f71-9297-dcac9d4771ca) · [scrolled](https://mobbin.com/screens/99b38f71-dfb5-4f59-9620-59b925336151) | `assemble/home-booking.webp`, `home-booking-2.webp` | The brand band carries the service tabs; one search card with one field per row; one full-width button; offers come next | Promo card, tab bar, recently viewed |
| Services hub | **Klarna: "Use Klarna anywhere you shop"** | [section](https://mobbin.com/sites/sections/cf36a4b9-52d0-48b3-aac0-92464866df4e) | `assemble/services-klarna.webp` | One heading, then equal product cards, each a photo on top, a name and one link | Product photography style |
| Flights | **KAYAK flights landing** (web; Skyscanner isn't on Mobbin) | [screen](https://mobbin.com/screens/41289ff6-f7ce-459e-8e06-e421e24138b7) | `assemble/flights-kayak.webp` | Headline, then the trip-type row, then one search bar with the button at its end; plain content rows below | Photo collage, bags, recent searches |
| Hotels | **Expedia Stays** (web) | [screen](https://mobbin.com/screens/9bcef1ce-18dd-4032-b718-25e8157d3a68) | `assemble/hotels-expedia.webp` | One search card; one quiet banner; photo cards in a row | Member pricing, extra checkboxes |
| eSIM | **Holafly «ما هي شريحة eSIM وكيف تعمل؟»** (the team's reference; not on Mobbin) | [page](https://esim.holafly.com/ar/what-is-esim/) | `holafly/holafly-390-*.png`, `holafly-1440-*.png` | Question H1 and one action; how it works; install with a method switch and steps; SIM vs eSIM rows; FAQ | Pastel gradients, drawn phones, repeated CTAs |
| Payments | **Klarna Pay in 4** | [hero](https://mobbin.com/sites/sections/48c459e9-c1b8-4854-af5d-6c5e0cd76701) · [how it works](https://mobbin.com/sites/sections/b6f0369a-157c-454f-90a2-fe2b6aaaf160) · [why](https://mobbin.com/sites/sections/04ff8bfb-0282-475b-849f-48a6b8453f88) · [FAQ](https://mobbin.com/sites/sections/e499453d-0087-46e3-bb4b-395cb1503c3d) | `assemble/payments-klarna-hero.webp`, `payments-klarna.webp`, `-2`, `-3` | Outcome headline and one action; three steps; why; FAQ | Phone illustrations, lime highlights |
| Offers | **Booking.com Offers** (iOS) | [screen](https://mobbin.com/screens/eb37f402-5f35-4e9a-bad6-0a3f5acebbf8) | `assemble/offers-booking.webp` | Heading and one line; each card: the value as the title, the conditions, one button, the terms | Card artwork |
| Help | **Klarna Customer service** (Airbnb's help centre isn't on Mobbin) | [section](https://mobbin.com/sites/sections/8f3d7399-ddfb-474d-a5cd-68297227dabf) | `assemble/help-klarna.webp` | Title; "how can we help"; one search field; topic tiles | Icon set (Lucide here) |
| App | **Revolut "Get the Revolut app"** (web) | [QR dialog](https://mobbin.com/screens/6d6cdd5a-a7ac-4578-91a2-a9573e68eecf) · [deep-link page](https://mobbin.com/screens/7b4f7609-bd27-41c8-8a7f-4d067157dad5) | `assemble/app-revolut.webp`, `app-revolut-2.webp` | One headline, one line, the QR on desktop, one alternative | SMS link field |
| Travel guides | **KAYAK Explore destinations** (web) | [screen](https://mobbin.com/screens/b9160f28-486c-423b-8252-d22507ea14ad) | `assemble/guides-kayak.webp` | A heading, then a grid of destination cards: photo, name, one fact | Filters sidebar, prices, hearts |
| Guide template | **Tripadvisor Rome guide** (web) | [hero](https://mobbin.com/screens/f8c4618f-0f70-48ee-8c5b-2a2169270c0d) · [know before you go](https://mobbin.com/screens/e68efbc7-e451-4268-9cf6-6e132e6cb823) · [travel advice](https://mobbin.com/screens/ee4017ed-8f9f-4b47-ab7b-e697a67909f1) | `assemble/guide-tripadvisor*.webp` | Breadcrumb; a photo beside the H1, one intro and one action; then plain headed answers | Reviews, AI planner, ratings |

## 4. Real assets
- **Wordmark:** the live rahal.net SVG (`src/components/ui/Logo.tsx`).
- **IATA badge** and **eight airline logos:** imported from the live site (`src/assets/live/`).
- **Destination photos:** the imported Rahal guide images (`src/assets/live/guides/<slug>-photo.webp`), cropped from the top (AS-08).
- **App screens:** two real crops without the contradicting offer banner (flight search, hotel search); every other screen is a labelled placeholder (Q34).
- **Brand photos:** none yet. Every slot names its file in `assets/brand/` and fills itself when the file arrives (Q48).

## 5. Section by section
Each section in order: what it's built from, and what it follows in the page's reference. The section count is `main`'s direct sections (heroes and closing bands included).

**Home** (6, Booking.com home; merge-round order, DECISIONS AS-18 and AS-20):
1. Search hero: hero7 → SearchHero, plus the planner. **Follows** Booking's brand band with the service tabs, the search card and a full-width button.
2. Banners: the shadcn Carousel (Embla) of the week's promo banners (`banners.json`). **Follows** Booking's "Offers" carousel straight under the search.
3. How booking works: process1 → Steps (three steps with a line each).
4. Services: feature72 → three MediaCards, as rows on phones. The cards are Klarna's product cards.
5. Trust: Items → ClaimList, and logos8 → LogoRow. **Follows** Booking's "Why Booking.com?" cards.
6. App band: cta10 → CtaBand.

**Services hub** (3, Klarna):
1. PageHero (hero1): **follows** Klarna's heading.
2. Four MediaCards (feature72), rows on phones: **follows** Klarna's four equal cards.
3. CtaBand (cta10).

**Flights** (5, KAYAK):
1. SearchHero with the planner on flights only (hero7): **follows** KAYAK's headline, trip-type row and one search bar.
2. Steps (process1), straight under the search (AS-18).
3. Eight destination MediaCards (feature72): **follows** KAYAK's card row.
4. Faq (faq3).
5. CtaBand.

**Hotels** (5, Expedia Stays):
1. SearchHero with the planner on hotels only: **follows** Expedia's search card.
2. The live «كيف يعمل الحجز» as Steps (process1): in Expedia's slot under the search (AS-19).
3. Eight MediaCards (feature72): **follows** "Go beyond your typical stay".
4. Faq (faq3).
5. CtaBand.

**eSIM** (7, Holafly):
1. PageHero (hero1) with one action and a screen slot: **follows** Holafly's question H1.
2. The four live steps (process1): **follows** Holafly's "how it works" slot (AS-18).
3. Phone check (Card, Select, Item): **follows** Holafly's compatibility answer.
4. SIM vs eSIM: dual-SIM as two Items, then a Table: **follows** Holafly's comparison.
5. Tabs iPhone/Android with Steps (process1): **follows** Holafly's method switch and steps.
6. Faq (faq3).
7. CtaBand.

**Payments** (5, Klarna Pay in 4):
1. PageHero (hero1) with one action and a photo slot: **follows** Klarna's hero.
2. Two plain Cards (feature3): **follows** Klarna's ways to pay.
3. Steps `#how` (process1): **follows** "How Pay in 4 works".
4. Faq (faq3): **follows** Klarna's FAQ.
5. CtaBand.

**Offers** (3, Booking.com Offers):
1. PageHero (hero1): **follows** Booking's "Offers" heading and line.
2. OfferCards in hand-off mode (feature3), then one terms line: **follows** Booking's cards and "Terms apply".
3. Ended offers as Items (list2).

**Help** (5, Klarna customer service):
1. PageHero with one search field (hero1, InputGroup): **follows** Klarna's title, "How can we help?" and its search.
2. Topic tiles as plain Cards: **follows** Klarna's tile grid.
3. Questions as one Accordion per topic (faq3).
4. Contact channels as Items (contact7).
5. CtaBand.

**App** (4, Revolut):
1. PageHero (hero1) with the real app crop; the QR on desktop: **follows** Revolut's headline, line and QR.
2. Steps (process1), straight after the hero (AS-18).
3. Two store Cards (download1): **follows** Revolut's one alternative.
4. Faq (faq3).

**Travel guides** (3, KAYAK Explore):
1. PageHero with a search field (hero1): **follows** KAYAK's heading.
2. All 34 guides as MediaCards (blog7 grid): **follows** KAYAK's destination grid.
3. CtaBand.

**Guide template, Türkiye** (5, Tripadvisor):
1. PageHero with the guide photo (hero1): **follows** Tripadvisor's photo beside the H1.
2. Four fact Items, then the one action (AS-19): **follows** "Know before you go".
3. The guide's text with a contents card beside it (resource1): **follows** Tripadvisor's headed answers.
4. Three neighbouring guides as MediaCards (feature72): **follows** the "more" rows.
5. CtaBand.
