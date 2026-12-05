# Critique of the frozen V2 pages: all findings

These findings come from Impeccable Assessment A (two isolated reviewers, 5 Dec 2026). They are kept as the checklist for the rebuild in brief §7. Each line gives the ID · priority · heuristic · where · what's wrong → fix.

- **Screenshots:** `docs/design/shots/current/`.
- **Priority:** P0 blocks the task, P1 is major, P2 is minor, P3 is polish.
- **Heuristic:** H1–H10 are Nielsen's heuristics (1 status, 2 real world, 3 control, 4 consistency, 5 error prevention, 6 recognition, 8 minimalist, 9 recovery, 10 help).

**Scores:**

| Page | Score |
|---|---|
| Home | 19/36 |
| eSIM | 23/36 |
| Flights | 20/36 |
| Hotels | 19/36 |

## Home and eSIM

| ID | P | H | Where | What's wrong → fix |
|---|---|---|---|---|
| F1 | P1 | 2 | home-390-02 | The H1 is a slogan; nothing in the first 844px says SuperQi, dinars or installments → put the offer sentence in the hero |
| F2 | P1 | 8 | home-390 header | No hand-off at 390 (the header button is `hidden sm:inline-flex`); the first one is at y≈4,500 → compact header button and a sticky bar |
| F3 | P1 | 6 | planner | No field reaches the app (`handoff.ts` passes no trip data) → make the hand-off primary; planner optional until the deep link takes parameters (Q3) |
| F4 | P1 | 5 | «جهّز رحلتك» | The biggest button errors until the form is filled, then "prints" a ticket (2 extra taps) → allow the hand-off from any state |
| F5 | P2 | 2 | planner card | «نجهّز بطاقتك» reads as the Qi Card; the ticket can pass for a booking → «ملخص رحلتك» plus a "this is not a booking" line (approval) |
| F6 | P2 | 9 | planner error | The message names no field; the red outline is the only cue → inline text under each field |
| F7 | P1 | 2 | «حمل التطبيق», «حمّل رحّال…» | Suggests a separate app in the stores → «افتح رحّال في سوبركي»; store links only under «ما عندك SuperQi؟» |
| F8 | P2 | 4 | all hand-offs | 7 labels and 3 styles for one action → one verb, one style |
| F9 | P1 | 4 | home-04 screenshot vs home-10 offer | AHLAN31 shows as 25% and as 31K IQD → new screenshot; confirm the terms |
| F10 | P1 | 5 | home-03/-05/-09/-13 | Installments pitched 5 times; eligibility buried → one approved eligibility line next to every mention |
| F11 | P2 | 8 | home-09 widget | Abstract bars, no amounts → a worked example with a fare the team supplies |
| F12 | P2 | 6 | home-05 tabs | The 4th tab is off-screen at 390 → 2×2 grid, or drop it |
| F13 | P2 | 4 | home-02 | Service chips and planner tabs say the same thing → remove the chips |
| F14 | P2 | 8 | home-02/-05/-08 | Turkey ×3 and UAE ×3; 600px sources with a watermark and a baked-in fade → clean originals, one image per place |
| F15 | P2 | 8 | home-07 board | Off the core path; Baghdad only; mostly «بانتظار التحديث» → move it to /services/flights; origin switch |
| F16 | P2 | 3 | board arrows | Icon only; jumps about 5,000px up → a visible «خطّط» label; open the planner in place |
| F17 | P3 | 4 | board | A «Copenhagen» row in Latin script with no action → translate it from the IATA code |
| F18 | P3 | RTL | board time | Reads «م 3:02» → isolate only the digits |
| F19 | P2 | 1 | home-12 agents | Always «متصل»; cartoon avatars; bot-like bios → real photos or initials, real hours, approved wording |
| F20 | P2 | 8 | home-11 trust | Scope numbers and 24 logos; IATA is the weakest card → IATA first; 8 logos at most |
| F21 | P2 | 8 | home-1280-11 | Old 3D and glow Instagram posts in the trust block → remove, or show the latest 3 |
| F22 | P2 | 5 | home-03 bubbles | An invented support exchange → remove, or use approved copy |
| F23 | P2 | 8 | home | 11 sections, 16 screens; SuperQi said 5 times, dinars 6, installments 5 → about 6 sections |
| F24 | P2 | 6 | home-08 map | 34 pins packed into 350px → list view under 640px |
| F25 | P3 | 4 | site | «Super Qi», «SuperQi», «سوبركي» → one spelling per language |
| F26 | P3 | 2 | IATA line | Means nothing to Arabic-only readers → short explanation (approval) |
| F27 | P3 | layout | home-1280-04/-06 | Phone and steps sit about 370px apart; the checker floats → pull each pair together |
| F28 | **P0** | 5 | eSIM-08 coverage | «إسرائيل / Israel» showed as covered → **fixed** (IL removed); real provider list (Q33) |
| F29 | P1 | 5 | coverage data | A generic ISO list presented as coverage → the provider list; until then, no per-country claim |
| F30 | P1 | 9 | Iran chip | Iran is offered as a chip but search says not found → build the chips from the real list |
| F31 | P1 | 10 | eSIM | No price, data size or duration anywhere → 3–4 real «تبدأ من … د.ع» examples |
| F32 | P1 | 8 | eSIM | Hand-off at y=552, the next at y=10,517 → sticky bar, plus hand-offs mid-page |
| F33 | P2 | 4 | eSIM-02 | The hand-off is the outline button and the checker link is volt → swap them |
| F34 | P2 | 8 | eSIM first screen | The dual-SIM card (the strongest message) is below the fold → put it under the H1 |
| F35 | P2 | 4 | eSIM hero vs home-06 | Same question, same art, same 190+ → the hero answers: "keep your Iraqi number" |
| F36 | P2 | 8 | eSIM 01–03 | The process is told 3 times → merge 01 and 03 |
| F37 | P2 | 8/a11y | eSIM-03 beats | Four screens of scrolling for four sentences; 0.38 opacity → static on mobile; colour, not opacity, at ≥4.5:1 |
| F38 | P2 | 5 | checker | «?» for iPhone 15 with no text; «آبل» almost invisible → «حسب النسخة» plus the EID tip |
| F39 | P2 | 10 | eSIM-04 support | «إنسان يجاوبك» with no link → WhatsApp button |
| F40 | P2 | 5 | content | No mention of unlocked phones, installing on Wi-Fi, or not deleting the eSIM → confirm, then add |
| F41 | P2 | 6 | eSIM-07 install | Steps 2–4 hidden in a swipe row → dots or «1/4» |
| F42 | P3 | 6 | checker | Typing Samsung keeps the iPhone steps → switch the tab by brand |
| F43 | P3 | 4 | search fields | Two clear buttons → hide the browser's own |
| F44 | P3 | RTL | breadcrumb | Chevrons point the wrong way → mirror them |
| F45 | P3 | 8 | coverage result | «190+» twice in the same card → hide it when a result shows |
| F46 | P3 | layout | eSIM-1280-03/-04 | Tall tile about 55% empty; about 1,600px of white → rebalance |

