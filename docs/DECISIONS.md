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
