---
name: rahal-ui
description: UI and UX rules for the Rahal website (rahal.net), covering colours, soft-corner buttons, icons, Arabic right-to-left, phone-first layout, motion, booking and payment patterns, and a list of ideas already refused. Use for any layout, component, style, icon, copy or animation work on the Rahal site.
---

# Rahal UI/UX

Rules as decided up to 2 January 2027. They win over `PRODUCT.md`, `README.md`, `docs/`, `design/`, and the general advice in the `impeccable` and `emil-design-eng` skills. The designer's newest word wins over this file.

**The look:** an established travel company, calm and minimal, with Rahal's own touch. Improve the site, don't redesign it. Visitors are adults of all ages, many booking online for the first time, so the next step is always obvious.

**One look on every page.** The best examples are flight results, the ticket page, the hotel page and checkout (`src/components/astro/flights/FlightResults.astro`, `src/pages/[...lang]/flight/[id].astro`, `hotel/[id].astro`, `checkout.astro`).

## 1. Colour
Tokens are in `src/styles/index.css`. Use them, never raw hex.

| Token | Hex | Use |
|---|---|---|
| `forest` | #003E2B | text, the line on a picked thing, and every ordinary main button (`.btn-primary`, `.btn-forest`) |
| `mint` | #E5FFE4 | whatever is picked (row, day, filter, tab), the strip that names a group, small tags, the footer |
| `volt` | #00FF99 | **the next step:** the one button that moves the trip on (`.btn-go`). Nowhere else on a light page. Never text, a line or an icon on white (1.3 to 1) |
| `paper` | #FFFFFF | the page and its cards |
| `ink-60` | forest at 72% | secondary text (lighter fails contrast) |
| `grey-50` to `grey-300` | | quiet surfaces, thin lines, borders |

- **Volt is one button a page:** search, continue, buy, pay. Its words are forest and bold (9.1 to 1), and its words say what happens, because volt's own edge is faint on white. A button that repeats on every row ("Choose") stays forest, and so do help, sign in, copy and close. A page with no next step has no volt: numbers and round icon spots are mint. On dark areas (the airports board) volt may also be a live light or a number.
- Mint means "picked". Don't put it on a button that isn't picked, and use `--color-tint` for it. A picked thing also gets a thin forest line or bold text, so colour is never the only sign.
- Dark green was overused. For a coloured area, think mint first.
- Orange belongs to Maktab Rahal and careers only.
- Status colours (`success`, `warning`, `info`, `danger`) always come with words.
- **Flat only:** no gradients, glow, shadows, bevels or glass. Depth comes from thin lines, white on grey, and space. (The phone's floating bar is the one exception: it is the Rahal app's own.)

## 2. Shape, type, buttons
- **Buttons have soft corners:** `--radius-control` (12px), a 1px border, at least 48px tall. Never pills. Filters, tabs and chips have the same corner. Only round things are round: a photo of a person, a flag, an arrow or X button, a radio.
- One main button per view: `.btn-go` when it moves the trip on, else forest with white words. The rest are outline or grey. The same button looks the same on every row.
- Other corners: fields 8px, small labels 6px, cards 16px, sheets 24px (`--radius-field`, `-tag`, `-card`, `-sheet`).
- Font: Graphik Arabic, weights 400, 500, 700. Booking pages use `--text-title` for the page title, 16px for text, 14px and 12px for details. A page's text is never bigger than the homepage's.
- Prices use `--font-price` (small currency) and `tabular-nums`.
- Parts of one kind match: same width, same alignment, same icon style.

