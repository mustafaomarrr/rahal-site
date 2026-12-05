# Design review: rahal.net

## Merge round · One result from the boards and V2, a UX pass, banners (2026-12-06)

Your notes asked for four things. Here is where each one is:

| You asked | Where it is |
|---|---|
| One result: the boards' calm structure + V2's polish, without V2's problems | [MERGE-PLAN.md](MERGE-PLAN.md): every V2 motion with keep/drop and why, then page by page. The kept motion is in the boards now |
| A senior UX pass on every board: where explanation and steps belong, what comes next | [UX-PASS.md](UX-PASS.md): the walk-through at 390 and 1440 in a real browser, page by page, then what changed |
| Promo banners under the home search | On home (and on Offers). How to add one: [assets/banners/README.md](../../assets/banners/README.md) |
| Re-run every check, then stop | Below |

**Stop: this is the point for your review. Nothing in `src/` changed.**

**How to look:**
- **The boards:** <http://127.0.0.1:4400/design/boards/assemble/>. If it doesn't load, run `node scripts/serve-design.mjs`.
- **Motion:** to feel it, scroll a page:
  - content rises into place;
  - the phone header steps aside on scroll down and returns on scroll up;
  - on home, switch the service tabs;
  - on flights, tap a destination card;
  - press any button.
- **The banners:** at 390, swipe them, or use the arrow keys after Tab. At 1440 they sit side by side.
- **The example Aqsati banner isn't in the repo** (no `assets/banners/` folder existed), so both banners are labelled 3:1 slots. Save the file as `assets/banners/aqsati-new-year.jpg` and rebuild to see it (Q64).
- **For the team:** [TEAM-REVIEW.pdf](TEAM-REVIEW.pdf), one page per board at 390px, notes updated for this round.

### What changed on the boards
- **"How it works" moved to where the question comes up.**
  - **Home:** after the banners.
  - **Flights, hotels:** under the search.
  - **eSIM, app:** right after the hero.
  - **Services hub:** no steps of its own.
  - Every step now has a real line from the live site. Step 1 says what the button does on a phone and on a computer.
- **Banners:**
  - Under the home search, from `banners.json`.
  - One tap opens SuperQi on a phone; desktop shows the QR of that banner's link.
  - No autoplay. They also open the Offers page.
- **V2's motion that has a job:**
  - press feedback;
  - the reveal;
  - the sliding service tabs;
  - the panel fade;
  - the hand-off and menu stagger;
  - the phone header;
  - the eSIM answer rising in;
  - the field highlight after a destination card;
  - smooth in-page jumps.

  Dropped from V2: the dotted-route ticket, the route map, the departures board, the eSIM scroll story and its endless loop, the counters, the collages and the chapter numbers.
- **Critique fix round:** the list is in DECISIONS AS-22. The biggest fixes:
  - FAQ rows show keyboard focus.
  - The emergency number is a 48px call button.
  - Deep links land on their section.
  - Payments shows what 0% excludes, one tap from the 0%.
  - The eSIM "depends" answer gets the button.
  - The 48px targets in the pickers are fixed.
  - The desktop pages no longer leave half the width empty.

| Page | Sections | Critique score before the fix round |
|---|---|---|
| Home | 6: search · banners · how booking works · services · trust · band | 25/36 |
| Services | 3: hero · services · band | 21/24 |
| Flights | 5: search · steps · destinations · FAQ · band | 27/40 |
| Hotels | 5: search · steps · destinations · FAQ · band | 25/40 |
| eSIM | 7: hero (with "your Iraqi number stays") · four steps · check · SIM vs eSIM · install · FAQ · band | 28/40 |
| Payments | 5: hero · ways to pay · who qualifies · FAQ (terms open) · band | 23/32 |
| Offers | 3: hero · banners + active offers · ended | 26/36 |
| Help | 5: search · topics · questions · contact · band | 28/40 |
| App | 4: hero · what happens next · no SuperQi? · FAQ | 24/32 |
| Guides | 3: hero + search · 34 guides · band | 28/36 |
| Guide | 5: hero · before you travel (ends with the button) · article · neighbours · band | 19/28 |
| Shared parts | header, footer, sticky bar, hand-off, focus, motion | 27/36 |

- **How it was reviewed:**
  - Three isolated reviewers, plus a detector-and-overlay agent.
  - 116 findings, 9 of them P1.
  - Fixed: every P1 that needed no new facts, most P2s and the quick P3s.
  - Held for the team: Q69 to Q75.
  - Not re-scored after the fixes, as last round.

