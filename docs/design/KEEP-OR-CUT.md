# Keep or cut: the V2 components under Direction A

**Decision (Mustafa, 2026-12-05):**
- Direction A (quiet photography) is the base.
- Keep everything that is useful to the customer and cut only decoration.
- "Restyle to A" means:
  - calmer, with fewer borders and pills, and more space
  - A's type scale
  - flat colour
  - real photos from `assets/brand/` only

**How to read this page:**
- Tell numbers (#1–#16) refer to [AI-TELLS.md](AI-TELLS.md).
- The verdicts are **Keep** (as is), **Restyle** (keep the function, redraw it in A) and **Cut** (decoration; the function, if any, lives elsewhere).
- Where a component moves to a different page, "→ page" says where.

## The components you named

| Component | Verdict | Why (one line) |
|---|---|---|
| **Trip Planner** (`TripPlanner.tsx`, `planner/sheets.tsx`) | **Restyle, keep all functions** | The most useful thing on the site. It keeps tabs, one-way/return, Iraqi airport chips, destination search, dates, passengers and the main button. It now says the truth (#6): the button reads «كمّل حجزك بالتطبيق» and the trip travels into the hand-off sheet as a plain summary. No barcode "boarding pass" (#3, #6) and no pills soup (#8). |
| Service chips «طيران · فنادق · eSIM» (home hero) | **Restyle, merged with the planner tabs** | They were the same three words twice, 60px apart, doing two different things (critique F13). Now they're one row: the chips switch the planner, and each panel links to its service page, so both functions stay. Not an eyebrow above the H1 (#5, an Impeccable ban). |
| Iraqi airport chips | **Restyle** | A real choice, so chips are right here. Arabic name first and the code small (#13). All five fit in two rows at 390, nothing cut off (your point 3). |
| **Departures board** (`DeparturesBoard.tsx`) → /services/flights | **Restyle** | Live Baghdad data is real and nobody else has it. The split-flap animation is cut (#10), statuses that say "unknown" are hidden (#6), and the Arabic city name replaces «Copenhagen» (#13). It moves off the home page, because flights leaving today aren't booking intent (F15). |
| **App preview** (`AppPreview.tsx`) → home or /app | **Restyle** | Real app screens are our best proof. Kept: the step list. Cut: autoplay (Baymard: no auto-rotation), the floating "UI cards" (#3) and the numbered step pills (#1, #8). Steps without a real screenshot become labelled placeholders. |
| **Route map** (`RouteMap.astro`, dotted world + arcs) | **Cut** | A trope (#10): 34 pins in 350px are untappable (F24). Its job, browsing destinations, is done better by the guide cards. |
| **eSIM checker** (`EsimChecker.tsx`) → /services/esim | **Restyle** | It answers the #1 eSIM question. It now writes the answer in words, «حسب نسخة تلفونك» plus the *#06# EID tip, instead of a yellow «?» (#6, F38). |
| **eSIM install guide** (esim page) → /services/esim | **Restyle** | Genuinely useful documentation. Kept: the device and method tabs and the steps. Cut: the drawn mini phones (#3), which become real iPhone/Android settings screenshots or labelled placeholders. Step counter «1/4» added (F41). |
| **Installments schedule** (`Installments.astro`) → /services/payments | **Restyle** | Kept: the 3 / 5 / 10 choice. Cut: the abstract bars with no amounts (#6). It shows the monthly split as text, and a worked example once the team supplies a sample fare (Q42). On home, the two-option payments block replaces it. |
| **Offer tickets with copy code** (`OfferTicket.astro`) | **Restyle** | Real money for the customer. In order: the value first, the condition, the code with «انسخ الكود», the end date, then one action «استخدمه بالتطبيق». Only one card style (#2), and the ticket notch is cut (decoration). The dashed line between value and code stays as the one ticket motif. |
| **Guide cards** (`GuideCard.astro`) | **Restyle** | Destination browsing, the Booking pattern: name under the photo, one fact, one tap. The baked-fade photo crops are cut (#7); real photos only (`assets/brand/`). |
| **Support persona cards** (`PersonaCards.astro`) | **Restyle as contact rows** | Kept: WhatsApp with the topic pre-filled, plus the help search. Cut: the cartoon avatars, the always-on «متصل» dot and the bot-like bios (#12). Real names and hours come back only if the team confirms them (Q44). |
| **App band** (`AppBand.astro`) | **Restyle** | The closing hand-off. One primary action, the three plain steps, «ما عندك SuperQi؟» → the stores, and a QR on desktop. No full volt band (#9) and no three equal buttons (F29). |
| **Hand-off sheet** (`HandoffSheet.astro`) | **Keep, restyle lightly** | The most big-company component on the site. It now carries the trip: the summary of what you planned (route, dates, travellers), the three steps, the button, the no-SuperQi path and the QR on desktop. The overshooting "bounce" easing is cut (detector finding). |

## Everything else in V2

| Component | Verdict | Why (one line) |
|---|---|---|
| Chapter pills («01 · …») (`Section.astro`) | **Cut** | The clearest machine-made sign (#1); the heading carries the section. |
| «رحّال بثواني» bento (home) | **Cut** | Empty fake tiles and an invented support chat (#3). Its three facts already sit in the hero, payments and trust. |
| Drawn UI (`MiniScreen.astro`) and spot illustrations (`illustrations/`) | **Cut** | Fake app UI and invented art (#3); real screenshots replace them, or labelled grey frames. |
| eSIM scroll explainer (`EsimStage.astro`, scroll beats) | **Cut → static steps** | Four screens of scrolling for four sentences, at 0.38 opacity (#10, F37). The same content works as 3 plain steps. |
| eSIM coverage search | **Restyle, held back** | Useful, but only with Rahal's real provider list (Q33). Until then it can't say which countries are covered. Israel was already removed (DF-13). |
| Dual-SIM card («رقمك العراقي للمكالمات / eSIM للإنترنت») | **Restyle** | The strongest eSIM message: it names the Iraqi traveller's real fear. It goes directly under the eSIM H1 (F34). |
| SIM vs eSIM comparison | **Restyle** | Real decision help (the Holafly structure); plain rows. |
| Route cards «رحلات من بغداد» (flights) | **Restyle** | Keep as photo cards, one tap each (16 buttons → 8 taps), with «من بغداد» as the one fact. |
| Airport tiles (flights) | **Cut** | They duplicate the planner's airport chips (F14). |
| Hotels filter demo, skeleton bars, dashed diagrams | **Cut** | Fake loading UI (#3, F43, F45); a real results screenshot replaces them. |
| Star-category cards (hotels) | **Cut** | They explain stars and say nothing about Rahal (F46); the stars also read as a rating (F47). |
| Big-number stats (`CountUp`, «190+», «200+») | **Cut** | The hero-metric template (#4). The facts stay as plain text in the service rows. |
| Partner logo wall (24) | **Restyle** | 8 airline logos at most, in one quiet row (#11). |
| Instagram grid | **Cut** | Old posts with 3D and glow (#11). |
| Fade-up reveals on every card (`Reveal`) and the split H1 (`SplitWords`) | **Cut** | Scattered motion with no purpose (#10). The split H1 also doubled the heading text in the DOM (detector). One authored moment per page at most (Emil). |
| `LottieSlot` | **Cut for now** | No real Lottie assets exist; it comes back only if the team supplies one. |
| Cancellation timeline (payments page) | **Restyle** | Real terms as a two-state line; useful, not decoration. |
| FAQ (`Faq.astro`) | **Keep, restyle** | The convention: rows, one open at a time, an FAQ per service (F27). |
| Breadcrumbs | **Keep** | Wayfinding on inner pages; mirror the chevrons (F44). |
| Header and footer | **Restyle** | Logo on the right, 6 links, language in its own script, a header CTA at every width (F2). |
| Sticky hand-off bar (new) | **Keep** | The hand-off within thumb reach after the hero (F2, F32). |
| `TicketCard`, `Segmented`, `Stepper`, `Sheet` (UI parts) | **Restyle** | The engine parts stay; only their look follows A. The ticket shape survives only in the offer card. |
| Icons (Material filled) | **Restyle** | Lucide outline at a 1.75 stroke matches the real app (DF-11). |

**Net result:** nothing a customer uses is removed. What's cut is decoration:
- the numbering
- the fake UI
- the scroll theatre
- the map
- the stats
- the cartoons
- the Instagram grid
