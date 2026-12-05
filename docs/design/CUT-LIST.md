# Cut list: Direction A against the four sources

Brief §4: every element of the Direction A boards was checked against the four allowed sources:
- **(a)** the component system (shadcn/ui)
- **(b)** a recorded block (shadcnblocks)
- **(c)** a Mobbin reference structure
- **(d)** a real Rahal asset

An element that maps to none of them is deleted or replaced with a system component. The tables reflect the boards after the critique round (AS-15).

**How to read the tables:**
- **Decision:** **Keep** (same job, now a system component), **Replace** (the job stays, the hand-made part goes), **Delete**.
- **Source:** which of (a)–(d) it now comes from.
- **Sources:** the block for each section is in [SOURCES.md](SOURCES.md); the earlier keep-or-cut list for A is [KEEP-OR-CUT.md](KEEP-OR-CUT.md).

## On every page

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Hand-made header (logo, six links, languages, outline button) | Replace | (a) NavigationMenu, Sheet, Button · (b) navbar1 · (c) Booking's brand band | Same links and languages; the band is forest on every page, like Booking's blue one |
| Hand-made phone menu | Replace | (a) Sheet with full-width rows | Same rows, 56px each |
| Hand-made footer (four columns, IATA, languages) | Replace | (b) footer7 · (d) wordmark, IATA badge | Same links; the IATA badge sits on a plain white plate so it stays legible on forest |
| Custom buttons (`btn-forest`, `btn-volt`, `btn-outline`) | Replace | (a) Button variants | Volt now comes only from the forest scope (AS-04): one volt button per page, in the closing band |
| Hand-off sheet and QR dialog (`handoff.js`) | Replace | (a) Drawer on phones, Dialog on desktop · (c) Revolut, Tabby | Same content and behaviour (trip summary, code, three steps, QR); one hand-off style |
| Sticky phone bar, one hand-off at a time (`sticky.js`) | Keep | (a) Button · (c) Klarna's pinned "See plans" | The rule stays (DF-30); rebuilt as a React hook |
| Breadcrumbs | Replace | (a) Breadcrumb | Links are 48px tall; the separator mirrors |
| Section headings with a "see all" link | Keep | (a) Button (link) | One heading size per section |
| Labelled photo placeholders | Keep | (d) when the photos arrive | `PhotoSlot` names the file it waits for (Q48) |
| Lucide sprite icons | Replace | (a) lucide-react | Same icon set, now the system's |
| Mint planner panel with custom fields | Replace | (a) Card, Tabs, ToggleGroup, outline-button fields, Popover/Drawer, Command, Calendar · (c) Booking, KAYAK | Fewer elements on the first screen; see the planner rows below |
| Custom FAQ rows with a plus icon | Replace | (a) Accordion · (b) faq3 | One question open at a time |
| Copy buttons that swap their label | Replace | (a) Button plus a Sonner toast | The toast confirms the copy without the button changing width |
| Closing band with arrow steps, the QR and an app crop | Replace | (b) cta10 · (c) Revolut | One heading, one line, one volt button and «ما عندك SuperQi؟»; the QR moves into the desktop hand-off dialog |
| Arrow-separated «يفتح SuperQi ← تدخل رحّال ← تكمل الحجز» | Replace | (a) numbered list in the hand-off; Steps on home | Arrow glyphs between words are decoration |
| Price note «الأسعار المحدثة داخل التطبيق» | Keep | real copy | Informs |
| Mint and tinted panels behind sections | Delete | — | Only two surfaces stay: white and a 4% forest tint for alternate sections (system `muted`), plus forest bands |
| Large «01 · …» chapter numbers, eyebrows, pills | Delete | — | Already cut in A; confirmed |