### Checks (built boards, after the fixes)
- **Board checks** at 390 and 1440, 22 of 22: no overflow, no broken images, no console errors, no target under 48px, sections within the limits, and the busy test passes on every first phone screen.
- **One hand-off at a time** at five sizes: 55 of 55 page/size runs, never more than one, and no gaps.
- **Impeccable detector:** 0 findings on 22 scans (positive control: a deliberately bad page gives 8).
- **Overlay:** 0 on 4 pages, by the detector agent.
- **Type-check and build:** pass. **Banner list:** `node scripts/banners-check.mjs` passes. It warns that the two image files and phone crops are still missing.

### What I need from you
1. Your notes on the boards, the motion and the banners.
2. The Aqsati banner file, its text, link and dates (Q64).
3. Who adds banners each week (Q65).
4. Whether to keep autoplay off (Q68).
5. The decisions only the team can make:
   - the search's picks reaching the app (Q69);
   - offer rules (Q70);
   - turning on installments (Q71);
   - the eSIM install method (Q72);
   - the answers in Q73;
   - the copy register (Q74);
   - band lines (Q75).
6. Approval of the new wording (Q60, more) and of the site's new packages (Q67).


## Assemble round · Built from a system, free blocks and one big-company page each (2026-12-06)

You said the A pages had too much going on and that parts still looked AI-made. Every page is now assembled:
- **The parts:** shadcn/ui components, free shadcnblocks sections.
- **The structure:** one big-company page per board.
- **Rahal's own:** the colours, Graphik Arabic, the real copy and the real assets.

**Stop: this is the point for your review. No site code was changed.**

**How to look:**
- **The boards:** open <http://127.0.0.1:4400/design/boards/assemble/>. If it doesn't load, run `node scripts/serve-design.mjs`.
  - The index lists every board with its reference. Narrow the window for the phone layout.
  - The header, footer and cards link the boards together. Every main button really opens Rahal in SuperQi: on phones directly, or through the sheet when it carries your trip or an offer code. On desktop it opens the QR dialog.
- **Side by side with the references:** `docs/design/compare/` (local only: they hold Mobbin screenshots).
- **For the team:** [TEAM-REVIEW.pdf](TEAM-REVIEW.pdf). One page per board at 390px, each with a short note on what's clearer than today's rahal.net.
- **Where every part comes from:** [SOURCES.md](SOURCES.md). **What was removed from A, and why:** [CUT-LIST.md](CUT-LIST.md).

| Page | Phone (390) | Desktop (1440) | Reference followed | Sections | Critique before the fix round |
|---|---|---|---|---|---|
| **Home** | [full](assemble/review/home-390.jpg) · [first screen](assemble/review/home-390-fold.jpg) | [full](assemble/review/home-1440.jpg) · [first screen](assemble/review/home-1440-fold.jpg) | Booking.com home (iOS) | 6 | 23/40 |
| **Services hub** | [full](assemble/review/services-390.jpg) · [first screen](assemble/review/services-390-fold.jpg) | [full](assemble/review/services-1440.jpg) · [first screen](assemble/review/services-1440-fold.jpg) | Klarna, "Use Klarna anywhere you shop" | 4 | 25/36 |
| **Flights** | [full](assemble/review/flights-390.jpg) · [first screen](assemble/review/flights-390-fold.jpg) | [full](assemble/review/flights-1440.jpg) · [first screen](assemble/review/flights-1440-fold.jpg) | KAYAK flights | 5 | 27/40 |
| **Hotels** | [full](assemble/review/hotels-390.jpg) · [first screen](assemble/review/hotels-390-fold.jpg) | [full](assemble/review/hotels-1440.jpg) · [first screen](assemble/review/hotels-1440-fold.jpg) | Expedia Stays | 5 | 26/40 |
| **eSIM** | [full](assemble/review/esim-390.jpg) · [first screen](assemble/review/esim-390-fold.jpg) | [full](assemble/review/esim-1440.jpg) · [first screen](assemble/review/esim-1440-fold.jpg) | Holafly «ما هي شريحة eSIM» (your reference) | 7 | 28/40 |
| **Payments** | [full](assemble/review/payments-390.jpg) · [first screen](assemble/review/payments-390-fold.jpg) | [full](assemble/review/payments-1440.jpg) · [first screen](assemble/review/payments-1440-fold.jpg) | Klarna Pay in 4 | 5 | 24/36 |
| **Offers** | [full](assemble/review/offers-390.jpg) · [first screen](assemble/review/offers-390-fold.jpg) | [full](assemble/review/offers-1440.jpg) · [first screen](assemble/review/offers-1440-fold.jpg) | Booking.com Offers (iOS) | 3 | 29/40 |
| **Help** | [full](assemble/review/help-390.jpg) · [first screen](assemble/review/help-390-fold.jpg) | [full](assemble/review/help-1440.jpg) · [first screen](assemble/review/help-1440-fold.jpg) | Klarna customer service | 5 | 30/40 |
| **App** | [full](assemble/review/app-390.jpg) · [first screen](assemble/review/app-390-fold.jpg) | [full](assemble/review/app-1440.jpg) · [first screen](assemble/review/app-1440-fold.jpg) | Revolut, "Get the app" | 4 | 25/36 |
| **Travel guides** | [full](assemble/review/guides-390.jpg) · [first screen](assemble/review/guides-390-fold.jpg) | [full](assemble/review/guides-1440.jpg) · [first screen](assemble/review/guides-1440-fold.jpg) | KAYAK Explore | 3 | 26/36 |
| **Guide template (Türkiye)** | [full](assemble/review/guide-390.jpg) · [first screen](assemble/review/guide-390-fold.jpg) | [full](assemble/review/guide-1440.jpg) · [first screen](assemble/review/guide-1440-fold.jpg) | Tripadvisor destination guide | 5 | 22/32 |