## Flights and hotels

| ID | P | H | Where | What's wrong → fix |
|---|---|---|---|---|
| F1 | P1 | 2 | Fl/Ho-02 hero | No SuperQi, IQD or installments in the first 844px; reads as a booking engine → offer line plus the SuperQi mark |
| F2 | P1 | 1 | 390 header | Header CTA hidden; first hand-off at y≈8,900 (hotels 8,418) → compact header CTA or sticky bar |
| F3 | P1 | 5/6 | planner → card → sheet | A barcode boarding pass, then the deep link drops the trip → no ticket styling; tell users to search again in Rahal, or remove the form |
| F4 | P2 | 1 | planner | The result renders below the fold → scroll it into view, or open the sheet |
| F5 | P2 | 8 | all sections | The H1 and all ten H2s are the same size → display size for the H1 only |
| F6 | P2 | 4 | chapter pills | The 01–09 numbers repeat the H2s → drop them |
| F7 | P2 | 4 | volt usage | Volt means five things → only the hand-off and selection |
| F8 | P1 | brand | all | Graphik Arabic isn't served → install the licensed woff2 files (Q11); retune on Android |
| F9 | P2 | 2 | Fl-02 lead | «هذا السياق» refers to nothing → an approved standalone lead |
| F10 | P2 | 2 | Fl-04, Ho-03 | Dialect next to MSA → one voice per layer |
| F11 | P2 | 2 | plurals | «1 مسافر», «2 نزيل · 1 غرفة» → `Intl.PluralRules('ar')` |
| F12 | P2 | 2 | validation | «نجهّز بطاقتك» reads as the Qi Card → "trip summary" (approval) |
| F13 | P2 | 2 | Fl-02/-03/-05 | Latin codes lead («B G W» tiles) → Arabic name first, code small |
| F14 | P2 | 8 | Fl-03 airports | Duplicates the planner chips; orphaned 5th card → cut it or merge it |
| F15 | P2 | 3 | prefill | Jumps up to 8,000px; Back exits the page → plan in a sheet in place |
| F16 | P2 | 8 | Fl-1280-05 | Orange-blur Cairo, white blob on Baku → one graded photo set |
| F17 | P2 | trust | Fl-06 | Emirates, Turkish and Qatar logos cropped → full lockups |
| F18 | P3 | 4 | lists | Emphasis by list position → by meaning |
| F19 | P2 | 1 | Fl-07 board | «مباشر» with 5 of 8 rows unknown → hide unknown statuses |
| F20 | P3 | 4 | board | «Copenhagen» tile → omit unmapped rows |
| F21 | P3 | 2 | Fl-1280-07 | «م 3:02» → remove `dir=ltr` |
| F22 | P2 | 5 | Fl-02/-05/-07 | BGW preset for everyone → no default, or the last origin used |
| F23 | P2 | 4 | static pills | Look the same as tappable chips → a distinct static style |
| F24 | P2 | a11y | Fl-08 | Payment list inside `aria-hidden` → move it out |
| F25 | P2 | 10 | Fl-09 | «نجيب عنها» but nothing is answered → answer or link each one |
| F26 | P2 | 10 | Fl-04 | Support promise with no link → WhatsApp |
| F27 | P2 | 10 | Fl-11 = Ho-10 | The same FAQ on both pages → an FAQ per service |
| F28 | P2 | trust | footers | IATA, SuperQi and the phone number only in the footer → near the hero and in the sheet |
| F29 | P2 | 8 | Fl-12, Ho-11 | Slogan headline, orphaned arrow, 3 equal buttons → action headline, one primary |
| F30 | P2 | trust | app band | AHLAN31 25% vs 31K IQD → current screen |
| F31 | P3 | type | hero H1s | Bad line breaks → `text-wrap: balance` |
| F32 | P2 | a11y | planner | 12px soft labels → 14px or larger |
| F33 | P3 | 9 | planner error | Border ≈2.3:1 → 3:1 or higher |
| F34 | P2 | 8 | desktop | 400–600px dead gaps; filler art → compose on the grid |
| F35 | P3 | 4 | Fl-1280-02 | Origin chips clipped → let them wrap |
| F36 | P3 | 4 | Fl-04 | Caption detached from its mock-ups → move it under them |
| F37 | P3 | 8 | hero | Breadcrumb and eyebrow repeat each other → drop one |
| F38 | P3 | a11y | Fl-05 | 8 identical link names → add the city (sr-only) |
| F39 | P1 | 1/5 | Ho-06 chips | 10 of 24 cities have no planner place; the field stays empty or stale → map them, or open the sheet with the query |
| F40 | P2 | 4 | Ho-06 | Chip fill exposes a data flag → one style |
| F41 | P2 | 8 | Ho-06 | Empty «أمريكا وكندا» card → fold it into a sentence |
| F42 | P1 | 10 | hotels | Nothing on cancellation, check-in or what's included → approved policy copy |
| F43 | P2 | 8 | Ho-03 | Skeleton bars read as a loading state → a real results screen |
| F44 | P3 | a11y | Ho-03 | Filter re-sorts `aria-hidden` rows → announce the new order |
| F45 | P2 | 8 | Ho-04 | Abstract diagrams → the real map and compare UI, or cut them |
| F46 | P2 | 2 | Ho-05 | Cards explain star ratings, nothing about Rahal → replace or cut |
| F47 | P2 | trust | Ho-1280-02 | Five stars read as a rating → remove them |
| F48 | P2 | 8 | Ho-08 | 12 chain logos, illegible gold → fewer, larger, mono |
| F49 | P2 | 8 | Ho-07 | Volt band for one sentence → merge it |
| F50 | P2 | specificity | Ho-09 | The best Iraqi insight is 3 static pills → promote it |
| F51 | P2 | 8 | Ho-11 | A four-line H2 → a short action headline |
| F52 | P3 | 4 | Ho-03 | Filter chips wrap 3+1 → 2×2 grid |