## Home

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Wide hero photo (slot `hero`) | Delete | — | Booking's home has no hero photo: the brand band carries the headline and the search card. The photo doesn't exist either (Q48) |
| Planner: five Iraqi airport chips | Replace | (a) a ToggleGroup of the same five airports inside the «لوين» picker · (c) Booking's "Where from?" | After the critique (AS-15), home's card keeps three fields (where to, dates, travellers), as Booking does. The flights page keeps a «من وين» field |
| Planner: «ذهاب وعودة / ذهاب فقط» radios | Keep | (a) ToggleGroup, inside the dates picker on home and above the fields on flights | KAYAK keeps trip type above its bar; on home it sits where the dates are chosen |
| Planner: service chips merged into tabs | Keep | (a) Tabs, now in the forest band above the card · (c) Booking | Same three services; the tabs sit where Booking puts them |
| Planner: details link under the button | Delete | — | The services section right below links to each page |
| Planner: «هل تلفونك يدعم eSIM؟» on the eSIM tab | Keep | (a) Button (link) | Answers the first eSIM question |
| Services: three rows with photos | Keep | (b) feature72 → MediaCard · (c) Klarna | Equal weight, the whole card is one tap |
| Offers: two offer cards with codes | Keep | (a) Card → OfferCard · (c) Booking Offers | On home the copy button is a utility (DF-36); the sheet remembers the code |
| Payments panel (two ways to pay) | Delete from home | — | Home has six sections at most (brief §4). It lives on the payments page; the hero line still says «وادفع بالدينار أو بالأقساط» |
| Travel guides row (four cards) | Delete from home | — | Six-section limit; the guides page and the header link remain |
| Trust: three claims and eight airline logos | Keep | (a) Item · (b) logos8 · (d) IATA badge and logos | Real proof only |
| Help block (search, two WhatsApp rows, four questions) | Delete from home | — | Six-section limit; Help is one tap away in the header and footer |
| How it works (new) | Add | (b) process1 → Steps · (c) brief §4 | The three hand-off steps already approved for the sheet |
| Closing band | Keep | (b) cta10 → CtaBand | The one volt moment |

**Home is now six sections:** hero with search, services, how it works, offers, trust, app band.

## Services hub (four sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Hero button | Delete | — | Klarna's section opens with a heading and the cards, no button. The phone sticky bar (desktop: the header button) is the first screen's hand-off |
| Three services plus payments as a fourth row | Keep, as four equal cards | (b) feature72 → MediaCard · (c) Klarna | Four equal cards, each one tap to its page |
| Trust block (copied from home) | Delete | — | It lives on home; the hub stays short |
| How it works (the three hand-off steps) | Add | (b) process1 → Steps | Same steps as home |
| Closing band | Keep | (b) cta10 | |