**About the scores:**
- **Who scored:** three isolated reviewers scored the boards. They saw the boards, the brief and the references, not my notes.
- **The detector:** a fourth agent ran the Impeccable detector and the in-browser overlay. Its two findings were fixed, and it now reports 0 on all 22 scans.
- **After scoring:** one fix round followed; the pages were not re-scored.
- **The bands:** the scores fall between "Acceptable" and "Good". Round 3 scored the A pages from 21/32 to 26/40, all "Acceptable".

### What the critique found, and what changed
- **Home's search had ten controls on the first screen** and promised to "continue" a booking the app can't receive (P1).
  - The card now shows three fields, as Booking does (where to, dates, travellers). The origin airports and the trip type sit inside the pickers they belong to.
  - Every planner button says «افتح رحّال بالتطبيق».
  - The sheet lists your picks only once you picked something.
  - The flights page keeps the full planner, as KAYAK does.
- **Phones took two taps to reach the app,** even with nothing to carry (all three reviewers flagged this).
  - Phones now open SuperQi in one tap.
  - The sheet appears only when it carries a trip or a code. Desktop keeps the QR dialog.
  - This changes DF-33; confirm in Q63.
- **Destination cards led to the guide index** (P1). On flights and hotels a card now fills «لوين» or «المدينة» and brings the planner's button into view.
- **The desktop calendar opened above the screen** (P1). It now opens below the field, one month at a time, and the page scrolls to make room first.
- **Hotels' heading says «من النجف» but the picker didn't know Najaf** (P1). The five Iraqi cities are in the hotel list now.
- **The app page's screenshot looked like a working form** (P1). It's cut above its own search button and framed as a picture.
- **«حمّل رحّال من تطبيق سوبركي» read as "download a separate app".** The bands now use the live /app heading «احصل على رحّال داخل تطبيق SuperQi».
- **Template tells removed:**
  - numbers in coloured circles
  - icon tiles
  - three nested boxes in each offer
  - logos four rows deep on phones
  - the page ending on expired offers (now folded)
- **Accessibility:**
  - a skip link
  - a 3:1 focus ring
  - pop-ups with a visible edge (shadows are banned, so they need one)
  - 4.5:1 inactive tabs
  - a marked selected toggle
  - card titles as real headings
  - Arabic calendar labels
  - a close button on every phone sheet
  - «تم النسخ» only when the copy really worked
  - a flat, top-centred toast with an Arabic name
- **Travel guides:**
  - Two cards per row on phones: the index went from 13 phone screens to 7.
  - Photos are framed lower to show less sky.
  - On Help and the guide index, the search is the first screen's one action.
- **The guide template:**
  - contents on phones too
  - one action label
  - shorter lines on desktop
  - tips as notes instead of a bar down the side
- **Copy on the board:** support hours stay ✎, and the eSIM install method is a new ✎ line (Q53).

### Checks after the fix round
- **`node scripts/assemble-shots.mjs`:** 33 of 33 pass (11 pages × 390, 768, 1440). It checks horizontal overflow, console errors, broken images, touch targets under 48px, at most 7 sections, and the busy test on the first phone screen.
- **`node scripts/assemble-cta-check.mjs`:** 55 of 55. Never more than one hand-off on screen at any scroll position, at 390×844, 768×1024, 1440×900, 360×740 and 390×664.
- **Impeccable detector:** 0 findings on 22 scans (11 pages × 390 and 1440).
- **Kit:** `npx tsc` is clean and the build passes.

