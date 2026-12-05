# Decisions log

Each entry: what was decided, why, and how to undo it. Newest phase at the bottom.
Open questions for the Rahal team live in [QUESTIONS.md](QUESTIONS.md). Where every string on the page came from is in [CONTENT-SOURCES.md](CONTENT-SOURCES.md).

---

## Phase 0 · Discovery and baseline (2026-12-03)

### D-01 · The master prompt file was missing, so the plan was rebuilt from CLAUDE.md
`docs/RAHAL-MASTER-PROMPT.md` did not exist: not in the project, not in `rahal-site.zip`, not anywhere under the user folder. The instruction was to run autonomously without asking, so the work follows a plan rebuilt from `CLAUDE.md`, `README.md` and the `rahal-ui` skill:

| Phase | Scope |
|---|---|
| 0 · Discovery | Toolchain check, baseline build and screenshots, crawl of the live rahal.net, content inventory, decision and question logs |
| 1 · Foundations | Fix token and accessibility defects in the starter, SuperQi link, content file filled from the live site |
| 2 · Sections | Header, Hero, Intro, Services and the service sheet, Steps, Why Rahal, FAQ, App section, Footer, sticky CTA, handoff sheet. Each one is checked at 390px |
| 3 · QA | 390 / 768 / reduced motion, overflow, console, touch targets, focus, contrast, bundle budget |
| 4 · Handoff | Final logs and a batched question list |

**Undo:** if the real master prompt differs, put it in `docs/` and diff its phases against this table. Everything below is logged per decision, so it can be reversed one item at a time.

### D-02 · Baseline before any change
- `npm run typecheck` ✓, `npm run build` ✓, JS **182.12 KB gzip** (budget 200 KB).
- `npm run shot`: no horizontal overflow, no console errors. Every visible string was a ✎ placeholder.
- Graphik Arabic files are not in `public/fonts`, so the fallback stack is used (Segoe UI on Windows). See Q-01.
- A Vite dev server for this project was already running (PID 3112). It was reused, not restarted.

### D-03 · The live site was crawled at 390px as the only content source
40 pages of https://www.rahal.net were captured with Playwright (text, headings, links, meta, screenshots). The FAQ answers were captured tab by tab, because only the first tab is in the DOM by default. The raw crawl stays outside the repo. Every string used is listed with its source URL in `CONTENT-SOURCES.md`.

### D-04 · Defects found in the starter (fixed in Phase 1)
| Defect | Why it matters |
|---|---|
| `SplitWords` hides every word (`aria-hidden`) and puts `aria-label` on a plain `<span>`, so the `h1` has no accessible name | Screen readers announce an empty heading |
| `ink-60` (forest 60% on white) measures about 3.8:1 on white and 3.6:1 on mint | Fails WCAG AA 4.5:1 for 14–16px secondary text |
| Raw hex in components (`#003E2B`, `#C7D6CF` in Services dots, `#00FF99` in the ticket) | Breaks the token rule |
| Services dots animate `width` | Breaks the transform/opacity-only rule |
| GSAP in Steps hard-codes `0.5` and `power3.out` | Breaks the motion-token rule |
| Handoff sheet does not move or trap focus and does not restore it | Keyboard and screen-reader users can tab behind the sheet |
| Menu has no Esc, no scroll lock and no focus handling | Same as above |
| Hero secondary CTA has no action | Dead button |
| The `aria-label` "القائمة" is hard-coded in Header | Breaks the "no text in components" rule |
| Focus ring is forest on forest in dark sections | Invisible focus |
| Steps puts `<span>` elements directly inside `<ol>` | Invalid list markup; screen readers miscount the steps |

---

## Phase 1 · Foundations

### D-05 · Page structure follows "trust before asking"
Order: **Hero → Intro (who) → Services (what, eSIM included) → Steps (how) → Why Rahal (trust) → [Stats, hidden] → FAQ → App section (the ask) → Footer (contact)**, plus a sticky bottom CTA and one handoff sheet.
Live sections left out, each for a stated reason, are listed in CONTENT-SOURCES.md. The main ones: the departures board, offers, stats, testimonials, partner logos, blog, careers and Maktab promos, support personas, newsletter, survey popup, and everything about visas. The FAQ partner question was dropped because it points to a form this site doesn't have (Q-12).
**Undo:** reorder or re-add sections in `src/App.tsx`.

### D-06 · One handoff sheet for every CTA; service cards open it with details
Every CTA (hero, sticky, menu, header, App section) opens the same sheet: live title and body, one "what happens next" line, one primary action and one way back. Tapping a service card opens **the same sheet** with that service's details: lead, points, and the four eSIM steps. That keeps one pattern and makes every path end in the handoff.
The confirm button is a real `<a href>`, not `window.location`, so long-press, "open in new tab" and the browser status bar all work.
**Undo:** in `App.tsx`, point `onOpenService` at `openApp`.

### D-07 · SuperQi link taken from the live site, tagged by placement
`config.superQiHref(source)` builds `https://link.qi.iq/app/3488020199034012/h5/%2Findex.html%3Futm_source%3Dwebsite_<source>`, the same pattern as the live store buttons. The source is one of hero · sticky · menu · header · app · service_flights · service_hotels · service_esim. To be confirmed in Q-04.

### D-08 · CTA label is the live "حمل التطبيق"
It's the label the live site uses everywhere. It may be inaccurate for people who already have SuperQi (Q-03). Change `hero.primaryCta`, `app.cta` and `handoff.sticky` in `site.ts`.

### D-09 · Numbers in Latin digits
`config.numberLocale = 'ar-IQ-u-nu-latn'` (it was `ar-IQ`, which gives ١٢٣). The live copy writes 24/7, 190, 5-10 and +964 in Latin digits, so Arabic-Indic step numbers would mix two systems on one screen (Q-10).
**Undo:** set it back to `'ar-IQ'`.

### D-10 · `ink-60` is now forest at 72%
| Mix | On white | On mint |
|---|---|---|
| 60% (old) | 3.76:1 ✗ | 3.54:1 ✗ |
| 72% (new) | 5.30:1 ✓ | 4.98:1 ✓ |

The token name is kept, so no component changes were needed. The rahal-ui skill table is updated. Brand confirmation in Q-11.
**Undo:** one line in `src/styles/index.css`.

### D-11 · Sticky bottom CTA, phones and tablets only
It appears once the hero CTA has scrolled above the screen. It hides while the App section or the footer is visible (they have their own CTA and contact), and from `lg` up (the header has the CTA there). It uses IntersectionObserver, not scroll math.

### D-12 · Formatting-only edits to live strings
None of these changes meaning:
- "رخّال" → "رحّال" in the FAQ answer "كيف أحجز تذكرة؟" and in the step copied from it. This is a typo of the brand name.
- "لماذا رحّال ؟" / "لماذا تختار رحّال ؟" → space before ؟ removed, so the ؟ can't wrap onto its own line.
- "…الإلكترونية eSIM- ، مع…" → "…الإلكترونية (eSIM)، مع…".
- "حمل تطبيق رحّال داخل - سوبركي - وأحجز…" → the dashes around سوبركي removed.
- eSIM steps: ordinal prefixes removed ("أول خطوة:", "ثانيًا:", "ثالثًا:", "رابعًا:") because the UI numbers them. Final period added to step 1.
- Airline list: " - " separators → "، ".
- The flights payment block renders title and body run together on the live page. It is split into title "ادفع بالطريقة التي تناسبك" and body.
- Final periods added: hotels payment body, eSIM lead.
- eSIM "ما هي الشريحة بدون شريحة": sentences 1 and 3 of the live paragraph, without the middle sentence.
- Steps: each title is one sentence of the FAQ answer "كيف أحجز تذكرة؟", and each body is one sentence of the flights page "كيف يعمل الحجز". Both are verbatim, recombined.

Spelling (missing hamza etc.) was **kept verbatim** pending Q-08g.

