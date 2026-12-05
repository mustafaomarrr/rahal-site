# Merge plan: one rahal.net from the boards and the V2 site

Mustafa's note (2026-12-06): two versions exist, the assembled boards (`design/kit`, port 4400) and the V2 site (Astro, port 4321). We want **one** result:
- **From the boards:** the calm structure, the shadcn components and each page's reference structure.
- **From V2:** the polish, meaning the transitions and motion that make it feel alive. Only the motion that has a job, measured against Emil Kowalski's rules and our motion tokens.
- **Nothing of V2's problems:** no dotted route lines or linked points on tickets, no invented decorative pieces, no "too many things at once".

The boards now show this merged result: the motion below is already in `design/kit`. After Mustafa approves, the site is rebuilt from the boards (section 6). Until then nothing in `src/` changes.

## 1. The rule for motion
Every animation must answer "what is its job?" with one of: **feedback** (I tapped it), **orientation** (where did this come from, what changed), **continuity** (same thing, new state) or **preventing a jarring change**. "It looks nice" is not a job on a surface people see often.

| Rule | Value | Source |
|---|---|---|
| Durations | instant 120ms (press), fast 200ms (small state), base 320ms (enter/exit), slow 500ms (reveals, sheets) | `src/lib/motion.ts` (unchanged) |
| Easing in | `cubic-bezier(0.22, 1, 0.36, 1)`: strong ease-out | `ease.out` |
| Easing on screen | `cubic-bezier(0.65, 0, 0.35, 1)`: ease-in-out for things that move between places | `ease.inOut` |
| Properties | transform and opacity only; colour for state; never width/height/top/left | Emil, rahal-ui §4 |
| Exits | about 70% of the entry | `exit()` |
| Press | buttons scale 0.96, cards 0.98 | `press` |
| Never | autoplay, loops, scale from 0, `transition: all`, `ease-in` on UI, animation on keyboard-repeated actions | Emil, rahal-ui rule 5 |
| Reduced motion | movement off; opacity and colour changes stay where they explain something | Emil |

In the kit the tokens live in `design/kit/src/index.css` (`--ease-rahal-out`, `--ease-rahal-in-out`, `--duration-*`), with the same values as `motion.ts`.

## 2. Every motion in V2, and what happens to it