### The busy test (first screen at 390)
| Page | Headline | Supporting line | Main action | Other |
|---|---|---|---|---|
| Home | «احجز طيران، فنادق و eSIM» | inside SuperQi, dinar or installments | the search (tabs, 3 fields, one button) | price note |
| Services | «خدماتنا» | one line | the phone bar «افتح رحّال بالتطبيق» | the first card |
| Flights | «تذكرة طيران بجواز عراقي…» | one line | the flight search | price note |
| Hotels | «حجز فنادق، من النجف إلى طوكيو» | one line | the hotel search | price note |
| eSIM | «شنو هي شريحة رحّال eSIM؟» | one line | «افتح رحّال بالتطبيق» | the screen slot |
| Payments | «ادفع بالدينار، أو قسّطها» | one line | «افتح رحّال بالتطبيق» | — |
| Offers | «العروض» | one line | the code buttons (one list) | — |
| Help | «لديك سؤال؟» | one line | the search | the topic tiles |
| App | «احصل على رحّال داخل تطبيق SuperQi» | one line | «افتح رحّال بالتطبيق» | the app screen |
| Travel guides | «سافر مثل أهلها» | one line | the search | the first cards |
| Guide | «دليل تركيا» | the tagline | «افتح رحّال بالتطبيق» | the photo |

### What I need from you
1. **Your notes on the boards.**
2. **Q63:** one tap on phones or the sheet every time; how to detect the SuperQi webview.
3. **Photos (Q61):** ten files instead of 44.
4. **Wording (Q60):** the few new lines.
5. **Bring back any cut part? (Q62)**

---


## Round 3 · The ten pages in Direction A (2026-12-05)

You asked for the remaining key pages in A, at 390 and 1440, reusing the kept components, each one critiqued, then a stop. All ten are designed, independently critiqued, fixed once and checked. **Stop: this is the point for your review.**

**How to look:**
- Open <http://127.0.0.1:4400/design/boards/>. If it doesn't load, run `node scripts/serve-design.mjs`.
- The boards now link to each other: the header, footer, breadcrumbs and "see all" links work, so you can click through the site like a prototype.
- Make the window narrow to see the phone layout.
- Every main button opens the real hand-off sheet (on desktop, the QR dialog).

| Page | Phone (390) | Desktop (1440) | Critique score before the fix round |
|---|---|---|---|
| **Home** (small updates) | [full](directions/a-390.png) · [first screen](directions/a-390-fold.png) | [full](directions/a-1440.png) · [first screen](directions/a-1440-fold.png) | approved in Round 2 |
| **Services hub** | [full](directions/a-services-390.png) · [first screen](directions/a-services-390-fold.png) | [full](directions/a-services-1440.png) | 21/32 |
| **Flights** | [full](directions/a-flights-390.png) · [first screen](directions/a-flights-390-fold.png) | [full](directions/a-flights-1440.png) | 25/36 |
| **Hotels** | [full](directions/a-hotels-390.png) · [first screen](directions/a-hotels-390-fold.png) | [full](directions/a-hotels-1440.png) | 23/36 |
| **eSIM** | [full](directions/a-esim-390.png) · [first screen](directions/a-esim-390-fold.png) | [full](directions/a-esim-1440.png) | 24/36 |
| **Payments** | [full](directions/a-payments-390.png) · [first screen](directions/a-payments-390-fold.png) | [full](directions/a-payments-1440.png) | 25/36 |
| **Offers** | [full](directions/a-offers-390.png) · [first screen](directions/a-offers-390-fold.png) | [full](directions/a-offers-1440.png) | 23/36 |
| **Help** | [full](directions/a-help-390.png) · [first screen](directions/a-help-390-fold.png) | [full](directions/a-help-1440.png) | 26/40 |
| **App** | [full](directions/a-app-390.png) · [first screen](directions/a-app-390-fold.png) | [full](directions/a-app-1440.png) | 25/36 |
| **Travel guide index** | [full](directions/a-guides-390.png) · [first screen](directions/a-guides-390-fold.png) | [full](directions/a-guides-1440.png) | 23/36 |
| **Guide template (Türkiye)** | [full](directions/a-guide-390.png) · [first screen](directions/a-guide-390-fold.png) | [full](directions/a-guide-1440.png) | 25/36 |

**About the scores:**
- They come from isolated reviewers who saw the boards, not my notes. Each page then got one fix round.
- The scores are "Acceptable". V2's pages scored 19–20 where we compared.
- Every page passed the 3-second test at 390.

### What the critiques found, and what changed
- **Services hub:** the app screenshots read as live forms you could type into.
  - They're now framed pictures, cropped above the in-app buttons.
  - On phones the four services are compact rows that fit in about one screen.
- **Flights:** the sticky bar covered the planner's own button on arrival. The rule is fixed (below), and the button now sits higher.
  - Tapping a destination keeps the origin you picked, moves you to «لوين», and Back works.
  - The departures table says why it's there.
