# V2 concept: «رحّال من جوّه» (Rahal from the inside)

## The concept in one paragraph
The new rahal.net is where an Iraqi traveller **rehearses the trip before opening the app**. The site is no longer a brochure with a download button; it's a visual travel desk. Every page is built around something you can **see or do**:
- **Plan:** plan a trip and watch it become a boarding-pass trip card.
- **Watch:** watch the Rahal mini-app work inside a coded phone.
- **Check:** check whether your phone takes an eSIM.
- **Copy:** copy a live promo code.
- **Follow:** follow a route arc from Baghdad to a country guide.
- **Board:** read the real Baghdad departures board.

Every one of those ends in the **same one-tap handoff**. It carries what you prepared into Rahal inside SuperQi: on a phone it opens the app, and on a desktop it shows a QR code.

The look is **flat but rich**:
- big real photography
- a flat 2px-stroke illustration family
- coded UI fragments
- full-width colour blocks
- large Arabic display type
- a dotted volt **route line** that runs down each page like a flight path, joining its chapters

## What's new vs the live site (30-second read)
| Today on rahal.net | In V2 |
|---|---|
| Service pages are short text pages under a shared template | Every service has a **deep, visual page**. eSIM becomes an **eSIM center** with Holafly-level depth: explainer animation, phone checker, install guide with mini-screens, SIM vs eSIM. |
| "حمل التطبيق" buttons that jump straight out | A **Trip Planner** → **trip card** → **handoff sheet** that shows what you prepared, explains the 3 next steps, and offers a **QR on desktop** |
| Static app screenshots | **Live App Preview**: the real app screens inside a coded phone, a walkthrough you can tap, floating status cards |
| A plain departures list | A **split-flap departures board** (real data from the live API) with "خطّط لهالوجهة" on each row |
| A 3D globe on the guides page | A **flat route map** with arcs from Iraqi airports, plus an accessible list view |
| Offers buried in the blog | An **Offers center**: active vs ended, filters, **tap-to-copy codes** that carry into the app |
| 12 FAQs on the homepage only | A **Help center**: 6 categories, instant search, support personas with WhatsApp messages pre-filled by topic |
| Installments explained in one blog post | A **Payments page**: IQD in SuperQi, Qi Card, installment **schedule chips** (3 / 5 / 10 months, from the live terms) |
| Guide pages | Guide index with **search, region chips, map and wishlist**. Guide pages with **sticky section chips, reading progress and "plan this trip"** |
| Visa as a service card | Visa content **re-framed as entry-requirement guides** inside the travel guide (Rahal doesn't sell visas) |

## Visual language, made specific

### Colour-block rhythm (never two identical backgrounds in a row)
| Page | Section backgrounds, top to bottom |
|---|---|
| Home | mint (hero + planner) → paper (رحّال بثواني) → forest (App Preview) → paper (services explorer) → volt band (eSIM teaser) → forest (departures) → paper (route map + guides) → mint (payments) → paper (offers) → forest (trust) → mint (support + help search) → volt (app band) → forest footer |
| eSIM | forest hero → paper (how it works, scrubbed) → mint (why) → paper (checker) → forest (install guide) → mint (coverage) → paper (SIM vs eSIM) → volt (offer) → paper (FAQ) → forest (app band) |
| Flights | mint hero (full planner) → paper (airports) → forest (how to book) → paper (popular routes) → forest board strip → mint (payments) → paper (FAQ) → volt (handoff) |
| Hotels | mint hero → paper (how it works) → forest (stays) → mint (payments) → paper (FAQ) → volt band |
| Payments | forest hero → paper (ways to pay) → mint (installments chips) → paper (terms) → volt (handoff) |
| Content pages (guides, blog, visa, about) | photo hero (forest overlay layer) → paper body with mint asides → volt CTA band → forest footer |

### Photo plan
- **Rahal's own images first:** guide hero images, blog covers, team photos, the four real app screenshots, the `mountain-hero.jpg` hero, partner logos. All are downloaded at build time into `src/assets/live/` and served as AVIF/WebP with `srcset`.
- **Unsplash only where Rahal has nothing** (Iraqi departure cities for the airport chips). Every photo is logged in `docs/assets.md` with photographer, URL and licence. No AI images and no "smiling traveller" stock.
- **Treatment:** large `rounded-card` crops or full-bleed. An optional forest **duotone layer** (a solid colour layer with `mix-blend-mode`, never a gradient). A location caption.

### Illustration list (`src/components/illustrations/`)
Plane · Passport · BoardingPass · Suitcase · SimCard → QrMark (morph in the eSIM explainer) · Phone · Wallet (IQD) · PayCard (Qi Card / Mastercard) · Calendar · MapPin · Palm · BaghdadSkyline · ShieldCheck · Chat · GlobeRoute · Signal. 2px forest strokes; volt, mint and paper fills; no text inside.

### Motion map (one hero moment per page + one signature interaction per section)
| Where | Motion | Its job |
|---|---|---|
| Home hero | Headline words rise; planner tabs slide a `layoutId` pill | orientation |
| Trip card | Ticket prints in; **tears** along the stub when you hand off | story, feedback |
| App Preview | Screens slide inside the phone; floating cards pop in; tap a card → jump | demo |
| Departures | **Split-flap** characters flip on data load and refresh | state change |
| Route map | Arcs **draw** from the origin airport; tap a pin → sheet springs up | orientation |
| eSIM explainer | **Scroll-scrubbed**: SIM chip morphs into a QR → phone scans → plane lands → signal bars fill | story |
| Install guide | Tabs slide; mini-screen steps advance | demo |
| Installments | One purchase splits into instalment **chips on a timeline** | explanation |
| Copy code | Tap → ✓ copied, a quick scale bump, then "استخدمه بالتطبيق" | feedback |
| Wishlist | Heart **pop** and count badge bump | feedback |
| Counters | Count up for real stats only | emphasis |
| Everything | `prefers-reduced-motion` → static final states, plain tables, no flips | access |

## Page list
`/` · `/services` · `/services/flights` · `/services/hotels` · `/services/esim` · `/services/payments` (new) · `/blog/offers` (Offers center) · `/help` (new) · `/app` · `/openapp/rahal` (kept: forwards to the app) · `/travel-guide` + 34 guides · `/visa` + entry-requirement guides · `/uae-staycation-deals` (if its data still exists) · `/blog` + posts · `/about` · `/maktab-rahal` · `/careers` · `/privacy` · `/ads/*` · 404. Each one in `ar` (default), `/en` (LTR) and `/ku` (Sorani, RTL).