### D-13 · New shared building blocks
| File | What and why |
|---|---|
| `lib/useDialog.ts` | Shared modal behaviour for the menu and sheets: focus moves in, Tab is trapped, Esc closes, the page can't scroll behind, focus returns to the opener. |
| `ui/Sheet.tsx` | Bottom sheet with a fixed header (the only drag area, so scrolling long content can't dismiss it), a scrolling middle, and actions pinned in the thumb zone. Spring in, faster eased exit. Opacity-only with reduced motion. |
| `ui/Bidi.tsx` | Wraps every Latin run of a content string in `<bdi dir="ltr">`. Runs start and end on a letter or digit, so "eSIM." keeps its period on the Arabic side. |
| `ui/Icon.tsx` | 24px flat icons: Material Icons paths (Apache-2.0) and simplified social marks. Directional icons carry `dir: true` and are mirrored with `rtl:-scale-x-100`. |
| `ui/Logo.tsx` | The live wordmark SVG, in `currentColor`. |
| `ui/Button.tsx` | Now renders a link when given `href`. The pressed state on `secondary` is mint. |
| `lib/motion.ts` | New tokens: `gsapEase` (the same curves as GSAP names, so no CustomEase plugin), `press`, `exit()`, `parallax`, `dismiss`, `startOrigin()`. |
| `lib/config.ts` | `superQiHref()`, `formatNumber()`, `HandoffSource` type. |
| `vite.config.ts` | Small plugin that injects `<title>` and meta from `site.meta`, so `index.html` holds no copy. |

---

## Phase 2 · Sections

### D-14 · Motion, and the job of each animation
| Where | Motion | Job | Tool |
|---|---|---|---|
| Hero | Headline words rise; eyebrow, subtitle and CTAs fade up | orientation | Motion |
| Hero ticket | Slides in from the reading side; route draws and a plane flies BGW → العالم; ≤60px parallax on scroll | story (the one hero moment) | Motion |
| Intro | Words light up in reading order as you scroll | story | GSAP scrub |
| Services | Row staggers in; card press 0.98; indicator pill slides between slots | feedback, orientation | Motion (`layoutId`) |
| Steps | Progress line fills; each step lights up and its text rises | story | GSAP |
| Why / App | Quiet reveals | orientation | Motion |
| FAQ | Volt pill slides between tabs; answers expand | continuity | Motion (`layoutId`; height is the allowed exception for small text) |
| Sheet | Springs up; drag down, tap outside or Esc to close | feedback, orientation | Motion |
| Menu | Clip-path reveal; links stagger; CTA pinned at the bottom | orientation | Motion |
| Sticky CTA | Springs up and down | orientation | Motion |

Starter fixes:
- The Services dots animated `width` and used raw hex. They are now a sliding `layoutId` pill (transform only, tokens only).
- The Steps GSAP values are now tokens.
- The ticket SVG uses `currentColor`.
- **Reduced motion:** everything is static and fully visible. Verified by `REDUCED=1 npm run shot`.

### D-15 · Accessibility
- Skip link "تخطَّ إلى المحتوى" (live string), focusing `<main>`.
- `h1` is announced as "من قلب العراق إلى العالم". There is an sr-only copy; the animated words are `aria-hidden`.
- Menu and sheets: `role="dialog"`, `aria-modal`, labelled, with the `useDialog` behaviour (D-13). Openers carry `aria-haspopup="dialog"`.
- FAQ: real `tablist` / `tab` / `tabpanel`, roving `tabIndex`, arrow keys that follow RTL (← is next), Home and End. Each answer is a `region` labelled by its question.
- In-page nav moves focus to the target section, not only the scroll position.
- Focus ring switches to volt on dark surfaces (`.surface-dark`).
- Every touch target is ≥ 48px (checked by `npm run shot`).

### D-16 · Desktop is a fallback until frames exist
From `lg` (1024px) the header shows inline links and a CTA; the burger and sticky CTA hide. Content stays in the 640px column. Waiting on Q-15.

---

## Phase 3 · QA

### D-17 · `npm run shot` now checks interactions, not only screenshots
Added: `WIDTH`/`HEIGHT`; a touch-target audit; a ✎ count (page and open sheet); the h1 accessible name from the ARIA snapshot; open → focus → Tab-trap → Esc → focus-return checks for the menu, the generic sheet and two service sheets; the FAQ state; sticky CTA visibility; a full-page capture. It exits 1 on overflow, console errors or broken dialogs. CLAUDE.md is updated.

### D-18 · Final results (2026-12-03)
| Check | 390×844 | 390 reduced motion | 768×1024 | 1280×800 |
|---|---|---|---|---|
| Horizontal overflow | ✓ none | ✓ none | ✓ none | ✓ none |
| Console errors | ✓ none | ✓ none | ✓ none | ✓ none |
| Touch targets ≥ 48px | ✓ | ✓ | ✓ | ✓ |
| Menu / sheets: focus, trap, Esc, return | ✓ | ✓ | ✓ | ✓ (no menu at lg) |
| Sticky CTA mid-page / hidden at App | ✓ / ✓ | ✓ / ✓ | ✓ / ✓ | n/a (hidden at lg) |
| ✎ placeholders | 2, both in the sheet (Q-02) | same | same | same |

Rule sweep over `src/components`: no raw hex, no physical `ml-/mr-/pl-/pr-/left-/right-/text-left/right`, no letter-spacing or italics, no gradient, shadow or glow, no Arabic copy outside `site.ts`.

- `npm run typecheck` ✓ · `npm run build` ✓
- **JS 191.85 KB gzip** (budget 200, baseline 182.12) · CSS 5.58 KB gzip.
- The +9.7 KB is the real copy (Arabic text in `site.ts`) and the new sections.

Visual fixes made during QA:
- Headline words ran together. The space was inside the `inline-block` and collapsed; it is now outside.
- "eSIM." and "SuperQi." showed their period on the wrong side; fixed in `Bidi`.
- Services was 20px off the content column at 768px.
- Why Rahal cards were tightened.
- Intro spacing was reduced.

---

## Phase 4 · Handoff

### D-19 · What was not done, and why
- **Figma / Mobbin:** no frame links or references were shared, and the Figma connector isn't authorised in this session. The sections follow the starter, the skill and the live site (Q-17).
- **Lenis:** still off. Turning it on needs real-device testing in the SuperQi webview.
- **Lottie:** no files (Q-18). No new dependencies were added.
- **Git:** the folder is not a git repository, so there are no commits.
- **Budget headroom (~8 KB):** if more sections come, lazy-load the FAQ and the sheet with `React.lazy`. Preload the sheet on idle so the first tap stays instant (rahal-ui motion rule 7).

---

## Run 2 · Resume (2026-12-03)

### D-20 · Resume files were missing, so only stale docs were fixed
The request was to "resume from `docs/PROGRESS.md`, following `docs/RAHAL-MASTER-PROMPT.md`". Neither file existed in the project or anywhere under the user folder. (The only "progress" files found belong to a different project's ad work.) Every phase of the rebuilt plan was already done, and the remaining work is blocked on team answers. So no new phases were invented.
Done instead:
- Brought `README.md` up to date. It still said every string was ✎, that the SuperQi link needed replacing, that digits were Arabic-Indic, and that the bundle was 182 KB.
- Created `docs/PROGRESS.md` as the resume point: phase status, the next action each answer unblocks, and a session log.

**Undo:** delete `docs/PROGRESS.md` if the master prompt brings its own progress format.

---
---

# V2 (brief: `docs/RAHAL-V2-MASTER-PROMPT.md`, started 2026-12-04)

The V2 brief **overrides** CLAUDE.md, the rahal-ui skill and the V1 decisions above wherever they conflict. V1 is kept as the baseline commit `8a177f6` on `main`. All V2 work is on branch `v2`. Entries are numbered `V2-xx`.

## Phase 0 · Setup

### V2-01 · Git: repo created, V1 baseline on `main`, work on `v2`
The folder was not a git repository. Done: `git init`; V1 committed as the baseline (`8a177f6`); branch `v2` created. Commits use the existing global git identity. A repo-level `.gitattributes` pins LF line endings, which silences the Windows `autocrlf` warnings without changing system settings. Nothing is ever pushed.

### V2-02 · What V1 code is reusable in V2
| V1 piece | V2 fate |
|---|---|
| Tokens (`styles/index.css` `@theme`), motion tokens (`lib/motion.ts`) | **Keep**, then extend: display type scale up to 112px, new colour-block rhythm (§6) |
| `useDialog`, `Sheet`, `Bidi`, `Logo` (live SVG), `Icon` (Material, RTL-mirroring flag), `Button` (button or link), `SplitWords`, `Reveal`, `CountUp`, `LottieSlot` | **Port** into the V2 component library. They become direction-agnostic, because `/en` is LTR |
| `HandoffSheet` | **Rework**: add the prepared summary (trip card, plan, offer code), the 3 "what happens next" steps, "ما عندك SuperQi؟" store links, and a QR on desktop (§5.8) |
| `config.superQiHref` | **Keep and extend**: UTMs per page and placement (§5.8) |
| `scripts/shot.mjs` | **Generalise**: multi-page, multi-locale, 5 widths |
| V1 sections (Hero, Services, Steps, Faq, …) | **Pattern reference only.** V2 pages are rebuilt around the signature features (§5) |
| `site.ts` single content file | **Replace** with per-page, per-locale content files and typed collections |
| `index.html` + Vite SPA, the `vite.config.ts` meta plugin | **Replace** with Astro static pages (decided in Phase 3) |
| V1 docs | **Keep** as history. V2 adds the docs the brief lists |

### V2-03 · Tools
| Tool | Status |
|---|---|
| Playwright MCP | ✓ Loaded rahal.net and listed network requests. That is how the live API was found (V2-04) |
| Playwright (Node, devDependency) | ✓ Used for the crawler and QA scripts |
| Mobbin MCP | Loaded. Used in Phase 2 research |
| Figma MCP | Not used: §11 lists no Figma links (and the connector isn't authorised in this session) |
| `frontend-design` skill | **Not installed** here (the only plugin is Mobbin). Design direction comes from the rahal-ui skill and brief §6 |
| axe MCP | Failed to connect. Phase 5 uses `@axe-core/playwright` instead (justified when added) |

### V2-04 · The live site runs on a public JSON API, so the importer uses it
Rendering the homepage showed it is built from `https://www.rahal.net/api/*`: `flights?direction=Departure|Arrival`, `faqs`, `testimonials`, `home-offers`, `blogs`, `categories`, `wanderlist-settings`, and `ui-content?section=…` (services, stats, app_showcase, partners, travel_squad, partner_cta, …). Most payloads carry `_ar/_en/_ku` fields. The importer reads this structured data wherever it exists and falls back to rendered DOM blocks for everything else. Details: `docs/data-sources.md`.

### V2-05 · The crawler never sends analytics
The live site loads GA4 (`G-PTFPLJHC1J`), Google Ads (`AW-16896468145`) and PostHog. The crawler blocks all tracker hosts, so about 300 headless renders don't appear as fake visits in Rahal's analytics. V2 keeps the same tags (§5.8, Phase 3).

## Phase 1 · Discovery

### V2-06 · Crawl scope and outputs
- **Rendered with Playwright** (390px, trackers blocked): all 88 sitemap URLs × ar/en/ku, plus `/visa`, `/blog/offers`, `/uae-staycation-deals`, `/openapp/rahal` and `/app`, plus 72 internal paths discovered one level deep. **345 captures: 300 OK, 45 are 404s** (15 broken paths × 3 locales).
- **Outputs:**
  - `docs/content-inventory.md`: the index, global template strings and untranslated-text report.
  - `docs/inventory/<lang>/*.md`: exact text of every page in reading order.
  - `docs/data-sources.md`: 29 endpoints plus hand-written findings.
  - `docs/assets.md`: 239 images.
  - `docs/audit/`: 40 full-page screenshots (key templates at 390 and 1280 in ar; home, eSIM and Türkiye at 390 in en and ku).
- **Screenshot scope:** all 345 pages × 2 widths would be about 100 MB of images. The audit covers each template instead.

### V2-07 · Content source order for V2
1. **Structured live API**, in all three locales where present: `/api/blogs`, `/api/travel-guides`, `/api/faqs`, `/api/ui-content?section=…`, `/api/ads/*`.
2. **Rendered DOM** (`.cache/live/pages`) for content that has no API: guide bodies, visa guides, sitemap posts missing from `/api/blogs`.
3. **EDU / NEW MICROCOPY** written by us, marked for review.
Rahal-specific facts come only from steps 1 and 2.

### V2-08 · Facts V2 shows, and facts it refuses
| Claim | Evidence | V2 |
|---|---|---|
| 190+ eSIM countries | eSIM meta (ar/en), About, Kurdish service text | **Shown** (counter) |
| Flights from BGW, EBL, BSR, NJF to 200+ destinations, IQD | flights meta (ar/en) | **Shown** (counter) |
| Hotels payable in IQD or international cards | hotels meta | Shown |
| 0% installments over 3 / 5 / 10 months, Rafidain-salaried employees and retirees with Qi Card | live article | Shown with «حسب شروط الحملة» (Q4) |
| 263 countries · 54,353 cities · 7,462 destinations | stats API | **Refused**: 263 exceeds the number of countries (Q9) |
| 1.2M hotels / 450+ airlines vs 700+ airlines / 1M+ hotels vs the brief's 500,000+ / 700+ | stats API vs Kurdish copy vs brief | **Refused** until confirmed (Q9) |
| Testimonials | ids follow a seeded placeholder pattern | **Refused** (Q8) |
| UAE staycation AED prices | the page now redirects to home; no data anywhere | **Refused**; empty module, URL → `/services/hotels` (Q17) |
| "Iraq's #1 travel app" | meta description only | **Refused** (unverified superlative) |

### V2-09 · Offer status rule
**Rule:** show the live `offer_status`, except that an offer whose own text sets an end date that has passed is shown as **ended** (logged per offer).
**As of 2026-12-04:**
- **Active:** AHLAN31 (31,000 IQD off the first international booking, new users) and PAYDAY40 / LOYAL40 (25% / 10% up to 40,000 IQD).
- **Ended by its own dates:** the November draw ran "during November", with the final draw on 30 Nov.
- **Finished per the API:** 11 others. The brief's "PAYDAY40 ended" refers to a different post (`rahal-payday-travel-offer`), which is finished.

### V2-10 · Support personas use the live rendered names
The live site renders «احمد — الخبير الذكي» and «ندى — خبير المساعدة المتميز». The image files are `omar.png` and `layla.png`, and the brief says عمر / ليلى. The live render is the source of truth (Appendix A says so), so V2 uses احمد / ندى and the live photos. Q11.

### V2-11 · Departures board uses the live API, same-origin
`/api/flights` is public, but it sends no CORS headers. V2 calls it same-origin:
- **Dev and preview:** a Vite proxy forwards `/api` to rahal.net.
- **Production:** `/api/*` must keep reaching the current backend (Q7, Q26).
- **Fallback:** a snapshot captured at build time, labelled «بيانات محفوظة» when live data can't load.

### V2-12 · Canonical deep link = `link.qi.iq`, live UTM convention
`/openapp/rahal` is only an interstitial that links to `link.qi.iq`, so V2 links straight to `link.qi.iq`. UTMs use the single `utm_source=website_<placement>_<page>[_<detail>]_<locale>` the live site already uses, so existing reports keep working. No intent parameters are sent (Q3). `/openapp/rahal` stays as a URL and forwards with UTMs. Code: `src/lib/handoff.ts`, tested in `tests/unit/handoff.test.ts`.

### V2-13 · Inconsistencies found (also in QUESTIONS)
Instagram handles (Q16) · app-link patterns (V2-12) · "24/7" usage (Q12) · bilingual meta reused on en/ku (Q22) · untranslated Arabic on 109 en/ku pages (Q21) · persona names (Q11) · the stats (Q9) · Zain Cash only in Kurdish (Q15) · services meta lists visas and religious travel (Q10) · 15 broken internal links (Q18) · staycation page removed (Q17) · the November draw still "active" (V2-09) · eSIM calls/texts and activation wording (Q14) · the FAQ typo «رخّال» (fixed in V1). The typo «متطبات» from the brief wasn't found; it looks already fixed live.

## Phase 2 · Research synthesis

### V2-14 · Arguing against the concept, and the revisions
| Risk: what the team could still say | Revision now baked into the specs |
|---|---|
| "The home page is just the old skeleton, nicer" (hero, app block, why, offers, stats, FAQ, team, blog, newsletter) | Every old block is replaced by something you **do or see**. "Why Rahal" text cards become «رحّال بثواني» UI fragments. Static stats become the live departures board and the route map. The home FAQ becomes help search plus persona cards. The newsletter moves to the footer. The blog teaser becomes the guides carousel on the map. |
| "Too long and wordy on a phone" (13 chapters) | **Home copy budget: ≤ 25 words per chapter** outside the planner. Each chapter leads with a visual or an interaction. Chapters are joined by the route line, so scrolling feels like a journey, not a list. |
| "Why plan a trip with no prices?" | The planner is framed as «جهّز رحلتك» (prepare, don't search). The result is a **trip card** that is saved locally («رحلتك اللي خططتها») and repeated in the handoff sheet, so the visitor arrives in the app knowing exactly what to pick. Departures rows and guides **prefill** it, so it's connected to real data. |
| "Colour blocks again, like V1" | V1 had two colours of blocks. V2 leads with **photography** (hero destination strip, guide photos, city photos), the **ticket shape**, **coded product UI** and **large Arabic display type**. Blocks are the frame, not the content. |
| "The illustrations look generic" | Illustrations never stand alone. Each is paired with a UI fragment or real data (a boarding pass showing a real departure from `/api/flights`, a chip→QR morph tied to the real install steps). |
| "The app preview is fake" | It's built on the **4 real app screenshots** from the live API. Coded fragments only fill gaps and are captioned «واجهة توضيحية» (Q1). |
| "Guides are the same long text" | The guide template adds: hero photo with location caption, sticky section chips, reading progress, daily-cost lines turned into chips, the «للمسافر العراقي» box styled as a boarding pass, accordion FAQ, the country on the route map, and «خطّط هالرحلة» prefill. |
| "It's slow on 4G" | Astro static HTML. Islands hydrate `client:visible` or `client:idle`. AVIF/WebP with `srcset`. The map is pre-projected at build time (no map JS). GSAP only on the two pages with scroll stories. |

### V2-15 · Research inputs
- **Team reference (Holafly):** captured at 390px. Its order becomes the eSIM page order (`docs/references.md`).
- **Mobbin:** one targeted pull for mobile flight date pickers (American Airlines, CLEAR, Skyscanner, Fly Delta, Expedia, Agoda; iOS). It decided the date-sheet design: two date pills + nights, vertical months, a pinned confirm, **no prices in the calendar**. The other patterns already have curated references in the brief, so no further pulls were needed.

## Phase 3 · Foundations

### V2-16 · Architecture: Astro (static) + React islands + Tailwind v4
- **Astro**, as the brief recommends. ~100 URLs × 3 locales of content-heavy pages become zero-JS HTML, and interactive features hydrate only where they appear. Tokens, motion tokens and the skill rules are ported.
- **Version pins:**
  - **`astro@7.4.1` and `@astrojs/react@7.1.0` are pinned exactly.** Later patches require Node ≥ 22.23.4, and this machine runs Node 22.22.2. Upgrading system Node is outside the brief's safety rules.
  - **Audit:** `npm audit` reports 2 moderate advisories for astro ≤ 7.4.6. Neither applies here: one is XSS via *user-controlled dynamic tag names at runtime* (this is a static build from trusted content), the other is `@astrojs/node`'s image endpoint (not used).
  - **Upgrade path:** on Node ≥ 22.23.4, bump astro to ≥ 7.4.7 and @astrojs/react to the latest; nothing else changes.
  - **TypeScript 7.0.2 → 6.0.3:** `@astrojs/check` needs TS ^5 or ^6, and typescript-eslint needs < 6.1.
- **Routing:** `src/pages/[...lang]/…astro` with `getStaticPaths` for `ar` (no prefix), `en` and `ku`. One file per page serves all three locales.
- **Content:** global UI copy in `src/i18n/ui.ts`, page copy in `src/i18n/pages/*.ts`. Each holds an `ar`, `en` and `ku` object; missing en/ku keys fall back to Arabic and are recorded (`lib/i18n.ts`). Live content collections are in `src/data/*.json`, generated by the importer.

### V2-17 · Importer build stage (`node scripts/import-live.ts build`)
- **Outputs:** `site.json`, `guides.json` (34 × ar/en/ku, sections typed by kind), `posts.json` (27), `offers.json` (14, status rule V2-09), `visa.json` (9), `faq.json` (20), `departures.json` (snapshot). 183 images re-encoded to WebP in `src/assets/live/` (astro:assets builds AVIF/WebP `srcset`); inline post images go to `public/media/`.
- **Cleaning, logged as formatting-only:**
  - Post HTML is sanitised: `<style>` removed, encoded HTML blocks decoded, inline styles with gradients and shadows dropped, styled cards mapped to one flat `.md-card`, CTA paragraphs turned into brand buttons that open the handoff sheet.
  - Decorative emoji at the start of headings and list items are removed (anti-template rule).
- **Visa guides:**
  - The live **visa-assistance offer** («تريد نساعدك بالمعاملة؟ … احجي ويانا على واتساب») is **removed**, because Rahal doesn't sell visas (§2, Q10).
  - The related-articles list is dropped.
- **Map:** `node scripts/build-map.ts` pre-projects the world map (Equal Earth, land from Natural Earth 110m, Antarctica removed) with the 5 Iraqi airports, 34 guide cities and great-circle arcs, into `src/data/world-map.json` (71 KB, no map JS in the browser).

### V2-18 · The handoff sheet is vanilla, not a React island
A React + `motion` handoff island cost **~126 KB gzip on every page**, over the 120 KB content-page budget before any content.
- **Replacement:** static markup in `Base.astro` and a vanilla controller (`src/scripts/handoff.ts`, **6.8 KB gzip**) on the native `<dialog>`, which gives focus trap, Esc and an inert page for free.
- **Features kept:** swipe-down to close, focus return, the ticket tear, copy-code, and a desktop-only QR (lazy `uqr`, ~4 KB).
- **Result:** content pages load **~8 KB of JS**.
- **Islands** open the same sheet through `openHandoff()` (`lib/handoff-events.ts`). The mobile menu is also a native `<dialog>`.

### V2-19 · Dependencies added or removed (each justified)
| Package | Why |
|---|---|
| `astro`, `@astrojs/react` | Architecture (V2-16) |
| `uqr` | Client-side QR for the desktop handoff (~4 KB gzip, loaded only on desktop when the sheet opens), as §5.8 asks |
| `d3-geo`, `topojson-client`, `world-atlas` (dev) | Build-time map projection only (V2-17). Nothing ships to the browser |
| `vitest` (dev) | Unit tests for the planner state and the deep-link builder (§7) |
| `@playwright/test`, `@axe-core/playwright` (dev) | e2e core path in 3 locales and axe checks (§7, Phase 5). The axe MCP is unavailable |
| `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-astro`, `eslint-plugin-react-hooks` (dev) | Linting (§7) |
| `@astrojs/check`, `@types/node` (dev) | Type-checking `.astro` files and Node scripts |
| removed `vite`, `@vitejs/plugin-react` | Provided by Astro |
| not added: `eslint-plugin-jsx-a11y` | Doesn't support ESLint 10 yet. axe covers accessibility at runtime |

### V2-20 · Analytics, fonts, flat CSS
- **Analytics:** the same GA4 and Google Ads tags as live, but emitted only when the site is built with `PUBLIC_ANALYTICS=1`, so local QA and previews never send hits. PostHog needs the project key (Q24).
- **Fonts:** `@font-face` lives in `public/fonts/fonts.css` and is linked (and preloaded) **only when the Graphik files exist**. Missing files therefore don't cause 404 console errors. `/ku` (lang `ckb`) gets a Kurdish-safe fallback stack (Noto Sans Arabic UI first) (§3.2, Q19).
- **Flat:** the ticket notches are two circles painted in the surrounding surface colour (`--surface`), and the route line is a dotted border. No CSS gradient functions anywhere, not even as masks.

### V2-21 · Home page (Phase 4 · page 1)
**Built:** the 11 chapters of §8, joined by the numbered route-line pill: hero, «رحّال بثواني», App Preview, services explorer, eSIM teaser, departures board, route map with the guides carousel, payments, offers, trust, support, app band. All chapters keep the brief's order. Copy comes from the live home page or is marked in `src/i18n/pages/home.ts`.
- **Hero:**
  - Live headline and subline, with the volt block on «إلى العالم».
  - The compact Trip Planner (`client:load`).
  - A destination strip using the photo-only crops (V2-17).
  - The IATA and «جزء من منظومة SuperQi» pills on desktop only, because on phones the planner must stay inside the first screen.
- **Board on phones:** the flight number and status move under the destination (their columns hide below `sm`). Character tiles are always LTR (`dir="ltr"` on the tile row), because the RTL flex row was printing «19:00» as «00:91».
- **Verified:**
  - 390, 768 and 1280 with no overflow.
  - ar, en, ku and reduced motion.
  - Core path: search «اسطن» → Istanbul → dates → trip card → handoff sheet → `utm_source=website_planner_flights_home_istanbul_ar`, and the trip is saved to localStorage.
  - Zero console errors.
  - astro check, ESLint and Vitest all clean.

**Self-critique: what the team would still call "same as before" or "not visual enough", and what was done**
| Finding | Action |
|---|---|
| Hero headline and subline are the live ones | Kept on purpose: it is the brand line. What's new is the planner and photo strip under it |
| Departures board exists on the live site too | Now split-flap, with arrivals, live data, a snapshot fallback and a "plan this destination" action that prefills the planner. Different in use, not only in look |
| Installments widget reads like a wireframe (two grey bars and three squares) | Rebuilt as a timeline schedule on `/services/payments` and back-ported (see that page's entry) |
| Trust section has no reviews | Correct: no real reviews were found (Q4). Stats, partner logos and Instagram are all live data |
| Partner logo wall is dense on phones (3 columns, 24 logos) | Kept: the wall itself is the message, and the logos are live assets |
| Light card inside the dark trust section had invisible soft text | Fixed with a general `.on-light` helper (mirror of `.on-dark`) |
| Date-range text broke badly in the compact ticket | `dateRange()` uses `Intl.DateTimeFormat#formatRange`, giving «14–21 كانون الأول» |
| Services photo: the caption chip covered the BGW chip | Origin chips moved to the top of the photo |

### V2-22 · Flat SVG route map replaces the live 3D globe (brand compliance)
The live home page has a WebGL globe. V2 uses a flat, pre-projected SVG map (V2-17) with animated arcs, because §3.2 and §5.4 forbid 3D/WebGL. It also costs no map JavaScript, works with reduced motion (static arcs) and has a list view. The land is a static, cacheable image (`public/images/world-land.svg`, generated by `npm run map`), with arcs and pins drawn on top in the same viewBox. That keeps ~50 KB of path data out of every page that shows the map.

### V2-23 · Page weight
- Island props: the planner's 40 places and ~250 countries are passed as one packed string (`src/lib/pack.ts`). Astro's object serialisation had doubled them. Home HTML went from 450 KB to 340 KB raw (≈85 KB gzip).
- `<Picture>` fallback format is WebP, not the source PNG (PNG fallbacks were up to 600 KB each in `dist`).
- Budget check: `node scripts/budget.mjs` after `astro build`. Home is 142 KB gzip JS in total and 134 KB at startup (budget 200 KB). The planner page is the only other template allowed 200 KB.
- Helpers for the page loop: `scripts/strips.mjs` (full page cut into readable strips) and `scripts/board-check.mjs` (waits for live board rows).

### V2-24 · `/services/esim` (Phase 4 · page 2)
**Built:**
1. Forest hero: live title, 190+, a dual-line visual (Iraqi number for calls + eSIM for data, from the live service page) and the SIM→QR morph.
2. «شلون تشتغل؟» scroll explainer: four beats, all with live wording.
3. The five live reasons, each with a coded fragment.
4. The live «أربع خطوات قبل الإقلاع».
5. Compatibility checker.
6. Install guide (EDU – review): iPhone/Android × QR/manual, nested tabs, 16 coded mini screens.
7. Coverage search.
8. SIM vs eSIM table (EDU).
9. FAQ: 4 live + 2 EDU, with FAQPage JSON-LD.
10. App band.

**Decisions:**
- **Explainer without GSAP:** the beats are discrete, so a plain IntersectionObserver sets `data-beat`, CSS animates transform/opacity, and the stage is CSS `position: sticky` (no pin). This costs about 1 KB instead of ~45 KB of GSAP + ScrollTrigger. With reduced motion the states are the same, without transitions. Without JS, the beats read as a list.
- **Coverage search is honest:** 190+ is the confirmed claim. The result names the country and says «تأكد من باقات هالبلد وأسعارها داخل التطبيق». The handoff carries the country in its summary and UTM (`website_coverage_esim_tr_ar`). Pins light up only for the 34 guide countries (decorative). No per-country availability or price is shown (TODO_DATA, Q1).
- **No eSIM offers block:** all three eSIM offers on the live site are ended (`rahal-get-free-esim`, `rahal-world-cup-esim`, `rahal-payday-travel-offer`). The free-eSIM-with-booking offer is therefore not featured (§5.5); it stays in the ended archive on the Offers page.
- **New shared pieces:** `Breadcrumbs.astro` (BreadcrumbList JSON-LD), `Faq.astro` (native `<details>`, FAQPage JSON-LD), `MiniScreen.astro`, `EsimStage.astro`, `scripts/beats.ts`, `scripts/coverage.ts`. Static handoff anchors can now carry a note summary (`data-handoff-title` + `data-handoff-note`).
- **Weight:** the checker island dropped `motion` (its one fade is now the CSS `.enter-rise`). Page JS went from 127 KB to 80 KB gzip, 10 KB at startup.
- **Placement names** no longer repeat the page (`hero`, `coverage`, not `esim_hero`).

**Self-critique: "same as before" / "not visual enough"**
| Finding | Action |
|---|---|
| The live eSIM page is a long text article | Every live paragraph is now a visual moment: beats, reason fragments, numbered steps, mini screens, map |
| Install steps are our wording, not Rahal's | Marked EDU – review, with the note that menu names differ per phone (Q28) |
| The explainer has big empty gaps on phones in a static screenshot | Expected: the stage is sticky while scrolling (checked mid-scroll at 390 and 1280). The text that used to show above the sticky stage is now covered |
| The QR in the explainer overflowed the small phone | Sizes are now relative to the phone, and the scan line moves inside a clipped track |

### V2-25 · `/services/flights` (Phase 4 · page 3)
**Built:**
1. Mint hero: the live title and lead, and the **full** Trip Planner.
2. Five airport tiles (split-flap IATA letters). A tile press prefills the planner's origin. ISU is marked «حسب التوفر بالتطبيق» (Q13).
3. The live «خطوات واضحة» steps, each with a coded screen. MiniScreen gained `search`, `results` (live partner logos), `pay`, `ticket` and `bookings`.
4. Eight routes from Baghdad with guide photos. «خطّط هالرحلة» prefills the planner (`data-plan` + `scripts/plan.ts`); «اقرأ الدليل» links to the guide.
5. The live airline network: six named airlines as logos, plus three region cards.
6. Departures board.
7. Payments, linking to `/services/payments`.
8. The live note for Iraqi travellers (three questions), linking to the entry requirements at `/visa` and to WhatsApp with a prefilled message.
9. The live changes and cancellation text, with a coded "my bookings" screen.
10. FAQ (live booking + payments).
11. App band.

**Decisions:**
- **English copy:** the live `/en/services/flights` is a different, older text. It claims "700 international airlines", which the ar and ku pages don't make. English here translates the live Arabic, and the 700 figure is not used (Q30).
- **Ended offers left out:** the Careem pickup and free eSIM offers are ended, so neither is featured (§8 flights items 7–8).
- **Grid items:** they now use `minmax(0, 1fr)` columns. A wrapped island (planner) inside an `auto` track had pushed the hero off-canvas at 390.
- **Routes on phones:** a swipe row (17 rem cards, snap), and a grid from `sm`. Eight stacked cards were ~3000 px.
- **JS:** 138 KB gzip (heavy template, budget 200).

**Self-critique: "same as before" / "not visual enough"**
| Finding | Action |
|---|---|
| The live flights page is text blocks («card-green», «card-dark») | Each block is now an interaction or a coded screen: tiles prefill the planner, steps have screens, regions are cards with logos |
| The airport tiles have no photos (Rahal has no city photos; Q23) | Split-flap IATA letters make them ownable without stock photos |
| The decorative passport block took a full phone screen | Shown from `lg` only |

### V2-26 · `/services/hotels` (Phase 4 · page 4)
**Built:**
1. Hero: the live title and lead, with the full planner opened on the hotels tab.
2. The live «بحث، مقارنة، حجز» text with a **filter demo**: the live filter names (rating, price, location, stay type) re-sort three coded result cards with a FLIP move (`scripts/filters.ts`). The cards have no names and no prices, only relative bars.
3. Before booking: location (a mini map with radius and landmarks) and price comparison (bars). Both are live text.
4. The four live hotel categories.
5. The five live destination groups. A city chip opens the planner on hotels with that city when it's a planner place; otherwise it opens the hotels tab with the city field focused.
6. Payments (live: installments via أقساطي).
7. Partner hotel logos (live).
8. The live note for Iraqi travellers, with WhatsApp.
9. FAQ.
10. App band.

**Decisions:**
- **Not shown:**
  - Hotel counts: the live stats say 1.2M, the brief 500,000+, the old en page one million (Q9).
  - UAE staycation deals: the live URL redirects to the home page and there is no deals data. The module renders nothing until there is data (§5.7 "never invented").
  - The «international cards» claim: it isn't on the live hotels page.
- **English copy:** the live en hotels page is an older text ("one million properties", "instant confirmation", "verified reviews"). English translates the live Arabic (Q30).
- **Budget:** the pages that carry the full Trip Planner (home, flights, hotels) are interactive templates under the 200 KB budget. Hotels is 135 KB. Every other page must stay ≤120 KB. A later optimisation could move the planner off `motion`; that would save ~40 KB on all three.
- **Planner units:** the guest and room fields read «2 نزيل · 1 غرفة» and "1 guest / 2 guests" (new unit keys), instead of repeating the field labels. Prefill now focuses the right next field for each service.

**Self-critique**
| Finding | Action |
|---|---|
| The live page is six text blocks | Each one is now visual or interactive: filter demo, mini map, price bars, star cards, tappable city chips |
| Unmatched cities (Iraqi cities, Abu Dhabi, Kuwait, Ankara) can't prefill | They still open the hotels planner with the city search focused, so the action is consistent |

### V2-27 · `/services/payments` (Phase 4 · page 5, new page)
**Built:**
1. Forest hero: the live «دفع آمن بالدينار العراقي» card text, with card, wallet, IQD and 0% visuals.
2. The three live ways to pay (card, SuperQi wallet, installments, from the live FAQ), each with its own visual, and the live security line.
3. «أقساطي»: the new **schedule visual** (`Installments.astro`). One booking bar splits into 3, 5 or 10 segments; the period is announced through a polite live region; no amounts are shown. Below it, the five live benefits.
4. Who qualifies: the three live conditions, plus the live "one employee at home is enough" family note.
5. Terms: a five-day timeline (free cancellation, then installment cancellation fees) and the live cancellation and fee notes. A source line links the article and shows its update date.
6. FAQ (live payments).
7. App band.

**Decisions:**
- **Source of terms:** the only source for installment terms is the live article `/blog/installments-with-zero-fees`, updated 2026-11-11. It says the campaign runs two months but gives no end date, so the widget says «حسب شروط الحملة وفترتها» (Q31).
- **Kurdish:** the live Kurdish article is a poor machine translation («پاڕێزگە» = "province" used for "booking"). The ku copy keeps the same facts in clean drafts (Q31).
- **Shared widget:** the same widget replaces the home page's wireframe-like widget (V2-21 critique, back-ported). Its labels live in `i18n/pages/payments.ts`, shared by both pages.
- **Weight:** 8 KB of JS (vanilla `installments.ts`).

**Self-critique**
| Finding | Action |
|---|---|
| A payments page could easily become a legal text dump | The terms became a two-state timeline. The full live text stays below it, because it's binding information |
| Five benefit cards stacked to ~850 px on phones | Swipe row below `sm` |

---

# Design-first reset (brief: `docs/RAHAL-DESIGN-FIRST-PROMPT.md`, 2026-12-05)

Entries are numbered `DF-xx`. The design-first brief overrides the V2 build order: no more page building in code until a direction is approved in Figma.

### DF-01 · Freeze
- The V2 code was committed as is (`a0cf42a chore: freeze V2 code before design-first reset`).
- Phase 4 page building is paused after page 5, `/services/payments`.
- The engine stays: content, data, i18n, planner logic, hand-off, departures API, SEO, tests, and motion/GSAP.

### DF-02 · Design skills installed (project scope)
- **Impeccable 4.13.2:** installed with `npx impeccable install --project --providers=claude --no-hooks -y`.
  - It wrote `.claude/skills/impeccable/` and `.claude/agents/impeccable-*`.
  - Its installer also put its engine binary in `~/.impeccable/bin/`. That's outside the repo; it's the tool's own runtime.
  - **No hooks:** they would run the detector on every edit, which is noise while we're not building. Turn them on with `impeccable hooks on` when the rebuild starts.
- **Emil Kowalski's `emil-design-eng`:** installed with `npx skills add … --copy`. That added `.claude/skills/emil-design-eng/` and `skills-lock.json`.
  - skills.sh flagged a Snyk "medium" risk. I read the whole file: it contains only design guidance, with no scripts and no tool instructions.
- **`/plugin marketplace add pbakaus/impeccable`:** not run. It is a slash command the user types in the CLI, and the npx install provides the same skills at project scope.

### DF-03 · PRODUCT.md written without the interview
Impeccable's `init` interviews the user. The brief allows one stop only (the end of section 6), so PRODUCT.md was written from the briefs and the live site, with every inferred fact marked. To be reviewed with the team.

### DF-04 · How the critique ran
- **Assessment A (design review):** two isolated sub-agents, one for home and eSIM and one for flights and hotels. Each read the rubric, the 102 section shots and the sources, and neither saw the detector output.
- **Assessment B (detector):** `impeccable detect --json` on the 4 URLs × 2 viewports, plus `src/`, run in the parent.
- **Skipped:**
  - The browser overlay, because this session has no tab to show the user.
  - The questions, because of the one-stop rule.
  - The `.impeccable/critique` snapshots: the report lives in `docs/design/AI-TELLS.md` and `CRITIQUE-CURRENT.md`.

### DF-05 · Mobbin research
- Four parallel research agents, three site parts each, ran 107 searches. They saved 114 picks to the new Mobbin collection «Rahal.net references» (`bf17ead9-…`) and downloaded the 3 best per part.
- The downloads live in `docs/design/refs/` and are **gitignored**: they're third-party screenshots for internal reference; links are in REFERENCES.md.
- Almosafer, Wego, Holafly, Tamara, and the Careem and Talabat websites are not on Mobbin, so **no Arabic or RTL reference exists there**.

### DF-06 · Figma isn't connected, so HTML boards stand in for Figma pages
The claude.ai **Figma connector needs authorization**. This session is non-interactive, so it can't run the OAuth step.

| Option | Why |
|---|---|
| (a) Stop and ask | Breaks the brief's one-stop rule |
| (b) Write a Figma plugin that builds the file | Untestable from here; a broken plugin wastes Mustafa's time |
| (c) **Chosen:** static design boards in `design/` that mirror the three Figma pages | Rendered to PNG at 390 and 1440, and ready to be captured into the Figma file as soon as the connector is authorized (or imported with html.to.design) |

The boards are **not site code**: they live outside `src/` and never ship. The tradeoff is that "design in Figma, not in code" is only half honoured until Figma is connected (Q32).

### DF-07 · Comparable directions
All three directions show the same content in the same order (hero → services → payments → trust), so the team compares design, not information architecture. Why these first three sections:
- **Services:** what you can do.
- **Payments:** how you pay; dinar and installments are the differentiator.
- **Trust:** why believe a company you've never heard of.

### DF-08 · Hero copy
The brief §1 sentence is split with no new words:
- **H1:** «احجز طيران، فنادق و eSIM»
- **Sub-line:** «داخل تطبيق SuperQi، وادفع بالدينار أو بالأقساط.»

The live «من قلب العراق إلى العالم» is a slogan and fails the 3-second test. Approval: Q37.

### DF-09 · Photography
- **Guide crops (`guides/*-photo.webp`):** not used. They are cut from designed covers, with a dark gradient band, a watermark and stray letters, at 600px.
- **Campaign photos (`posts/*-photo.webp`):** used, with crops that scale the overlays out.
- **The family-at-the-airport photo** carries direction A.
- **`mountain-hero`:** not used. It's generic and not Iraqi.
- Originals and licence: Q36.

### DF-10 · Volt discipline
- Volt is for the hand-off action. In B only, it also marks the three service words, which are links.
- No volt section backgrounds. This follows the critique: volt was used for "five things" and lost its meaning as the action colour.

### DF-11 · Icons
- Lucide at a 1.75 stroke, because it matches the outline icons in the real app.
- Material filled icons in `src/` get replaced in the rebuild, not now.

### DF-12 · Trust marks
| Claim | Mark |
|---|---|
| IATA | The real logo |
| SuperQi | We have no logo file, so a labelled grey placeholder (Q35), not a generic phone icon |
| WhatsApp | A line chat icon, as a channel cue |

### DF-13 · P0 data fix (not page building)
- **Problem:** the eSIM coverage search said Rahal eSIM "works" in Israel, because `COUNTRY_CODES` was a generic ISO list. That's a legal and reputational risk under Iraq's 2022 law.
- **Fix:** IL removed, with a comment so it never comes back.
- **Still open:** the list is still not Rahal's real coverage, and Iran is missing (Q33).

### DF-14 · Font
- Graphik Arabic is installed on the design machine. The boards and screenshots render in it, which Chromium confirmed by measuring widths.
- Visitors still get a fallback until the licensed woff2 files are in `public/fonts` (Q11).

### DF-15 · Critique round on the three directions (brief §6)
**Round 1.** An isolated reviewer (Assessment A) scored A 17/32, B 20/32 and C 19/32 (all "Acceptable"). The detector found 2–3 small issues per direction: 10px placeholder labels, and B's 104px H1.

**Fixes applied before presenting:**

| Scope | Fixes |
|---|---|
| All three | A «ما عندك SuperQi؟» path next to the hand-off. One spelling, «SuperQi», in the comps (pending Q37). Payments as two options: «الدفع المباشر بالدينار» beside «الدفع بالأقساط», with the eligibility line at body size. A sticky hand-off bar on phones after the hero. Kurdish in the language switch. An Arabic gloss for IATA («الاتحاد الدولي للنقل الجوي», EDU, to review). «تواصل معنا» instead of an unsourced support title. 48px tabs. |
| A | Removed the hero search form and the date field: they look like a booking engine but can't pass anything to the app (Q3, Q40). Services as rows at every width. One hand-off label. |
| B | Volt only on the action. One real app screen as proof. Headings larger than their items. Display size for the H1 only, at 84px (H1 is the four words; «داخل تطبيق SuperQi» is its own line). Condition at body size. IATA badge beside its claim. |
| C | Hero cropped to the app's own top (status bar, SuperQi controls, Rahal logo, the three service tiles), above the stale AHLAN31 banner. All three services visible with readable crops of the real screens. Payments heading before the placeholder. A wider hero sub-line. |

**Detector after the fixes:** 0 findings on all six frames.

The 13 "cramped padding" hits from the source scan are false positives. The padding sits on child elements and section classes, and the layout-aware URL scans find none.

### DF-16 · Copy in the comps
- **Strings composed only from live phrases:** «الدفع المباشر بالدينار» / «الدفع بالأقساط» (from `home.preview`), the split eligibility sentence, and «بحث الطيران/فنادق في تطبيق رحّال» (the live alt text plus «في تطبيق رحّال»).
- **Marked for team approval:** the IATA gloss.

### DF-17 · Verdict pass and recommendation
- **Verdict pass** (a fresh reviewer, round 2) on the fixed directions: A 21/32, B 24/32, C 22/32.
  - All 3-second tests pass.
  - The detector finds 0 issues on all six frames.
- **Recommendation in REVIEW.md: B as the base, with C's real app crops as proof per service.**
  - Both reviews called B's first screen the clearest, and it depends least on assets we don't have.
  - C is the alternative if fresh screenshots come soon.
  - A only works with a real photo set.
- **Unattended-run rule (Impeccable):** one correction round only. The open items from the verdict are listed in REVIEW.md, not fixed in a second pass.
- **After the verdict:** four mechanical corrections were applied and labelled as not re-reviewed:
  - the live eligibility wording
  - body-size option text
  - the «؟» spacing
  - C's service blocks as single links

---

## Direction A v3: Mustafa's pick (2026-12-05)

### DF-18 · Decision
Mustafa chose **Direction A (quiet photography)** as the base and asked to bring back the useful V2 work:
1. The hero keeps the service chips and the full Trip Planner as a working tool, restyled to A.
2. The planner is honest: «كمّل حجزك بالتطبيق», a readable price note, and a hand-off sheet that carries the trip.
3. No cut-off airport chip.
4. A keep / restyle / cut verdict for every V2 component (`docs/design/KEEP-OR-CUT.md`).
5. The A boards updated, critiqued and fixed.
6. Real photos only, from `assets/brand/`.

### DF-19 · The service chips are now the planner's tabs
- **Why:** V2 showed «طيران · فنادق · eSIM» twice, 60px apart, as chips (links) and as tabs (switch). The critique flagged it (F13), and an eyebrow row above the H1 is an Impeccable ban.
- **Now:** one calm underline row does both jobs. It switches the planner, and each panel ends with a link to its service page («تفاصيل حجز الطيران / الفنادق / رحّال eSIM»), so no function is lost.
- **Reversible:** if Mustafa wants the chips as a separate row back, it goes under the sub-line, not above the H1.

### DF-20 · Airport chips wrap, they don't scroll
- All five (بغداد، أربيل، البصرة، النجف، السليمانية) fit at 390 in two rows, Arabic name first and the code small.
- No horizontal scroll, so no edge fade is needed. A fade would be a gradient mask, which breaks the flat-colour rule.
- Nothing is truncated.

### DF-21 · Planner honesty
- The main button reads «كمّل حجزك بالتطبيق».
- «الأسعار المحدثة داخل التطبيق» is 15px in forest with an info icon, not small grey text.
- The hand-off sheet shows «اللي جهّزته» (route, date, travellers), the 3 steps, the button, «ما عندك SuperQi؟», and a QR on desktop.
- No barcode "boarding pass", because it suggested a booking had been made.
- The sheet promises nothing about pre-filling the app; that depends on Q3.

### DF-22 · Photos from `assets/brand/` only
- The folder doesn't exist yet, so every photo slot shows a labelled grey placeholder naming the file it expects.
- `design/boards/js/a.js` loads `assets/brand/<slot>.(webp|jpg|jpeg|png)` automatically: drop a photo in with the slot's name and the boards show it.
- The campaign/ad crops used in v1–v2 are retired.

### DF-23 · Home composition (A v3)
**On home:**
- hero with the planner
- services
- offers (active only)
- payments (two options)
- travel guides
- trust
- help (search, two WhatsApp contact rows, top questions)
- app band
- footer
- a sticky hand-off bar on phones

**Moved to their service pages** (shown on the components board `frames/a-parts.html`):
- departures → /services/flights
- eSIM dual-SIM card, checker and install guide → /services/esim
- app preview → home lower down, or /app (open)
- installments schedule → /services/payments

### DF-24 · Critique of Direction A v3 and the fix round (v3.1)
**Before the fixes:**
- **Assessment A** (an isolated reviewer, rubric, 7 renders plus probes at 360 / 390×664 / 412 / 768) scored **22/36**, up from V2's 19/36.
- **Assessment B** (the detector) found 1 issue: the placeholder captions were at 3.8:1 contrast.

**Fixes, in one batch** (Impeccable allows one correction round on an unattended run):

| Finding | Fix |
|---|---|
| **F1: no hand-off on the first phone screen** at real heights | The sticky bar now shows whenever the hero button is off screen in either direction. Verified with `scripts/fold-check.mjs`: a hand-off is on the first screen at 360×740, 390×664, 390×844 and 412×760. |
| **F2: sheet honesty** | The sheet adds «بالتطبيق اختار نفس الرحلة» and a «انسخ التفاصيل» button, because the app can't receive the trip yet (Q3). |
| **F8: sheet close** | A 48px «إغلاق» on both the sheet and the dialog. |
| **F3: clipped date value** | Fields are in order where → when → who, on separate rows on phones; `min-width:0`. The weekday is fixed (12 Dec 2026 is a Saturday). Home and parts use the same layout. |
| **F4: type sizes** | Down to the token sizes (34/26/18/16/14 phone; 56/36/21 desktop). |
| **F5: touch targets** | Every target is 48px: radios, copy buttons, the logo link, footer links, and separate language links. |
| **F6: two codes, one button** | One row per code (PAYDAY40, LOYAL40), each with its own copy button; Arabic labels sit outside the LTR code. |
| **F7: Arabic consistency** | «SuperQi» everywhere; hamzas fixed («أهم العروض»، «إلى العالم»); the help lead that pointed to missing categories is dropped. |
| **F9: install-guide radios** | The radio rule is scoped, so the dots render round. |
| **F10: split-hero void at 1440** | The hero is now a one-line statement, a wide photo band, and the planner as a full-width bar over its edge, the Booking/Airbnb convention. One landscape photo serves both 390 and 1440. |
| **F11: no real app screen on home** | The real app home screen is in the closing band. |
| **F12: missing kept components** | Now drawn: the 3 pickers, the installments schedule, SIM vs eSIM, route cards, the open FAQ, the copied state, breadcrumbs, the cancellation timeline. |
| **F13: soft titles** | Titles are forest. |
| **F14: no volt** | Volt has one job: the closing band on forest (the volt CTA). |
| **F15: loud partner logos** | Logos are grayscale, with Arabic alt text. |
| **F16: departures** | 24h times throughout, no duplicate label, width capped. |
| **F17: off-palette checker** | The checker result is on mint with an info icon. |
| **F18: app preview** | The steps get chevrons; the crop starts below the phone's status bar. |
| **F19: four «اقرأ الدليل»** | One real fact per guide (its tagline from `guides.json`). |
| **F20: white strip under the footer** | The phone clearance moved inside the footer. Buttons stop stretching from 640px up. |
| **Detector finding** | Placeholder captions darkened. |

**Detector after the fixes:** 0 findings on all four renders (home and parts, 390 and 1440).

**Left open, for Mustafa to weigh:**
- The page leans on photos that don't exist yet (Q46).
- The site's field semantics (real radio inputs, tabpanels) are for the build.
- A 768px tablet layout isn't drawn.
- Persona names wait on the team (Q44).
- The reviewer suggests remembering the last-used origin for frequent travellers: an engine feature for the build.

## Round 3: the remaining pages in Direction A (2026-12-05)

### DF-25 · A approved; one hand-off at a time
**Mustafa's review:**
- A is approved, and merging the chips into the planner tabs is fine.
- New rule: never two competing CTAs.

**How it works:**
- `design/boards/js/sticky.js` treats the planner's button and the closing band as primary hand-offs (`data-cta`).
- The phone sticky bar (`data-sticky`) and the desktop header button (`data-header-cta`) appear only while no primary is at least half on screen.
- The desktop header is sticky, so its button covers the middle of the page.
- On phones, dates and travellers share one row again, wrapping rather than clipping, so the planner's button sits inside the first 844px screen.

**Verified** with `scripts/cta-check.mjs`: at most 1 hand-off visible at every scroll position, at 390×844, 360×740, 390×664 and 1440×900.

### DF-26 · Support personas: still cut
Mustafa's reply contained both options of the template ("real people → bring them back with real photos / not real → keep cut") without choosing one. Until he picks, the plain contact rows stay and no person is shown. If they're real, real photos and names are needed (Q44).

### DF-27 · Two blockers this round, and what was done instead
**1. Photos.** `assets/brand/` doesn't exist anywhere in the project.
- I didn't search the rest of Downloads for images: that would be guessing, and it holds unrelated personal files.
- The photo slots keep their labelled placeholders and pick the photos up automatically once they're saved there.
- The second critique of A runs once the photos are in, so it judges the real imagery.

**2. Figma.**
- The `figma@claude-plugins-official` plugin is installed and enabled.
- Its MCP server was refused with the stored sign-in, and the claude.ai Figma connector isn't connected in this session either.
- The ten pages are designed as boards first, the same as A. They move into the Figma file together with A once this session can reach Figma.

### DF-28 · How the ten pages are designed
- **Four designers in parallel:**
  - Services hub, Payments, Offers
  - eSIM, App
  - Flights, Hotels
  - Help, Travel guide index, Guide template
- **The same rulebook for all four:**
  - A's components and tokens only
  - real content only, with new wording listed for approval
  - real assets only
  - one hand-off at a time
  - the AI-tells list banned
  - no edits to shared files
- **Their own checks:** each designer checks its renders at 390 and 1440, runs `cta-check` and the detector, and fixes what they find.
- **Critique:** isolated reviewers then critique every page, and one fix round follows.

### DF-29 · Figma dropped
Mustafa: "Skip Figma completely." The boards in `design/boards/` are the design source. He reviews them in the browser and sends notes.
- **Removed:** the Figma step from PROGRESS, REVIEW and `design/README.md`; Q32 and Q49 from QUESTIONS.md.
- **Kept as history:** the earlier Figma decisions (DF-06, DF-27).
- **Plugin:** the Figma plugin stays installed and unused. Uninstalling it is Mustafa's call.

### DF-30 · One hand-off at a time: the exact rule
Mustafa's rule is "never two competing CTAs". The sticky bar first hid once half of a main button was visible, but `cta-check` counted any 8px of one. That left about 20px of scroll where both showed, and the coarse sampling missed it.
- **The rule now (`design/boards/js/sticky.js`):** the phone sticky bar and the desktop header button hide while **any part** of a primary hand-off button (`[data-cta]`) is on screen below the sticky header.
- **The bar never covers a main button.** A first version also treated the strip under the bar as covered. On flights at 390×844 that made the bar cover the planner button on arrival (782–838px), which was critique F1. Now the bar slides away as soon as a main button starts to come into view.
- **Short phones:** if the first screen ends above the planner button, as on home at 390×664, the bar is that screen's hand-off. That keeps DF-24.
- **Movement:** the bar slides (320ms in, 200ms out) and the header button fades instead of collapsing, so the header doesn't shift. With reduced motion they switch without moving.
- **Edges:** the watched area is 1px inside each edge. A button that exactly touches the header counts as on screen in both the script and the check, so they never disagree at the boundary.
- **Resizing:** the script rebuilds when the window crosses 1024px, because the boards are reviewed by resizing one window.
- **The check (`scripts/cta-check.mjs`):** uses the same rule and samples every 101px instead of every third of a screen. It also reports positions with no hand-off at all, and now runs at 768×1024 and 390×664 as well.
- **Result:** all 11 boards show exactly one hand-off at every position at 390×844, 768×1024, 1440×900, 360×740 and 390×664, except the Türkiye guide at 768. Its fix round handles that.

### DF-31 · Shared pieces moved into `a.css`
Several page designers had written the same rules on their own pages, so they are now shared:
- breadcrumbs
- 48px header links, and the current-page underline in the nav
- the header logo link
- the planner fields on phones
- room under the footer for the sticky bar

Also:
- **Footer links** are block, not flex. Flex dropped the space before a Latin word («رحّال eSIM» showed as «رحّالeSIM»).
- **Text wrapping:** `text-wrap: pretty` now covers list items as well as paragraphs.
- **Desktop margin:** 40px inside a centred 1280px container. That is still 120px gutters at 1440, and 944px of content at 1024. Between 1024 and 1279px the closing band drops the app picture.
- **Renders:** full-page renders leave out the phone sticky bar, which a full-page capture would draw mid-page. The first-screen and scrolled shots still show it.

### DF-32 · Hotels guests on phones: two even lines
At 390 the half-width guests field has about 97px for its value, and «نزيلان، غرفة واحدة» needs about 130px. The value now breaks evenly («نزيلان،» / «غرفة واحدة»), and the date label stays on one line. Shortening approved wording, or stacking the fields and pushing the main button down, would be worse.

### DF-33 · Every hand-off button opens the hand-off sheet
The critique of the first three pages found a gap. On desktop, the hero and header buttons led nowhere: the QR and «ما عندك SuperQi؟» existed only in the closing band. The hand-off sheet itself was a static drawing in `a-parts.html`. The hand-off is the one path the site exists for, so the boards now behave like the site's HandoffSheet: every `<a data-handoff>` opens it.
- **`design/boards/js/handoff.js` (on every A board):**
  - **What opens it:** every hand-off button, meaning `[data-cta]`, the desktop header button, the phone sticky bar's button and `[data-handoff]`.
  - **What appears:** the kept sheet on phones, or the kept QR dialog on desktop.
- **Carries the trip:** from a planner, the sheet lists what the visitor picked (for example «ذهاب وعودة · بغداد BGW · مسافر واحد»). It keeps the honest «بالتطبيق اختار نفس الرحلة» and «انسخ التفاصيل» (Q3).
- **Offer codes:** a button with `data-code` copies the code and shows it in the sheet, with the page's own line about where to paste it.
- **Behaviour:** the same as `src/lib/useDialog.ts`.
  - Focus moves in and Tab stays inside.
  - Esc or the dimmed backdrop closes it, and focus returns to the button.
  - The page doesn't scroll behind it.
  - It slides in over 500ms and out over 350ms with the site's ease-out curve (mirrored into `tokens.css`).
  - It doesn't move at all with reduced motion.
- **The backdrop:** flat forest at 60% opacity. No gradient or blur.
- **Grouped actions:** `data-cta-group` marks a list of parallel actions (one per offer code). `cta-check` counts such a list once, and the sticky bar still hides while any of them is visible.
- **Verified:** on home at 390 and 1440, plus the closing band on all 11 page boards; 0 errors.

### DF-34 · The type tokens follow the approved home
The home board uses 56/74 for the desktop H1 and 21px for desktop leads and H3s, and every page copied it. `tokens.css` still said 54, 20 and 22, so the critic found sizes that weren't on the scale. The tokens now match the approved home:
- **Desktop:** H1 56/74 · lead 21/34 · H3 21/32
- **Phone:** unchanged

Pages may only use token sizes and line heights, which also removes the 16/27 and 14/20 lines the critic found.

### DF-35 · Shared fixes from the Round 3 critiques
The four critiques found some problems in shared parts, not in one page. I fixed those once; the page designers fix the rest in one round each.
- **Screenshot crops are fluid (`.crop`, base.css).**
  - **Before:** a fixed pixel width. At 360 the eSIM steps pushed the page 10px sideways (P1), and the closing band's app picture was clipped.
  - **Now:** `--dw` is the preferred width and the crop never grows past its box. The height comes from the source ratio and the screenshot is placed in percentages.
  - **Checked:** every crop on 8 boards is pixel-identical at 390 and 1440.
- **Sizes on the token scale.**
  - **Phones:** `.noapp`, the footer and the sticky caption were 15px and the large button 17px, all off the scale. They now use the small and body tokens: the same values on desktop, 14 and 16 on phones.
  - **Controls:** buttons and the header links share `--fs-ui` (16px), so the language links no longer sit 1px larger than the menu.
- **The planner's eSIM tab says «افتح رحّال بالتطبيق».** Buying a data package isn't a booking, and «كمّل حجزك» suggested one had already started. Flights and hotels keep «كمّل حجزك بالتطبيق».
- **The hotels date field is «التواريخ»,** the flights tab's label. «الدخول – الخروج» broke onto two lines at 360, and the calendar already shows check-in and check-out.
- **The sticky caption** keeps to two lines at 360 (micro size below 380px).
- **Home's help block:**
  - It links to the Help page («كل الأسئلة»).
  - Both WhatsApp rows use the message icon; the headset read as a phone call.
  - «كيف أحجز تذكرة؟» replaces «هل تقدمون تأمين سفر؟», because insurance is unconfirmed (Q6) and the other pages hold it back.
- **Not adopted:** the suggestion to show the sticky bar only after the hero button has scrolled away. It would leave short phones without a hand-off on the first screen (DF-24). Fixing the rule itself (DF-30) removed the real problem: the bar covering a visible button.

### DF-36 · Offer codes on home, and the boards as one prototype
- **Home's offer cards keep a plain «انسخ الكود».**
  - **What I tried first:** I gave home the Offers page's «انسخ الكود وافتح رحّال».
  - **Why it failed:** at 768×1024 that put the planner button and the code buttons on one screen, two competing hand-offs. Home's hand-off is the planner.
  - **Now:** on home, copying is a utility, not a hand-off. The sheet remembers the copied code, so whichever hand-off the visitor uses next shows the code with the page's live hint about where to paste it.
  - **The Offers page** keeps the combined action, because it has no planner.
- **The boards link to each other.** The header, logo, footer (the «خدماتنا» heading leads to the hub), breadcrumbs, "see all" links, home's service rows, the planner's details link (it follows the tab) and «ما عندك SuperQi؟» → App all open the matching board. Only links still pointing nowhere were changed, and the current page is marked in the menu.
- **One photo name per guide:** the hotels board used `guide-uk` while the guide index used `guide-united-kingdom` (the guide data's slug). Both now use the slug, so one photo fills both.

## Assemble reset (2026-12-05) · brief: [RAHAL-ASSEMBLE-PROMPT.md](RAHAL-ASSEMBLE-PROMPT.md)
Mustafa's verdict on the ten A boards: too much going on, and many parts still look AI-made. New rule: stop inventing UI and **assemble** the site from a component system, free blocks and one big-company reference per page. Decisions are `AS-xx`. The engine (content import, i18n, data, planner logic, hand-off links, departures API, SEO, tests) stays as it is.

### AS-01 · Freeze
`99aff60` freezes the A boards (as committed in `eb567ba`) and adds the brief.

### AS-02 · Component system: shadcn/ui
Evaluated against what the site needs:

| Need | shadcn/ui | Untitled UI React |
|---|---|---|
| RTL | Official: `rtl: true` in `components.json`, the CLI writes logical classes and flips icons; `DirectionProvider`; documented Vite/Next/Start setups | v8 base components use logical properties; a `migrate` CLI; RTL-aware icons |
| Astro + React islands | Official `--template astro`; plain React components | React (React Aria); no Astro guide |
| Tailwind v4 | Yes | Yes |
| Accessibility | Radix (or Base UI / React Aria) primitives | React Aria |
| "Big company" look | Neutral, takes brand tokens through a small token set | More finished out of the box, but the look leans on shadows and a 25–950 colour scale per role |
| Free section blocks | Large free ecosystem (shadcnblocks, the registry directory) | One free variant per marketing category; the rest is PRO |
| Icons | Lucide (already the board icons, DF-11) | Untitled UI icons |
| Tooling | CLI 4.24, registries, MCP server | CLI |

**Picked: shadcn/ui**, base **Radix** (most free blocks assume Radix's `asChild`), style **Maia** ("soft and rounded, generous spacing", the closest to big consumer apps on phones), **RTL on**, icons **Lucide**. Untitled UI's flat brand fit is weaker: its look depends on shadows we can't use, and its free marketing sections are too few to assemble ten pages from.

### AS-03 · Where the boards are built: `design/kit/`
- `design/kit/` is a standalone Vite + React 19 + TypeScript + Tailwind v4 app created with `npx shadcn init -t vite -b radix -p maia --rtl`, with its own `package.json` and `node_modules`. **Nothing in `src/` or the site's `package.json` changed** ("no site code until he approves").
- Vite, not Astro, for the boards: every board is interactive at once and builds in a second. The components are plain React, so they move into the Astro site unchanged as islands (shadcn has an Astro template); each island then needs its own `DirectionProvider`.
- **The engine is reused, not copied:** the kit imports `src/lib/handoff.ts` (deep links, store links), `src/data/places.ts` (Iraqi airports, destinations), `src/lib/search.ts` (Arabic folding) and `src/lib/dates.ts` through an `@engine` alias, and the live wordmark from `src/components/ui/Logo.tsx`.
- Build: `cd design/kit && npx vite build` → `design/boards/assemble/` (served by `node scripts/serve-design.mjs`). Dev: `npx vite` on port 4410.
- The scaffold's own `git init` was removed, so the kit is part of this repository.
- New dependencies (kit only): `radix-ui`, `class-variance-authority`, `cn`, `tw-animate-css`, `lucide-react`, `cmdk`, `vaul`, `sonner`, `react-day-picker`, `date-fns`, `embla-carousel-react`, `next-themes` (sonner's theme hook). The scaffold's Hugeicons and Figtree were removed.

### AS-04 · The brand goes in through tokens only (`design/kit/src/index.css`)
- **Colours:** `--primary` forest, `--secondary`/`--accent` mint, `--muted` a 4% forest tint, `--muted-foreground` forest 72% (5.3:1), `--border` forest 14%, `--input` forest 22%, `--ring` forest.
- **Forest surfaces use shadcn's `dark` scope.** Put `class="dark"` on a section and every component in it switches: background forest, text white, and `--primary` becomes **volt**. That is the only way volt appears: as the fill of the main button on forest (DF-10). A white card on a forest band uses `class="light"`, and the `dark:` variant is scoped so it doesn't leak into that card.
- **Type:** every Tailwind size (`text-xs` … `text-7xl`) lands on the approved Rahal scale (phone 12/14/16/18/19/26/34, desktop 13/15/17/21/21/36/56, with their line heights), so any block's heading classes inherit the brand scale. Letter-spacing tokens are 0 (Arabic is cursive) and the leading tokens are taller.
- **Flat:** the whole shadow, inset-shadow, drop-shadow and blur scales are empty, and `black` (used by the overlays at 80%) is forest. No component was restyled one by one.
- **Radius** 12px base (cards ≈ 22px, buttons and fields pill-shaped, as Maia draws them). **Font** Graphik Arabic by name. **Grid** `container` = 20px margins on phones, 40px inside a 1280px container on desktop (DF-31).

### AS-05 · One touch-size pass on the system (48px rule)
Maia ships 36px controls. The size maps were changed once, in the components themselves (`design/kit/scripts/touch-sizes.mjs` lists every edit): buttons default 48px (sm 40, lg 56, icon 48), inputs, selects, input groups, command input and toggles 48px, the tab list 56px (so each tab is 49px), navigation-menu triggers 48px, calendar cells 44px, breadcrumb links 48px high. Button text moves from 14 to 16px (`--fs-ui`, DF-35). No call site sets its own size.

### AS-06 · Blocks: shadcnblocks (free)
- **Tailark:** its registry answers 401 for every block without an account, so it's out.
- **ui.shadcn.com/blocks:** these are app blocks (dashboards, sidebars, login), not marketing sections.
- **shadcnblocks free blocks** are installed with the shadcn CLI. Their terms allow fetching free blocks, installing and modifying them in an end product (also commercial) and keeping them in the repository; they may not be republished as a kit.
- Installed: navbar1, hero1, hero7, feature72, feature3, process1, logos8, cta10, faq3, footer7, contact7, gallery6, blog7, download1, resource1, list2. The untouched originals are parked in `design/kit/src/blocks/` (not built); the adapted versions live in `design/kit/src/components/site/`, and each one names its source. Which section came from which block: [design/SOURCES.md](design/SOURCES.md).
- Nothing was taken from a block's text, brand or images.

### AS-07 · One Mobbin reference per page
See [design/SOURCES.md](design/SOURCES.md) for links, local copies and what each page follows. Gaps on Mobbin:
- **Booking.com** has no web screens on Mobbin, only the iOS app, which is the closest to our phone-first home anyway.
- **Skyscanner** isn't on Mobbin, so flights follow KAYAK.
- **Holafly** isn't on Mobbin; eSIM follows the team's own reference (`esim.holafly.com/ar/what-is-esim/`), captured locally in Round 2.
- **Airbnb's help centre** isn't on Mobbin (only gift-card and referral FAQs), so Help follows Klarna's customer service page.

### AS-08 · Real assets for this round
- **Brand photos:** `assets/brand/` still doesn't exist (Q48). Every brand photo is a plain labelled placeholder that names the file it waits for, and fills itself once the file exists (`PhotoSlot`).
- **Destination photos:** brief §5 now allows the imported Rahal guide images, so guide cards and the guide hero use `src/assets/live/guides/<slug>-photo.webp`. These are social cards: the crop starts at the top so the baked "rahal.net" mark and the volt bar stay out of frame, and five images (azerbaijan, indonesia, maldives, mexico, russia) are cropped a little tighter because a letter of the baked title reaches the right edge. This replaces DF-22's "assets/brand only" for destinations, as the new brief says.
- **App screens:** `assets/app-screens/` doesn't exist (Q34). The four live screenshots all show the AHLAN31 "25%" banner that contradicts the 31,000 IQD offer, so only two crops without the banner are used (flight search, hotel search form). Every other screen is a labelled placeholder.
- **Icons:** Lucide only.

### AS-09 · The planner, assembled
- Built from system parts: Tabs (service), ToggleGroup (trip type), outline-button fields that open a Popover on desktop or a Drawer on phones (shadcn's responsive pattern), Command (search), Calendar (Iraqi month names, Saturday-first weeks, Western digits), a ButtonGroup stepper, and the main button.
- **Structure:** Booking.com's search card on phones (one field per row, one full-width button), KAYAK's single bar on desktop (fields and the button on one line).
- **What changed from A:** the five Iraqi airport chips become a «من وين» field that opens the list of the same five airports (Booking's "Where from?"); the details link under the button is gone (the services section links to each service page); the price note stays.

### AS-10 · One hand-off style, one hand-off at a time
- The hand-off is shadcn's responsive dialog: a **Drawer** on phones (button opens Rahal in SuperQi, «ما عندك SuperQi؟» → App) and a **Dialog** with the real QR code on desktop. It carries the planner's picks («بالتطبيق اختار نفس الرحلة») or an offer code, exactly as DF-33 and DF-36.
- Focus moves into it (vaul needs `autoFocus`; it's on), Esc and the backdrop close it, and focus returns to the button.
- The sticky phone bar and the desktop header button still hide while any main button (`data-cta`) is on screen (DF-30), now as a React hook.

### AS-11 · How the ten pages were assembled
- **Four builders in parallel**, each given one Mobbin reference per page:
  - services, payments, offers
  - flights, hotels
  - eSIM, app
  - help, travel guides, the guide template
- **One rulebook for all four:**
  - the shared site parts and system components only
  - copy reused from the A boards or the live site, with every new line listed (Q60)
  - at most seven sections per page
  - two card styles
  - three content text sizes per section
  - the busy test
  - no edits to shared files
- **A pause:** all four stopped on the usage limit at about 22:35 and were resumed after it reset, from where they stopped.
- **Checks on every page,** at 390, 768 and 1440:
  - `scripts/assemble-shots.mjs`: overflow measured on element edges, console errors, broken images, touch targets under 48px, the section count, and the busy test on the first phone screen
  - `scripts/assemble-cta-check.mjs`: one hand-off at a time at every scroll position, at 390×844, 768×1024, 1440×900, 360×740 and 390×664
- **Results:** every page passes. Section counts: home 6, services 4, flights 5, hotels 5, eSIM 7, payments 5, offers 3, help 5, app 4, guides 3, guide 5.

### AS-12 · Shared fixes from the builders' reports
Each fix was made once, in the shared part:
- **Hand-off focus:** focus returns to the button that opened the sheet. It opens from code, not from a Radix trigger, so the button is remembered.
- **Planner values** may take two lines instead of being cut off (DF-32). The hotels guests field is wider on desktop.
- **Guide photos:**
  - A brand photo `guide-<slug>` wins when it exists.
  - Five imported photos that are mostly sky or blur once cropped (egypt, lebanon, portugal, canada, saudi-arabia) show a labelled slot instead.
  - Saudi Arabia's baked letter is cropped like the other four.
- **Layout:**
  - Breadcrumb links are 48×48.
  - A page hero's bottom gap is 16/32px, so hero plus section no longer stack to 112/192px.
  - The FAQ starts where headings start.
  - The step grid follows the number of steps.
  - The claim list follows its count.
  - Claim icons sit on mint, so they stay visible on tinted sections.
- **CtaBand:** «ما عندك SuperQi؟» can point elsewhere.
- **One hand-off at a time:**
  - The rule now re-scans main buttons when they change (a tab switch, a result).
  - The offer buttons are one group (`data-cta-group`), so a list of codes counts as one action.
- **Guides data:** the guides pages read a slice of `src/data/guides.json` (names and taglines, plus Türkiye in full) through a small Vite module, so the guides page ships 26 KB of data instead of 612 KB.
- **The checks:**
  - Images clipped inside their own frame no longer count as overflow.
  - Lazy images are loaded before full-page captures (the blank cards were a capture artefact).
  - The bar is ignored on desktop, where it isn't displayed.

### AS-13 · Cut by the assemble rule (brief §4)
- **The departures board, the route map and the app preview are cut.** None maps to its page's reference: KAYAK's flights page has no departures board, and Revolut's app page has no preview. The app screenshots also contradict the current offer (Q34).
- **Home is six sections, in the brief's order.** Payments, guides and help moved off home: the hero line still says «وادفع بالدينار أو بالأقساط», and the header links reach guides and help.
- **Also cut:**
  - the trust block on the hub
  - the airline and hotel-chain rows on service pages (one logo row, on home)
  - the how-to-use-a-code steps (the sheet shows the code, the paste hint and the steps)
  - the visa content on Help and in the guide (Rahal offers no visas)
  - the guide's playlist and the ended free-eSIM line
- **Asked:** Q62 asks whether any of these should come back, as a plain system component.
- **Listed:** every element is in [design/CUT-LIST.md](design/CUT-LIST.md) with its decision and reason.

### AS-14 · How the hard limits are counted
- **Sections:** `main`'s direct sections, the hero and the closing band included.
- **Card styles:** two.
  - **Media card:** a shadcn Card with the photo on top.
  - **Plain card:** a shadcn Card without a photo (offers, ways to pay, topic tiles, store links).
  - Rows (Items) and accordions are lists, not cards.
- **Text sizes:** at most three content sizes per section (the H2, one title size, and body or small).
  - Control labels (buttons, tabs, fields) use the one UI size and don't count.
  - Every Tailwind size maps onto the Rahal scale (AS-04), so a block can't bring in a size of its own.
- **One primary action per screen:** checked at every scroll position, not only the first screen (AS-11). Parallel buttons of one kind (one per offer code) count once, as DF-33 decided.

### AS-15 · The critique and the one fix round
- **How it ran:** Impeccable `critique`, unattended.
  - **Assessment A:** three isolated reviewers (home/services/payments/offers; flights/hotels/eSIM; help/app/guides/guide).
  - **Assessment B:** one detector and browser-overlay agent.
  - No agent saw another's output.
  - Questions skipped: the brief allows one stop, after §7.
  - Snapshots weren't written to `.impeccable/critique/`: the full report is [design/REVIEW.md](design/REVIEW.md).
- **Scores before fixing:** home 23/40, services 25/36, flights 27/40, hotels 26/40, eSIM 28/40, payments 24/36, offers 29/40, help 30/40, app 25/36, guides 26/36, guide 22/32.
- **Findings:** 141 from the reviewers and 24 from the detector (2 real).
- **Fixed, all P1:**
  - home's ten-control search: home now uses a compact planner with three fields; the origin and trip type moved inside the pickers;
  - the planner promising to "continue": every planner button says «افتح رحّال بالتطبيق», and the sheet lists picks only once something was picked;
  - destination cards leading away: they now fill the planner;
  - the desktop calendar off screen: it opens below, one month, and the page scrolls to make room;
  - hotels not knowing Najaf: the Iraqi cities are in the hotel list;
  - the app screenshot reading as a form: it's cut above its own button and framed;
  - the eSIM install method: made visible as a ✎ line until the team answers (Q53).
- **One tap on phones (changes DF-33):**
  - A hand-off with nothing to carry is now a plain link into SuperQi on phones; link.qi.iq already falls back to the store.
  - The sheet opens only to carry a trip or a code, or on desktop for the QR.
  - All three reviewers flagged the second tap. Q63 asks Mustafa to confirm.
- **Shared, fixed once:**
  - **Bands:** the band title «احصل على رحّال داخل تطبيق {SuperQi}» (the live /app H1) replaces «حمّل رحّال…».
  - **How it works:** home's steps are titled «شنو يصير بعدين» (A), because they are the hand-off steps.
  - **Template tells:** plain step numbers, a claim list without icon tiles, one level of box in offer cards, logos four to a row, ended offers folded.
  - **Accessibility:**
    - a skip link
    - `--ring` forest-900, so the system's 50% ring reaches 3:1
    - a visible overlay edge (ring 20%), because shadows are banned
    - inactive tabs at muted-foreground (4.5:1)
    - a forest border on the selected toggle
    - card titles as headings (h2 where cards sit under the H1)
    - Arabic calendar labels
    - close buttons on phone sheets
    - «تم النسخ» only after a real copy
    - the Toaster top-centred, flat and named in Arabic
  - **Arabic text:** short Latin runs never break across lines.
  - **The guide template:** contents on phones, tips as tinted notes (no side bar), lines about 75 characters on desktop.
  - **Help and the guide index:** the search is marked as the first screen's main action.
  - **App page:** its store links hide the bar without counting as a hand-off (`data-cta-quiet`).
- **System pass:** the component edits are recorded in `design/kit/scripts/system-pass.mjs` (renamed from `touch-sizes.mjs`): popover and select edges, the toggle's selected mark, the tab contrast.
- **Not fixed (held as questions or for the build):**
  - SuperQi webview detection, a "didn't open?" recovery and a pending state (Q63)
  - children and rooms in the steppers
  - per-answer links in Help
  - the payments eligibility checklist and the 0% fine print beside the claim (Q51)
  - hotels' own block (Q54)
  - page-aware band copy
  - the dialect pass on live strings

### AS-16 · Compare pairs, the busy test and the team PDF
- **`scripts/assemble-compare.mjs`:** writes each board beside its Mobbin reference at 390 and 1440 into `docs/design/compare/`, at the same place in the page; payments also gets its steps beside Klarna's. The folder is gitignored, like `refs/`, because it holds third-party screenshots.
- **The busy test** is automated in `assemble-shots.mjs`: on the first phone screen, one H1, one main action and one hand-off. Every page passes. The four elements per page are listed in REVIEW.
- **`scripts/assemble-team-pdf.mjs`** builds `docs/design/TEAM-REVIEW.pdf` from `docs/design/team-review.json`:
  - a cover;
  - one A4 landscape page per board, with the Arabic name, two or three lines on what's clearer than today's rahal.net (checked against the 4 December captures in `docs/audit/`), the first screen at 390×844 and the whole page as a map in columns.
- **Screenshot storage:** full-size PNGs stay local. JPEG copies of the 390 and 1440 shots are committed in `docs/design/assemble/review/` (6 MB).

## Merge round (Mustafa's review notes, 2026-12-06)
Notes: one result from the boards and the V2 site; a senior UX pass on every board; promo banners on home; re-run the checks; still no `src/` changes. Plan: `docs/design/MERGE-PLAN.md`. Walk-through: `docs/design/UX-PASS.md`.

### AS-17 · One result: the boards' structure, V2's purposeful motion
- **Boards:** each page's structure and its shadcn components stay.
- **V2:** only the motion with a job comes across, measured against Emil Kowalski's rules and `src/lib/motion.ts`:
  - press feedback;
  - the reveal on scroll;
  - the sliding service tabs;
  - the panel fade;
  - the hand-off and menu stagger;
  - the phone header that hides on scroll down;
  - the answer rising in;
  - the field highlight after a destination card.
- **Dropped from V2, with reasons in MERGE-PLAN §2:**
  - the ticket with the dotted route;
  - the route map;
  - the departures board;
  - the app preview;
  - the eSIM scroll story and its endless scanning line;
  - the coverage pins;
  - the hotel filter demo;
  - the counters;
  - the installment chips;
  - the payments collage;
  - the chapter numbers.
- **Where the motion is implemented:** `design/kit/src/lib/motion.ts` (hooks), `index.css` (the reveal and the highlight) and the system pass (Button press). Easing tokens were already the Rahal curves; durations are written as numbers equal to the tokens.
- **Banned motion:** no `transition-all`, no autoplay, no loops, no scale from 0.
- **Reduced motion:** movement is off; the field highlight (a colour change) stays.

### AS-18 · "How it works" goes where the question comes up
The steps sat late on most pages: home's 3rd section at 1,750px, flights after eight cards, app after the store fork. On phones the main button goes straight into SuperQi (AS-15), so a customer never sees the sheet's steps. The page must say what the tap does before or right after it.

The explain-first references put steps straight after the hero: Klarna Pay in 4, Holafly, Revolut. The search-first ones have none (Booking, KAYAK, Expedia). Rahal's search hands off to another app, so it explains right after the search.

| Page | Steps now |
|---|---|
| Home | After the banners |
| Flights | 2nd section |
| Hotels | 2nd section |
| eSIM | 2nd section (the live "أربع خطوات قبل الإقلاع", which the page was missing) |
| App | 2nd section, before the "no SuperQi?" fork |
| Payments | Unchanged: it was already overview then steps |
| Services hub | None: it has no action of its own, and each service page explains its path |

Every step now has a line from the live site. The exception is home's step 1, whose line is new wording (Q60) because it says what the button does.

### AS-19 · Other changes from the UX pass
- **Services on phones (home and services hub):** rows, with a square photo beside the text. They used to be tall 16:9 cards (home's section was 1,093px, now 589px). From 768px they are the same media card. The two card styles are still two.
- **Hotels:** the three unlabelled facts became the live "كيف يعمل الحجز" (line "بحث، مقارنة، حجز، بدون تعقيد"; steps from the live paragraph). The facts' content lives in the steps.
- **eSIM:**
  - The order is now hero → four live steps → phone check → SIM vs eSIM → install → FAQ → band.
  - The "two SIMs" point is now the comparison's lead line, so the page stays at seven sections.
  - Install comes after the comparison, because it happens after buying.
- **Guide:** the button moved from the hero to the end of "قبل ما تسافر", after flight time and visa. The hero is title, line and photo.
- **Flights and hotels:**
  - The destination cards get one line, "اختار وجهة وتنعبى بالبحث." (Q60).
  - After a tap, the filled field shows the change once.
  - Flights' "شلون تشتغل الأقساط" link moves under the steps, as the next question.
- **Flights FAQ:** it opens closed, because its first answer repeats the steps.
- **Home search:**
  - Once a destination is set, the compact "لوين" field shows the origin as a second line ("من بغداد BGW").
  - The service tabs are equal width, so only their indicator moves.

### AS-20 · Home promo banners
- **Where:** home, directly under the search. They replace the home offers cards; home stays at six sections. The heading "أهم العروض" and "كل العروض" stay (live).
- **Data:**
  - `banners.json`, one entry per banner: `id`, `image` (3:1), optional `mobileImage` (2:1), `alt` (all the text in the image), `link`, `utm_campaign`, `startDate`, `endDate` (Baghdad days, inclusive) and `locale`.
  - The file is `design/kit/src/data/banners.json` while `src/` is frozen; it moves to `src/data/banners.json` unchanged.
  - Images go in `assets/banners/`.
  - How to add a banner: `assets/banners/README.md`.
  - Validator: `node scripts/banners-check.mjs` (exit 1 on a bad entry).
- **Filter:** only entries whose dates include today and whose locale matches are shown. In the static site the build keeps a 14-day window and a small script hides an expired banner on the day (MERGE-PLAN §4).
- **Tap:**
  - On a phone the whole banner is a direct link into SuperQi (one tap).
  - On desktop it opens the same hand-off dialog, whose QR now encodes that banner's own link.
  - UTMs: `utm_source=website_banner_home_<id>_<locale>` plus `utm_campaign`, inside the encoded mini-app path, as `superQiLink()` does.
- **Carousel:**
  - Built on the shadcn Carousel (Embla 8.6).
  - The system pass gives Embla the page direction, makes arrow keys follow it (ArrowLeft = next in RTL), and drops the English screen-reader text.
  - Phones show one banner, a peek of the next (basis 84%) and dot indicators. From 768px two sit side by side; arrows appear only when there is more to scroll.
- **No autoplay.** rahal-ui rule 5 bans it, WCAG 2.2.2 would need a pause button (more UI), and the peek and dots already say there is more.
- **Accessibility:**
  - The carousel is a region "عروض رحّال", and each slide reads "1 من 2".
  - Each banner link is named by its alt.
  - The focus ring sits inside the edge so the frame never clips it.
  - A polite status line announces the position after a move.
- **Look:**
  - `rounded-2xl`, flat.
  - Explicit width and height.
  - The first image loads eagerly, the rest lazily.
- **One hand-off at a time:** banners are `data-cta-quiet`. The phone bar steps aside while one is on screen, and they never count as a second main button.
- **Board data:**
  - The example banner (Aqsati, New Year) isn't in the repo: no `assets/` folder exists, and git has no copy.
  - Both entries are therefore labelled slots naming the file they wait for.
  - Their dates (2026-01-01 to 2027-12-31) and link (the generic mini-app link) are placeholders, chosen wide on purpose so nobody reads them as campaign facts (Q64).

### AS-21 · The phone header, the QR and the capture scripts
- **Phone header:** it is now sticky like V2's: it hides on scroll down past 140px and returns on scroll up. It never hides while the menu is open or focus is inside it. On desktop it stays in place, because there its button is the hand-off. The one-hand-off hook measures again whenever the header hides or returns.
- **QR:** the hand-off dialog draws the QR of the exact link it opens, with `uqr` loaded on demand, as V2 does. It is drawn in the text colour on a clear ground, so no hex sits in code. The static generic QR stays only in the app page's hero.
- **Search results:** help and guides results don't animate, because they change on every keystroke (Emil: never animate keyboard-repeated changes). The eSIM check's answer rises in once per answer.
- **Capture scripts:** `assemble-shots`, `assemble-team-pdf` and `assemble-compare` capture with reduced motion. A full-page capture never scrolls, so the reveal would leave sections below the fold blank. `assemble-cta-check` keeps motion on, so it exercises the header and the reveal.
- **Vite config:** two raw NUL characters (the virtual-module prefix) became the `\0` escape. The file is plain text again, with the same runtime value.

### AS-22 · Critique of the merged boards, and the one fix round
- **How it ran:**
  - Three isolated design reviewers (Impeccable Assessment A): home, services, offers, app · flights, hotels, eSIM, payments · help, guides, guide and the shared parts.
  - One detector and overlay agent (Assessment B).
  - The reviewers didn't see the walk-through or the merge plan.
- **Scores before the fixes:**
  - home 25/36, services 21/24, offers 26/36, app 24/32
  - flights 27/40, hotels 25/40, eSIM 28/40, payments 23/32
  - help 28/40, guides 28/36, guide 19/28, shared 27/36
- **Findings:** 116 (9 P1).
- **Detector:** 0 findings on 22 scans, and 0 in the overlay on 4 pages, both with positive controls.
- **Fixed, all within the system and without new claims:**
  - **Step numbers:** at their start edge on desktop.
  - **48px targets:** calendar days, the sheet's copy button, and the destination search filling its pill. The search text is 16px, so iOS no longer zooms.
  - **Keyboard focus:** FAQ rows show it (P1). The service tabs show focus as a light outline, only for the keyboard.
  - **Help:** the emergency and support answers carry 48px «اتصل» (tel:) and «واتساب» buttons (P1).
  - **Deep links:** `help.html#contact`, `esim.html#check` and others now land on their section. Anchors clear the phone header.
  - **Reduced motion:** stagger delays are zeroed too.
  - **Hand-off dialog:**
    - Its title says «احصل على رحّال…» when nothing is carried, and «كمّل…» only when something is.
    - A failed copy says what to do instead.
    - On phones the trust line sits in the footer, so it's never cut.
    - A copied code is remembered for later hand-offs.
    - A banner's dialog shows the banner's own words.
  - **"Search results appear in SuperQi" (P1, partly):**
    - Flights and hotels steps start with home's step 1.
    - The note under every search button now reads «الأسعار والحجز داخل تطبيق SuperQi».
    - Step 1's line covers phone and computer.
    - The deeper fix is the team's: Q69.
  - **Home:**
    - The live IATA / SuperQi line sits under the search.
    - The origin shows from the start.
    - The steps end with «شلون تشتغل الأقساط».
    - The banner dots reach 3:1, and the current one is a short pill.
  - **Destination cards:** they are buttons, without a navigation chevron.
  - **Offers:**
    - The audience leads each code, and each code has its own hint.
    - The ended-offers heading is valid (no heading inside a button).
    - «العروض الفعّالة» stays for screen readers only.
    - The week's banners show here too (Q66: home's «كل العروض» now includes them).
  - **Services:** the cards carry home's factual live lines instead of slogans.
  - **Payments (P1):**
    - «حسب شروط الحملة» links to the terms, which open by default.
    - The FAQ lets the cancellation and fee answers stay open together.
  - **eSIM:**
    - «رقمك العراقي للمكالمات / eSIM للإنترنت» answers the first worry under the hero, as plain rows. It was a third card style.
    - The "depends" answer (32 of 40 iPhones) gets the hand-off and scrolls clear of the sticky bar (P1).
    - The install method is marked pending above the steps and in the table (P1, Q72).
  - **App:**
    - A line after the stores says to come back and tap «افتح رحّال بالتطبيق» (P1, partly; Q52 is still blocking).
    - The FAQ follows a new SuperQi user's order.
    - Every «ما عندك SuperQi؟» lands on the store section.
  - **Help:**
    - «فيزا» with no result offers the live «متطلبات الدخول».
    - «دولار» no longer matches most answers.
    - Tiles are rows on phones.
    - Enter closes the keyboard.
    - Tiles and contact rows give press feedback.
  - **Guides:** the four picks first, then alphabetical in Arabic; taglines get three lines on phones.
  - **Guide:**
    - The desktop contents mark the section being read.
    - The phone contents sit under the article's title.
    - Neighbours are rows on phones.
    - The hero alt matches the photo.
  - **Header:**
    - The button has its arrow, and so does the menu's.
    - The button sits beside the navigation.
    - One language picker shows the current «العربية».
  - **Footer:** «الأسئلة الشائعة» no longer repeats its column's heading.
  - **Every FAQ** ends with a person: «إذا واجهتك أي مشكلة، فريق رحّال موجود · تواصل معنا».
  - **Desktop (`layout="split"`):**
    - FAQ, eSIM and steps sections put the heading on one side and the content on the other (Klarna's FAQ), so half the page isn't empty.
    - Flights and hotels show the real in-app search screen beside their steps.
  - **Banners:** the README gives an artwork spec (text size at phone width, safe zone, flat), and `banners-check` warns when the 2:1 phone crop is missing.
- **Held, because the fix needs the team:** the picks reaching the app (Q69), offer rules and terms (Q70), turning on installments (Q71), the eSIM method (Q72), visa / support path / multi-country eSIM / Karbala / children and rooms (Q73), the copy register (Q74), page-specific bands (Q75) and better guide photos (Q61).
- **Not done (bigger than one round; noted for the site build):**
  - a searchable model list in the eSIM check;
  - a sticky contents chip for the guide on phones;
  - keeping picks across pages (sessionStorage);
  - clearing a filled field.
- **Not re-scored after the fixes,** as last round.