- **Hotels:** there was nothing on cancellation.
  - A block from the live installments article was added.
  - The slogans were cut, and there is one card style for all cities.
- **eSIM:**
  - The page scrolled 10px sideways on 360px phones. Fixed.
  - The "days" field is gone: the app doesn't ask for it.
  - The repeated "why" section is cut, so each fact appears once.
  - It claims internet only until Q14 is answered.
- **Payments:**
  - The permanent product (pay in dinar or in installments) is now separate from the 0% campaign. The campaign is one line with a ✎ end date.
  - The schedule is one summary and one bar, instead of ten identical rows.
- **Offers:**
  - One action per code, «انسخ الكود وافتح رحّال». It copies the code and opens the hand-off sheet, which shows the code and where to paste it.
  - The filter is gone, and the empty state is drawn.
- **Help:**
  - «شلون أفتح رحّال؟» is added.
  - The 24/7 claims are marked ✎ (Q12).
  - The off-topic Latin-American visa questions are replaced by the guides' own visa answers.
  - Search can be cleared and suggests topics when nothing matches.
- **App:**
  - The boarding-pass row is gone, because the feature is unconfirmed.
  - There's a closing band, and the QR leads the desktop hero.
- **Guide index:**
  - The H1 is now «دليل السفر».
  - The region tabs are dropped: they were an invented grouping.
  - Search finds Arabic city names (دبي، إسطنبول…).
- **Guide template:** at 768 two main buttons shared the screen.
  - The planner is now the page's one closing hand-off.
  - The contents are rows, with the current section highlighted on desktop.

### Changes across all boards
- **The hand-off sheet works.**
  - Every hand-off button opens it on phones, or the QR dialog on desktop.
  - It carries what you picked in the planner (for example «ذهاب وعودة · بغداد BGW · مسافر واحد»), with «بالتطبيق اختار نفس الرحلة».
  - Focus, Tab, Esc and scroll lock behave as in the site code (DF-33).
- **One hand-off at a time, exactly.** The sticky bar never covers a main button. It slides in and out instead of blinking, and the header button fades. On short phones it still shows on the first screen when the planner button is below it (DF-30).
- **Home updates:**
  - The offer cards keep a plain «انسخ الكود». It is a copy, not a hand-off, so it never competes with the planner. The sheet then shows the copied code and where to paste it, whichever button opens it.
  - The help block links to Help.
  - «كيف أحجز تذكرة؟» replaces the unconfirmed insurance question.
  - On the planner's eSIM tab the button says «افتح رحّال بالتطبيق».
  - The hotels date field is «التواريخ».
  - «أدلة 34 بلد».
- **Shared parts:** screenshot crops shrink on small phones, all type is on the token scale, and the shared rules moved into `a.css` (DF-31, DF-34, DF-35).

### Checks (after the fix round)
- **Renders:** all 11 boards at 390 and 1440 show 0 overflow, 0 broken images, 0 console errors, and Graphik loaded.
- **Edges:** nothing past the screen edges at 360, 375 or 768.
- **One hand-off at a time:** exactly one hand-off visible at every scroll position, with none missing, at 390×844, 768×1024, 1440×900, 360×740 and 390×664.
- **Detector:** 0 findings on all 11 boards at 390 and 1440.
- **Clicks:** every hand-off button opens the sheet and gives focus back when closed.

### What I still need
- **Your notes on the boards.**
- **Content approvals:** Q50 (the new wording, by page), plus Q51–Q58 (installments after the campaign, SuperQi for newcomers, eSIM, hotels, flights, offers, guides, the partner form).
- **Photos:** the pages now ask for 44 by name (Q59). The second Impeccable critique of A waits for them.
- **Support personas:** Q47.

---

## Round 2 · Direction A v3.1, your pick (2026-12-05)

You chose **A** and asked for the good V2 work back. Here is A with the planner and every kept component, critiqued and fixed.

| Board | Phone | Desktop | Live |
|---|---|---|---|
| **Home** | [a-390.png](directions/a-390.png) · [first screen](directions/a-390-fold.png) · [scrolled](directions/a-390-scrolled.png) | [a-1440.png](directions/a-1440.png) · [first screen](directions/a-1440-fold.png) | <http://127.0.0.1:4400/design/boards/frames/a.html> |
| **Kept components** | [a-parts-390.png](directions/a-parts-390.png) | [a-parts-1440.png](directions/a-parts-1440.png) | <http://127.0.0.1:4400/design/boards/frames/a-parts.html> |

![A home, first screen at 390](directions/a-390-fold.png)