## Flights (five sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Live H1, the offer line, the planner | Keep | (a) Planner (flights only) · (c) KAYAK | The search is the first screen's one action |
| The IATA line under the planner | Delete | — | Busy test: at most one secondary element on the first screen. IATA stays in the footer and on home |
| How booking works, with the real search screen and labelled frames | Replace | (b) process1 → Steps | Three steps in words; the frames were mostly placeholders |
| Popular destinations (a tap filled «لوين») | Keep, as cards that open the guide | (b) feature72 → MediaCard · (d) guide photos | KAYAK's card row. Filling the planner from a card needs the planner to take a destination from outside; held for the build |
| Baghdad departures sample | Delete | — | Brief §4: cut unless it maps cleanly to the reference. KAYAK's flights page has no departures board |
| Changes and cancellation panel | Delete | — | The FAQ answers «هل يمكنني تعديل حجزي؟» |
| Payments in short (home's panel) | Delete | — | A «شلون تشتغل الأقساط» link in how it works leads to the payments page |
| FAQ | Keep | (a) Accordion · (b) faq3 | |
| Closing band | Keep | (b) cta10 | |

## Hotels (five sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| H1, the offer line, the planner on the hotels tab | Keep | (a) Planner (hotels only) · (c) Expedia | |
| How booking works, with the real hotel search and frames | Delete | — | The planner already is the search; three facts take the slot |
| Three live facts (hotels worldwide, flexible payment, the full price before paying) | Keep, under the search | (a) Item → ClaimList · (c) Expedia's banner slot | Where Expedia puts its one banner |
| Hotel-chain logos row | Delete | — | One logo row on the site is enough (home's airlines) |
| Destinations, Iraqi cities first | Replace | (b) feature72 → MediaCard · (d) guide photos | Eight popular cities with real photos. Iraqi cities have no Rahal photos yet, so they wait for `assets/brand/` |
| Details Iraqi travellers check | Delete | — | Fewer sections; the FAQ carries the documents question |
| Cancellation and refunds panel | Replace | FAQ row «كيف ألغي حجز الفندق؟» | The answer stays ✎ (Q54) |
| Payments in short | Delete | — | The payments page has it |
| FAQ, closing band | Keep | (a) Accordion · (b) faq3, cta10 | |

## eSIM (seven sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Live question H1 and the dual-SIM answer | Keep | (c) Holafly: question H1 · (a) Item | The dual-SIM message is its own section right under the hero |
| The planner in the hero (where to) | Delete | — | Holafly's hero has one action. The planner's eSIM tab stays on home |
| How it works: buy, scan, land | Delete | — | The install steps say the same in order |
| Device checker | Keep | (a) Card, Select, Field, Item · (d) `esim-devices.json` | It answers the first eSIM question; the answer is in words |
| Install guide: device and method tabs | Keep, one switch | (a) Tabs · (b) process1 → Steps · (c) Holafly's method switch | iPhone / Android with four steps each; the manual-entry variant is cut |
| SIM vs eSIM, then the coverage line | Keep | (a) Table · (c) Holafly's comparison | Coverage stays one honest line until the provider list (Q33) |
| FAQ, closing band | Keep | (a) Accordion · (b) faq3, cta10 | |

## Payments (five sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Hero: headline, the two ways to pay, one hand-off, a placeholder screen | Keep, simpler | (b) hero1 → PageHero · (c) Klarna's hero | One button; a photo slot on desktop |
| The two ways to pay | Keep | (a) Card ×2 | Klarna's "ways to pay" |
| Period switch and segmented bar (3 / 5 / 10) | Delete | — | Without a real fare (Q42) the bar has no amounts; the periods stay as text |
| Who qualifies | Replace | (b) process1 → Steps · (c) Klarna's "How Pay in 4 works" | The three live steps of the installments article |
| Cancellation timeline and the terms section | Replace | FAQ rows | The live terms stay on the page as two accordion rows |
| Source line, «اقرأ المقال كامل», the note under the button | Delete | — | Fewer elements |
| FAQ, closing band | Keep | (a) Accordion · (b) faq3, cta10 | |

## Offers (three sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Active offers, one action per code | Keep | (a) Card → OfferCard · (c) Booking Offers | «انسخ الكود وافتح رحّال» copies the code and opens the sheet, which shows the code and where to paste it |
| How to use a code (live steps) and the help line | Delete | — | The sheet already shows the code, the paste hint and the next steps |
| Ended offers, with their real end dates | Keep, folded | (a) Accordion with Item rows · (b) list2 | Closed by default, so the page doesn't end on deals the visitor missed (critique, AS-15) |
| Closing band | Delete | — | At 1440 it would share a screen with the offer buttons (two competing hand-offs) |

## App (four sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Hero: live H1, the steps before the tap or after the scan | Keep, simpler | (b) hero1 → PageHero · (c) Revolut · (d) real app crop | One button on phones; the QR on desktop |
| App preview: three real screens in tabs | Delete | — | Brief §4 cuts the app preview unless it maps to the reference; Revolut's page has none. Three of the four screenshots also show the contradicting offer banner (Q34) |
| What Rahal gives you (three live features) | Delete | — | Revolut's page is one headline, one line, one action |
| No SuperQi: store links | Keep | (a) Card ×2, Button · (b) download1 | The two real store links; no store badges |
| The three hand-off steps | Add | (b) process1 → Steps | «شنو يصير بعدين» |
| FAQ, then contact | Keep the FAQ | (a) Accordion | The newcomer questions stay ✎ (Q52) |
| Closing band | Delete | — | It would repeat the hero, and its «ما عندك SuperQi؟» link points to this page |

## Help (five sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| Live question H1 and the search (from two letters, with synonyms) | Keep | (b) hero1 · (a) InputGroup · (c) Klarna | Klarna's title, "how can we help" and one search field |
| Categories | Keep, as topic tiles | (a) Card | Klarna's tile grid; each tile jumps to its questions |
| Questions grouped by category | Keep | (a) Accordion per topic · (b) faq3 | |
| Entry requirements for Iraqi passports | Delete | — | Rahal offers no visas; Q57 is still open |
| Search with no results | Keep | (a) Empty | Clear the search, or contact us |
| Contact rows | Keep: WhatsApp, email, in-app | (a) Item · (b) contact7 | The second WhatsApp row («اسأل عن أحدث العروض») was a leftover of the cut personas; the address line goes too |
| Compact closing band | Keep | (b) cta10 | |

## Travel guides (three sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| H1, home's line, the search | Keep | (b) hero1 · (a) Input · (c) KAYAK | |
| 8 or 12 guides, then «كل الأدلة» | Replace: all 34 | (b) blog7 grid → MediaCard · (d) guide photos | This is the index, so it lists every guide. The five guides whose imported photo is mostly sky show a photo slot instead (AS-08) |
| Closing band | Keep | (b) cta10 | |

## Guide template, Türkiye (five sections)

| Element in A | Decision | Source now | Reason |
|---|---|---|---|
| The guide, its tagline, a wide photo | Keep: the photo beside the H1, one action | (b) hero1 · (c) Tripadvisor · (d) guide photo | «خطّط رحلتك لتركيا» opens the hand-off |
| Before you go | Keep, as four Items (flights, entry rule, money, language) | (a) Item · (c) Tripadvisor "Know before you go" | Dated with the guide's own «آخر تحديث» |
| The visa summary, its list and the visa-guide link | Delete | — | Rahal offers no visas; the entry rule stays as a fact |
| In this guide (all sections) | Keep, as a sticky contents card on desktop; hidden on phones | (a) Card · (b) resource1 | |
| The guide's own text | Keep | live text | Tips as quotes; the guide's FAQ as an Accordion |
| The playlist section | Delete | — | Needs a player; the data has no tracks |
| The free-eSIM line | Delete | — | The offer has ended (Q57); the line keeps its first sentence and links to eSIM |
| The FAQ question on visas | Delete | — | No visa service |
| Related guides (countries bordering Turkey) | Keep, three cards | (b) feature72 → MediaCard | Tripadvisor's "more" row |
| Closing: the planner with the destination filled in | Replace | (b) cta10 → CtaBand | One hand-off style; the planner lives on home, flights and hotels |


## Merge round (2026-12-06)
Mustafa's notes: merge the boards with V2's motion, a UX pass on every board, and promo banners. Full reasons: `docs/DECISIONS.md` AS-17 to AS-21. The V2 motion kept and dropped: `docs/design/MERGE-PLAN.md` §2.

| Element | Decision | Source now | Reason |
|---|---|---|---|
| Home offer cards (AHLAN31, PAYDAY40/LOYAL40) | Replace | shadcn Carousel of the week's banners (`banners.json`) under the search; Booking's offers carousel | Mustafa's note 3. The codes still live on Offers, one tap away via «كل العروض» |
| Home and app steps as bare titles | Replace | The same three steps with a line each (live campaign page + live flights page) | Three words each gave no new information |
| Services hub steps | Delete | — | The hub has no action to explain. Each service page explains its own path right after its search |
| Services as tall photo cards on phones | Replace | MediaCard `layout="row"` (photo beside the text below 768px) | Home's section shrank from 1,093px to 589px. Same card from 768px |
| Hotels' three unlabelled facts | Replace | The live «كيف يعمل الحجز» as Steps | A section without a heading. The facts' content is inside the steps |
| eSIM «تلفونك يشغّل الشريحتين» as its own section | Merge | The SIM vs eSIM section's lead line + its two items | It is one row of the comparison. Keeps the page at seven sections with the four live steps added |
| Guide hero button | Move | End of «قبل ما تسافر» | Readers come to read; the ask now follows the reason |
| Flights «شلون تشتغل الأقساط» link beside the steps' heading | Move | Under the steps (`Steps next`) | The next question goes after the answer |
| V2 ticket card (dotted route line, tear-off stub) | Delete | — | Mustafa's example of a V2 design problem |
| V2 eSIM scroll story (stage, SIM, plane, bars, endless scan line) | Delete | The four live steps | Invented illustration. The loop breaks the motion rules |
| V2 coverage pins on a dotted map, route-map arcs, departures flip board, app preview | Delete | — | Dotted decoration and invented pieces (some cut in AS-13 already) |
| V2 hotel filter demo, installment chips, payments collage, count-up numbers, chapter numbers | Delete | — | Invented data or decoration (MERGE-PLAN §2) |