| V2 motion (file) | Decision | Job | How it is done now (kit) | Reduced motion |
|---|---|---|---|---|
| Button press `scale(0.96)` (`.btn:active`, `Button.tsx` `whileTap`) | **Keep** | Feedback | shadcn Button: `active:scale-[0.96]`, transform 120ms ease-out. It replaces shadcn's 1px nudge and its `transition-all` | Off |
| Card press (`press.card` 0.98) | **Keep** | Feedback | MediaCard, banners: `active:scale-[0.98]` | Off |
| Reveal on scroll (`[data-reveal]`, opacity + 16px, 500ms; stagger 70ms) | **Keep, quieter** | Orientation: content arrives as you reach it | `Reveal` on section content: opacity + 16px, 500ms ease-out, once, stagger 70ms for at most four children. Never in the first screen, so the main action never waits | Visible at once |
| Segmented control's sliding volt pill (`Segmented.tsx`, `layoutId`) | **Keep** | Continuity: the choice moves, it doesn't blink | The planner's service tabs: one indicator that slides with `transform` (320ms ease-in-out). The tabs are equal width, so only the position moves | Jumps |
| Planner result card (`TripPlanner.tsx`, opacity + 16px) | **Keep the idea** | Prevents a jarring swap | Tab panels fade in (200ms). No ticket card | Kept (opacity) |
| Hand-off sheet: slide up, steps stagger in (`HandoffSheet.astro`) | **Keep the stagger; drop the overshoot** | Explanation: "what happens next" reads in order | The system Drawer (Vaul's iOS curve) and Dialog. The steps fade up 8px, 40ms apart. V2's `cubic-bezier(0.22, 1.12, …)` bounce is gone | No movement |
| Header hides on scroll down, returns on scroll up (`Header.astro`) | **Keep, phones only** | Room on a phone; navigation comes back when you scroll up | translateY(-100%): 200ms out, 320ms in, ease-out. Never while the menu is open, focus is inside it, or within 140px of the top. Desktop keeps it in place (its button is the hand-off) | Stays in place |
| Menu links stagger in (`Header.astro`, 40ms steps, 16px) | **Keep, smaller** | Orientation in the sheet | Rows fade up 8px, 40ms apart, at most six | None |
| Smooth anchor scroll (`html { scroll-behavior }`) | **Keep** | Orientation | Same, including a destination card scrolling up to the search | Instant |
| Island results `enter-rise` (opacity + 12px, 320ms) | **Keep for answers, not for typing** | Prevents a jarring change | The eSIM phone-check answer rises in once per answer. Help and guides search results change on every keystroke, so they don't animate (Emil: never animate what the keyboard repeats) | Instant |
| Copy-code pop `scale(1.06)` + volt flash (`copy.ts`) | **Drop the pop** | — | The hand-off sheet's "تم النسخ" line is the feedback | — |
| Ticket card: dotted route line, airports linked by dots, tear-off stub (`TicketCard.tsx`, `stub-tear`) | **Drop** | Decoration (Mustafa's example) | The trip is a plain line in the sheet: "ذهاب وعودة · بغداد BGW · إسطنبول IST" | — |
| Route map arcs drawing in (`RouteMap.astro`, `routemap.ts`) | **Drop** | Decoration (dotted lines and points) | Cut already (CUT-LIST) | — |
| Departures board flip (`DeparturesBoard.tsx`) | **Drop** | Invented piece, too much at once | Cut already | — |
| App preview phone (`AppPreview.tsx`) | **Drop** | Invented screens | Real app crops only | — |
| eSIM scroll story: sticky stage, SIM, plane, data bars, **endless scanning line** (`EsimStage.astro`, `beats.ts`) | **Drop** | Invented illustration. The scan loops forever (rule 5) | The four live steps, as plain steps | — |
| eSIM SIM→eSIM morph (`esim-morph`) | **Drop** | Decoration | — | — |
| eSIM coverage map pins on a dotted map (`coverage.ts`, `.cov-pin`) | **Drop** | Dotted decoration | "190+ countries" stays as text | — |
| Hotel filter demo, cards re-sorting with FLIP over invented bars (`filters.ts`) | **Drop** | Invented data | — | — |
| Count-up numbers (`counter.ts`, `CountUp.tsx`) | **Drop** | No confirmed numbers (`site.stats` is empty) | — | — |
| Installment chips splitting (`Installments.astro`, `chip-in`) | **Drop** | Invented explainer. The steps already explain who qualifies and how | — | — |
| Payments hero collage: tilted card, wallet, floating badges | **Drop** | Sticker style (brand rule) | One photo slot | — |
| Numbered "chapters" on home sections | **Drop** | Decoration | — | — |
| Guides swipe row with dots (`carousel.ts`) | **Becomes the banner carousel's behaviour** | — | See §4 | — |
| `SplitWords`, `LottieSlot` (unused) | Not ported | — | — | — |

## 3. Page by page
"Boards" means the structure and components of the assembled board. Every page also gets the shared motion: press, reveal, header, and the sheet and menu stagger.

| Page | From the boards | Motion from V2 (beyond the shared set) | Dropped from V2 |
|---|---|---|---|
| **Home** | Booking.com structure, six sections: search hero → **banner carousel** → how booking works → services → trust → app band | Sliding service tabs; panel fade; card press; banner swipe | Departures board, route map, app preview, persona cards, ticket card with dotted route, offer tickets, installment chips, counters, chapter numbers, eSIM morph |
| **Services** | Klarna structure: hero → four services (rows on phones) → band | Card press | — |
| **Flights** | KAYAK structure: search hero → how booking works → destinations → FAQ → band | Destination card → smooth scroll to the search + the filled field highlights once | Departures board, ticket card, mini screens |
| **Hotels** | Expedia structure: search hero → how booking works (live steps) → destinations → FAQ → band | Same as flights | Filter demo with invented bars |
| **eSIM** | Holafly structure: hero → four live steps → phone check → SIM vs eSIM → install → FAQ → band | Phone-check answer rises in | Beats stage and scanning loop, coverage pins, SIM morph |
| **Payments** | Klarna Pay in 4: hero → ways to pay → who qualifies and how → FAQ → band | — | Hero collage, installment chips |
| **Offers** | Booking Offers: hero → active offers → ended (folded) | Copy feedback in the sheet | Ticket-style offer cards |
| **Help** | Klarna customer service: search → topics → FAQ → contact → band | — (results follow typing, so they stay still) | — |
| **App** | Revolut: hero (QR on desktop) → what happens next → no SuperQi? → FAQ | — | App preview |
| **Guides** | KAYAK Explore: hero + search → grid → band | — (results follow typing) | — |
| **Guide** | Tripadvisor: hero (no button) → before you travel (ends with the button) → article → neighbours → band | — | — |

## 4. The banner carousel (new)
- **Where:** home, directly under the search. It replaces the home offers section (home stays at six sections). The same carousel opens the Offers page's active offers, because home's «كل العروض» leads there (critique, Q66).
- **Data:** `banners.json`, one entry per banner:

  | Field | What |
  |---|---|
  | `id` | |
  | `image` | Desktop, 3:1 |
  | `mobileImage` | Optional, 2:1 |
  | `alt` | All the Arabic text in the image |
  | `link` | SuperQi deep link |
  | `utm_campaign` | |
  | `startDate`, `endDate` | Baghdad dates, inclusive |
  | `locale` | |

  The file lives in the kit (`design/kit/src/data/banners.json`) until approval, because `src/` is frozen. It moves to `src/data/banners.json` unchanged. Images go in `assets/banners/`. How to add one: `assets/banners/README.md`.
- **Date filter:**
  - The site is static, so the build keeps only entries in range for today and the next 14 days.
  - A 1 KB script hides any banner outside its range on the visitor's day, so an expired banner disappears even without a new build.
  - The board filters in the browser.
- **Tap:**
  - On a phone the whole banner is the link and opens SuperQi directly (the one-tap rule).
  - On desktop it opens the same hand-off dialog as every other button, with the QR of **that banner's** link: a desktop can't open SuperQi.
  - UTMs: `utm_source=website_banner_home_<id>_<locale>` (the live convention) plus the entry's `utm_campaign`, inside the encoded mini-app path.
- **Carousel:**
  - Built on the shadcn Carousel (Embla).
  - Phones show one banner and a 12% peek of the next (to the left in RTL), with dot indicators. From 768px two sit side by side.
  - Arrows appear only when there is something to scroll to; a carousel that fits shows no controls.
  - No autoplay: the rahal-ui rule bans it, a pause control would add UI, and the peek and dots already say there is more.
- **Accessibility:**
  - The carousel is a region named "عروض رحّال", and each slide reads "1 من 2".
  - Each banner is one link whose name is its `alt`, with a focus ring.
  - Arrow keys move between slides. Tab reaches each banner and scrolls it into view.
  - A polite status line announces the position.
- **Look:**
  - `rounded-2xl` (the radius token), flat, no shadow.
  - The first image loads eagerly and the rest lazily, all with width and height, so the layout never shifts.
- **One hand-off at a time:** banners count as a quiet hand-off (`data-cta-quiet`): the phone's sticky bar hides while one is on screen, and they don't add a second primary next to the search button.

## 5. What the boards change in structure (the UX pass)
`docs/design/UX-PASS.md` has the walk-through and the reasons. In short:
- **"How it works" moves to where the question comes up:** straight after the search on home (after the banners), flights and hotels; straight after the hero on eSIM and App.
- **The steps get real lines** from the live site:
  - booking steps from the live campaign page and the live flights page;
  - the four eSIM steps from the live eSIM page;
  - the hotel steps from the live hotels page.
- **Services, phones:** rows instead of tall photo cards (home and services).
- **Services hub:** no steps of its own.
- **Guide:** the button moves from the hero to the end of "before you travel".
- **Home search:** shows the origin once a destination is set.

## 6. After approval: rebuilding the site
1. **Theme:** the kit's `index.css` tokens go into `src/styles/index.css`, motion tokens included. `motion.ts` stays as the JS mirror.
2. **Components:**
   - `design/kit/src/components/ui` (shadcn) → `src/components/ui`.
   - `components/site` → `src/components/site`.
   - Static sections render at build time as plain HTML, with no JavaScript.
   - Only these hydrate: the planner, the hand-off, the banner carousel, the header menu, accordions and search.
3. **Pages:** one at a time, in this order: home, flights, hotels, eSIM, payments, offers, help, app, guides, guide, services. Each is checked with `npm run shot`, the one-hand-off check and the detector.
4. **Engine kept:** content import, i18n (Arabic, English, Kurdish), the data, the planner logic, `handoff.ts` links and UTMs, the departures API (unused on pages for now), SEO and tests.
5. **New packages for the site (need approval, Q67):** `radix-ui`, `cmdk`, `vaul`, `react-day-picker`, `sonner`, `embla-carousel-react`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`. `motion` and `gsap` stay installed. Nothing in this plan needs GSAP, so it can be removed later.
6. **Budget:** initial JS ≤ 200 KB gzip. The planner and the carousel load when visible.