### Your five points
1. **Service chips + Trip Planner as a working tool, restyled to A.** Everything is there:
   - the tabs (one-way / return)
   - the five Iraqi airport chips
   - where → when → who
   - the main button
   - all three pickers (destination search, a Saturday-first calendar with Iraqi month names, travellers)

   The look is calmer: mint grouping instead of borders, underline tabs instead of pills, and A's type sizes only.

   **One call for you:** the chips and the planner tabs are now **one row**. They were the same three words twice, which testers found confusing. The row switches the planner, and each panel links to its service page, so neither function is lost. If you want the separate chip row back, it goes under the sub-line (DF-19).
2. **Honest planner.**
   - The button reads «كمّل حجزك بالتطبيق».
   - «الأسعار المحدثة داخل التطبيق» is 16px in forest with an icon.
   - The hand-off sheet carries the trip: «اللي جهّزته» with the route, date and travellers, the 3 steps and «ما عندك SuperQi؟», plus a QR on desktop.
   - Because the app can't receive the trip yet (Q3), the sheet says «بالتطبيق اختار نفس الرحلة» and offers «انسخ التفاصيل».
3. **No cut-off airport chip.** All five fit in two rows at 390 and one row on desktop, with Arabic first and the code small. There's no scroll, so no fade is needed; a fade is a gradient, which the brand rules out.
4. **Every V2 component judged.** [KEEP-OR-CUT.md](KEEP-OR-CUT.md) gives a verdict and one line of why for each. Everything a customer uses is kept or restyled. Cut: the numbered labels, the fake UI, the scroll theatre, the dotted map, the stats, the cartoon agents and the Instagram grid.
5. **Photos only from `assets/brand/`.** The folder isn't there yet, so every photo slot shows a labelled grey box naming the file it wants. Drop your photos in with those names and the boards show them automatically (see Q46 for the list). The old ad crops are retired.

