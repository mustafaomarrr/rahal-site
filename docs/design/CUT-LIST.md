# Cut list: Direction A against the four sources

Brief §4: every element of the Direction A boards was checked against the four allowed sources:
- **(a)** the component system (shadcn/ui)
- **(b)** a recorded block (shadcnblocks)
- **(c)** a Mobbin reference structure
- **(d)** a real Rahal asset

An element that maps to none of them is deleted or replaced with a system component.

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
| Planner: five Iraqi airport chips | Replace | (a) a «من وين» field that opens a list of the same five airports · (c) Booking's "Where from?" | Five chips plus three fields made the first screen busy; the choice is the same |
| Planner: «ذهاب وعودة / ذهاب فقط» radios | Keep | (a) ToggleGroup | KAYAK and Booking both keep trip type above the fields |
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

## The other ten pages
Filled in from each board's final build below.