## 3. Icons and pictures
- Order: Rahal's own SVGs (`src/assets/services/`, `src/lib/app-bar-icons.ts`), then Phosphor (`src/lib/icons.ts`, `line-icons.ts`). **Never draw an icon.** Rahal's coloured service icons are for the four services (search tabs, the phone menu's squares); menus and lists use the Phosphor lines.
- Never mix coloured and plain icons in one list.
- Real photos only. Homepage banners are one size, 2400 × 1200 (see `src/data/home-banners.ts`).

## 4. Arabic and right-to-left
- Arabic first, then English (`/en`, left to right) and Kurdish Sorani (`/ku`). Every text exists in all three.
- Logical utilities only: `ms- me- ps- pe- start- end- text-start text-end`. Never left or right.
- Mirror directional icons (arrows, chevrons, back), never logos, checkmarks, clocks or phones. `<Icon>` does it by itself.
- Latin runs inside Arabic (eSIM, BGW, codes, phone numbers) go in `<bdi>` or `.ltr`.
- Never split Arabic words into letters. No letter-spacing, no italics.
- Body line-height 1.6 or more, headings 1.25 to 1.4.
- Accept Arabic and Persian digits in every field (`src/lib/digits.ts`).
- Calendar days are full names, Saturday to Friday.

## 5. Phone first (390px)
- `.container-x` gives the side space: 20px on phones, 40px on laptops, 1280px at most.
- Touch targets 48 × 48px. 44px only for small repeated controls such as page numbers.
- The main button is in thumb reach. Nothing works by hover alone. Respect the safe area at the bottom.
- Fields: text 16px or more (stops iOS zoom), a visible label, the error in words next to the field.
- Nothing scrolls sideways except a row made for it, which shows a peek of the next card and where you are.
- A list that opens over the page fits the screen and scrolls inside, on a short laptop too.
- WCAG 2.2 AA: keyboard, visible focus, screen reader names, focus returned when a sheet closes.

## 6. Patterns
- **Header:** always in view while the page scrolls. Its height is `--hdr`; whatever sticks under it uses that. Languages show as AR, EN, KU.
- **Homepage:** short. Sections are switched in `src/data/home.ts`; add one only when asked. Service pages open with the homepage's top: picture, headline, search card.
- **Footer:** mint, few clear columns, no payment logos, no giant wordmark.
- **Long lists:** page numbers (`Pager.astro`), never "show all".
- **Loading:** every search shows the whole-logo loader; a button that works shows the thin ring (`src/scripts/loader.ts`). Waiting content is flat grey blocks, no shimmer.
- **Removing something:** ask first with the "are you sure" box (`src/scripts/sure.ts`).
- **Bookings page:** حجوزاتي, "My bookings". Plain and small, no big tabs.
- **Hotels:** ratings are drawn as stars, never circles. No guest scores until there is a real source.
- **Payment:** SuperQi only, in full or in instalments (`src/data/payments.ts`). No card form, no other wallets.
- **Rahal has no app of its own:** say "Rahal in SuperQi", never "download the Rahal app".
- **Pop-up:** blog pages only, after scrolling, small and easy to close.
- **Truth:** every made-up price carries أسعار تجريبية (`samplePrices` in `src/i18n/ui.ts`). Never call sample data live. No invented numbers, reviews or partners.

## 7. Motion
Plain CSS and small scripts. Motion, GSAP, Lottie and Lenis are in `package.json`, but no page uses them; `references/motion-recipes.md` is from that older version, so don't follow it.

| For | Time |
|---|---|
| Press: buttons shrink to 0.96, cards to 0.98 | 0.12s |
| Colour, hover, small changes | 0.2s |
| Lists, windows and sheets opening | 0.2 to 0.4s, closing faster |
| Sections appearing (`data-reveal`): 12px and a fade, 50ms apart | 0.3s |

- Curve: `--ease-out-rahal` for things arriving, `--ease-in-out-rahal` for things moving between places.
- Every movement has a job: feedback, where something came from, or what changed. Otherwise delete it.
- Animate `transform` and `opacity` only. Nothing loops except loading. Rows never move by themselves.
- Scrolling stays the phone's own: nothing slows it or takes it over.
- Heavy things (maps) load only when needed. With reduced motion everything is still there and readable.

## 8. Tried and refused: don't bring back
- A 3D homepage; a drawn homepage top with landmarks; a flat map in place of the travel guide's globe.
- In the header: a big menu panel with photos, a grey boxed header, airports, "الشركة" as a menu name, "من نحن" as a menu's title, the blog inside the travel guide menu.
- A separate airports page; a plain table for the airports board.
- "Show all" buttons; price tracking (تابع الأسعار); flights, hotels and eSIM tabs in the phone's bottom bar.
- The whole Rahal logo as a button's loader.

## 9. Before saying "done"
1. Look at it yourself at 390, 768, 1024, 1280 and 1440, in Arabic, English and Kurdish (longer words break first), and once with reduced motion.
2. Colours from tokens, mint only on picked things and small spots, one volt button at most, soft corners, no shadow or gradient, no drawn icon.
3. Right-to-left correct, no sideways scroll, no console errors, touch targets and keyboard work.
4. Nothing invented, samples marked, all three languages written.
5. The checks in `CLAUDE.md` pass.