### Critique and fixes
- **Before the fixes:** an isolated reviewer scored A v3 **22/36** (V2's home was 19/36). Its main catch: on real phone heights the main button fell below the first screen.
- **Fixed in one batch (DF-24):**
  - the sticky hand-off bar now covers the first screen whenever the planner button is off screen (verified at 360×740, 390×664, 390×844 and 412×760)
  - a close button on the sheet
  - no clipped values
  - 48px targets everywhere
  - token type sizes
  - one row per offer code
  - one spelling of SuperQi
  - a new desktop hero: statement, a wide photo band, and the planner as a full-width bar
  - the real app screen in a forest closing band, volt's one job
  - every missing kept component drawn
- **Detector after the fixes:** 0 findings on home and parts at 390 and 1440.

### What I still need
- **Your photos in `assets/brand/` (Q46).** A wide landscape crop for the hero works at both sizes.
- **Approvals:** the wording list in Q45, persona names (Q44), offer end dates (Q43), and a sample fare for the installments example (Q42).

---

## Round 1 · three directions

**For Mustafa.** This was the one stop in the design-first brief (§6). You picked A (Round 2 above).

## Where to look

> The boards in `design/boards/` are the design source. Review them in the browser; there is no Figma step.

| Board | Live | Image |
|---|---|---|
| 01 Moodboard | `design/boards/01-moodboard.html` | [01-moodboard-1440.png](boards/01-moodboard-1440.png) |
| 02 Foundations | `design/boards/02-foundations.html` | [02-foundations-1440.png](boards/02-foundations-1440.png) |
| 03 Directions | `design/boards/03-directions.html` | [03-directions-1440.png](boards/03-directions-1440.png) |
| Frames A / B / C | `design/boards/frames/a.html`, `b.html`, `c.html` (resize the window) | [directions/](directions/) at 390 and 1440 |

**To open the live boards:** run `node scripts/serve-design.mjs`, then go to <http://127.0.0.1:4400/design/boards/>.

**Research behind them:**
- [AI-TELLS.md](AI-TELLS.md): what made the old pages look machine-made.
- [PRINCIPLES.md](PRINCIPLES.md): 22 sourced rules.
- [REFERENCES.md](REFERENCES.md): 114 Mobbin references.
- The Mobbin collection [«Rahal.net references»](https://mobbin.com/collections/bf17ead9-5d49-440d-ad9d-d57a3be406b2/mobile/screens).

**What all three share:**
- The same content in the same order: hero, services, payments, trust. So you compare design, not content.
- The same foundations: Graphik Arabic, flat forest/volt/mint/white, Lucide icons, a 4-column grid at 390 and 12 columns at 1440.
- Real assets only:
  - the photos are Rahal's own campaign images
  - the app screens are the live site's real screenshots
  - the logos are IATA and the airlines
  - the SuperQi logo and the payment screen don't exist yet, so they are labelled grey placeholders

## The three directions at 390 (first screen)

| A · صور هادئة · Quiet photography | B · لون وكتابة · Colour and type | C · التطبيق بالواجهة · Product first |
|---|---|---|
| ![A 390](directions/a-390-fold.png) | ![B 390](directions/b-390-fold.png) | ![C 390](directions/c-390-fold.png) |

Full frames: [A 390](directions/a-390.png) · [B 390](directions/b-390.png) · [C 390](directions/c-390.png). Scrolled, showing the sticky hand-off bar: [A](directions/a-390-scrolled.png) · [B](directions/b-390-scrolled.png) · [C](directions/c-390-scrolled.png).

## At 1440

| A | B | C |
|---|---|---|
| ![A 1440](directions/a-1440.png) | ![B 1440](directions/b-1440.png) | ![C 1440](directions/c-1440.png) |

---

### A · صور هادئة (Quiet photography: Airbnb / Booking calm)
**The idea:**
1. A white canvas and real photos of Iraqi travellers and places; green only for text and the action.
2. Booking and Airbnb structure: a photo with the statement, then the services as tappable rows with photos.
3. Big-company calm: one photo per idea, generous space, one action per screen.

**3-second answer:** the headline names the three services, the line under it says «داخل تطبيق SuperQi», and the photo shows a family travelling.

**Built on:** [Booking.com short entry](https://mobbin.com/screens/5526430c-846d-410e-bfac-1bdae346e0e2), [Booking.com name-under-photo](https://mobbin.com/screens/f607217c-0cb0-4423-8f1c-1d02e2068f4b), [Air NZ service rows](https://mobbin.com/screens/e163ec78-eda5-4563-9e39-0425b48d7754), [Wise trust claims](https://mobbin.com/sites/sections/86884925-0fbf-422b-a4cb-0b05900378af).

**Strength:** the most familiar pattern; Um Ali has seen it on every booking site.

**Weakness:** it stands or falls on photography. The best real photo we have is 624px and looks soft on phones, and the service thumbnails are crops of ads (Q36). It's also the most interchangeable with other travel sites.

### B · لون وكتابة (Colour blocks and editorial Arabic type)
**The idea:**
1. Rahal's own campaign language: full fields of forest and mint, and large Arabic type as the image.
2. Wise and Klarna structure: the hero sentence at poster size, and the services as an index of large names.
3. Volt means "act": only the hand-off button is volt. One real app screen proves the sentence.

**3-second answer:** the sentence is the hero, «احجز طيران، فنادق و eSIM / داخل تطبيق SuperQi», readable from across a room.

**Built on:** [Wise flat green](https://mobbin.com/sites/sections/1bad391b-2cdf-4a8a-b796-e62c97036f7b), [Klarna products as names](https://mobbin.com/sites/sections/2dcd9862-9787-411f-89ae-42a8465f2be6), [Revolut single CTA](https://mobbin.com/sites/sections/e936d541-f5ac-4ec3-809e-9723f3c77561).

**Strength:** the clearest first screen and the most "Rahal" brand presence; it needs almost no new assets.

**Weakness:** without people or product it can read as a poster rather than a company. The real app crop helps; more proof would come from the service pages.

### C · التطبيق بالواجهة (Product first: Revolut / Careem)
**The idea:**
1. The real app explains itself: every section is anchored on one readable moment of a real Rahal screen, on a flat mint stage.
2. Revolut, TravelPerk and Varo structure: the hero shows the app's own top (the SuperQi controls, the Rahal logo, the three service tiles), and each service shows its real search screen.
3. Screens we don't have (the payment step) are labelled grey frames, not drawn UI.

**3-second answer:** the headline, then the real app with «طيران، فنادق، e-SIM» right under it. The SuperQi controls at its top show it lives inside SuperQi.

**Built on:** [TravelPerk real phone hero](https://mobbin.com/sites/sections/248d0038-1aa0-4aae-95fd-5dda4d1182ef), [Varo steps with real screens](https://mobbin.com/sites/sections/fbf738cf-52b4-48ae-81c3-6c18720dd946), [Klarna hosted-service page](https://mobbin.com/screens/4ac5382a-15bc-4c48-a815-c6864f6cb70e), [Mercury real UI per service](https://mobbin.com/sites/sections/f50e8194-be8b-4932-95ec-f9fa18d7be72).

**Strength:** the most specific to Rahal. No template can fake these screens, which is the most direct cure for "it looks AI-made". It also scales to every service page.

**Weakness:** it depends on the team supplying **fresh screenshots**. Today's screens carry an old AHLAN31 "25%" banner (cropped out here) and small copy errors (Q34, Q41), and there is no payment screen yet.

---

## How they scored

**Method:** Impeccable critique. An isolated reviewer judged screenshots only, without seeing the detector, and the detector ran separately.

| | A | B | C |
|---|---|---|---|
| Round 1, first versions (heuristics, Persuade surface) | 17/32 | 20/32 | 19/32 |
| Fixes applied | Removed the fake search form; services as rows; one action label | Volt only on the action; real app proof; display size for the H1 only | Hero cropped above the stale promo; all three services visible; payments heading first |
| **Round 2, verdict pass on the fixed versions** | **21/32** | **24/32** | **22/32** |
| Detector (`impeccable detect`, 390 and 1440) | **0 findings** | **0 findings** | **0 findings** |

Fixes applied to all three:
- a «ما عندك SuperQi؟» path next to the action
- payments as two options (dinar / installments), with the eligibility line
- a sticky hand-off bar on phones
- Kurdish in the language switch
- an Arabic gloss for IATA

All 3-second tests pass at 390. The verdict reviewer judged B now best meets the brief's §8 bar.

**Open after the verdict.** These are honest leftovers. The brief allows one correction round per unattended run, so they're for you to weigh rather than a second pass of mine:

| Direction | Left open |
|---|---|
| A | Photos are soft, ad-cropped stock (no better originals yet, Q36). On desktop the three service cards are still uniform. A white card sits nested inside the mint payments panel. |
| B | Service names (26/40px) still sit close to the section heading (30/48px) in size. Each service gets one line on the home page (the depth lives on its own page). The forest sticky bar blends into the forest trust band. |
| C | Hero and payments repeat the same half-width mint stage at 1440. The crops cut the SuperQi «··· ☆» control at the edge. The app screens carry their own copy errors (Q41). |
| All | Desktop needs its hand-off: the QR sheet that already exists in the engine should appear when the button is pressed. The comps don't draw it yet. |

**Fixed after the verdict (mechanical, not re-reviewed):**
- The eligibility line now uses the live wording «للموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين». The earlier «لموظفي… مصرف الرافدين» could be read as the bank's own staff.
- Option text at body size (A, C).
- The «؟» now sits right next to «SuperQi».
- In C, each service's screen and heading are one 48px+ link, so the pictured search buttons are never dead taps.

The detector still reports 0 findings.

## My recommendation: B as the base, with C's real app screens as proof

**Why B:**
1. **Clarity first.** Both independent reviews called B's first screen the clearest. «احجز طيران، فنادق و eSIM / داخل تطبيق SuperQi» is the brief's sentence at poster size, impossible to miss at 390. It also scored highest after the fixes (24/32).
2. **It looks authored, not templated.** The forest and mint fields with large Arabic type are Rahal's own campaign language (see `src/assets/live/posts/`). Volt means one thing: act.
3. **It depends least on assets we don't have.** It needs no photo shoot and no fresh screenshots to look finished. The one app crop it uses is cropped above the old promo.

**What to borrow:**
- **From C:** one real app crop per service row (flight search, hotel search, eSIM). This answers B's weak spot, a single line per service, with proof no template can fake. On the service pages (§7), C's grammar leads: hero with a real screen, then steps with real screens.
- **From A:** real photography for the destination and guide pages, once there are originals (Q36).

**When to choose differently:**
- **C** is the strong alternative if the team can supply fresh screenshots soon (Q34). It is the most specific to Rahal.
- **A** only makes sense with a proper photo set of real Iraqi travellers.

## What I need from you
1. **The direction:** A, B, C, or a mix such as "B + C's app screens" (my recommendation). Send notes on the boards.
2. **Assets:**
   - fresh app screenshots in `assets/app-screens/` (Q34)
   - the SuperQi / Qi Card logos (Q35)
   - original photos (Q36)
3. **Copy decisions:**
   - the H1 split and the hand-off label «افتح رحّال بالتطبيق» vs «افتح رحّال في سوبركي» (Q37)
   - one SuperQi spelling (Q37)
   - the installments eligibility line (Q38)
   - search box or button only (Q40)
4. **Data:** the real eSIM coverage list and whether Iran is covered (Q33). I already removed Israel from the coverage search; it was a legal risk (DF-13).

All open questions are batched in [../QUESTIONS.md](../QUESTIONS.md) (Q32–Q41 for this phase).

## Next (brief §7, after your pick)
1. Design the key pages as boards in the chosen direction at 390 and 1440: Home, Services hub, eSIM, Flights, Hotels, Payments, Offers, Help, App, the travel guide index and the guide template. Then get your approval again.
2. Rebuild only the visual layer in code from the approved frames, reusing all the existing logic, data and i18n.
3. Keep motion minimal and purposeful (Emil's principles): one authored moment per page, fast and consistent.
