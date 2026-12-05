# Progress — V2

## ▶ Merge round (current) · Mustafa's review notes, 2026-12-06
| # | Step | Status | Output |
|---|---|---|---|
| 1 | One result: the boards' structure + V2's purposeful motion; merge plan | ✅ | [design/MERGE-PLAN.md](design/MERGE-PLAN.md), AS-17 |
| 2 | Senior UX pass on every board (Playwright MCP, 390 + 1440, tapped through), then fixes | ✅ | [design/UX-PASS.md](design/UX-PASS.md), AS-18, AS-19 |
| 3 | Home promo-banner carousel, data-driven | ✅ banners under the search; `banners.json` (kit until approval), `assets/banners/README.md`, `scripts/banners-check.mjs` | AS-20, Q64–Q68 |
| 4 | Update the boards; re-run detector, critique, overflow, 48px, one hand-off | ✅ 2026-12-06 · isolated critique (19/28–28/40; 116 findings, 9 P1), one fix round; checks 22/22, 55/55, detector 0/22 | [design/REVIEW.md](design/REVIEW.md) (merge round), AS-22, Q69–Q75 |
| — | **STOP: Mustafa reviews; still no `src/` changes** | ⏸ waiting | Then: his notes → rebuild the site from the boards (MERGE-PLAN §6) |

## Assemble reset · brief: [RAHAL-ASSEMBLE-PROMPT.md](RAHAL-ASSEMBLE-PROMPT.md)
**No site code until Mustafa approves.** The boards are built in `design/kit/` (not in `src/`) into `design/boards/assemble/`. Decisions are `AS-xx` in DECISIONS.md; questions are Q60–Q63.

| § | Step | Status | Output |
|---|---|---|---|
| 0 | Freeze the A boards | ✅ 2026-12-05 | `99aff60` |
| 1 | Pick the component system; brand through tokens | ✅ shadcn/ui (Radix, Maia, RTL); theme in `design/kit/src/index.css`; one system pass | AS-02…AS-05, `0f8d09a` |
| 2 | Sections from free blocks | ✅ 16 shadcnblocks free blocks (Tailark needs an account) | [design/SOURCES.md](design/SOURCES.md) §2, AS-06 |
| 3 | One Mobbin reference per page | ✅ 11 references, local copies in `docs/design/refs/assemble/` | SOURCES §3, AS-07 |
| 4 | Simplicity limits and the cut list | ✅ home 6 sections, others ≤ 7; two card styles; the departures board, route map and app preview cut | [design/CUT-LIST.md](design/CUT-LIST.md), AS-13, AS-14 |
| 5 | Real assets | ✅ guide photos (5 weak ones wait), two real app crops, brand photo slots (Q61) | AS-08 |
| 6 | Rebuild the boards; compare pairs; detector + critique + fix; busy test | ✅ 2026-12-06 · 4 builders, isolated critique (22/32–30/40), one fix round; checks 33/33, 55/55, detector 0 | `design/boards/assemble/`, `docs/design/compare/`, REVIEW, AS-11, AS-12, AS-15, AS-16 |
| 7 | Team PDF | ✅ 2026-12-06 | [design/TEAM-REVIEW.pdf](design/TEAM-REVIEW.pdf) |
| — | **STOP: Mustafa reviews the assembled boards** | ⏸ waiting | Then: his notes → the build in `src/` (components move from `design/kit/src/components/` as Astro islands) |

**Resume rule:** read this file first, then continue from the first item that isn't ✅. Never redo ✅ work.
**Board checks:** `node scripts/assemble-shots.mjs` · `node scripts/assemble-cta-check.mjs` · `sh .claude/skills/impeccable/scripts/impeccable detect --json --viewport 390x844 <url>` · `node scripts/assemble-compare.mjs` · `node scripts/assemble-team-pdf.mjs`

## Design-first reset (superseded by the assemble reset where they conflict)

**No page building in code until Mustafa approves the designs on the boards (reviewed in the browser; no Figma).** Phase 4 below is paused. Decisions are `DF-xx` in DECISIONS.md; questions are Q33–Q48 and Q50–Q59 (Q32 and Q49 removed with the Figma step).

| § | Step | Status | Output |
|---|---|---|---|
| 0 | Freeze V2 | ✅ 2026-12-05 | `a0cf42a` |
| 2 | Install Impeccable and emil-design-eng; detect + critique 4 pages | ✅ | `.claude/skills/`, [design/AI-TELLS.md](design/AI-TELLS.md), [design/CRITIQUE-CURRENT.md](design/CRITIQUE-CURRENT.md), `PRODUCT.md` |
| 3 | Principles (2 pages, sourced) | ✅ | [design/PRINCIPLES.md](design/PRINCIPLES.md) |
| 4 | Mobbin research (114 refs) + Holafly study | ✅ | [design/REFERENCES.md](design/REFERENCES.md); collection «Rahal.net references» |
| 5 | Real assets only | ✅ | Real photos, app screens and logos; labelled placeholders (DF-09, DF-12) |
| 6 | Design boards: moodboard, foundations, 3 directions + critique (2 rounds) | ✅ HTML boards in `design/boards/`, reviewed in the browser. Recommendation: B + C's app screens (DF-17) | `design/boards/`, PNGs in `docs/design/`, [design/REVIEW.md](design/REVIEW.md) |
| — | Mustafa picked **A** + bring back the V2 work | ✅ 2026-12-05 | A v3.1 boards (`frames/a.html`, `frames/a-parts.html`), [design/KEEP-OR-CUT.md](design/KEEP-OR-CUT.md), DF-18…24, Q42–Q46 |
| — | Mustafa approves A; one hand-off at a time | ✅ 2026-12-05 | DF-25 |
| — | Remaining pages in A: Services hub, eSIM, Flights, Hotels, Payments, Offers, Help, App, Travel guide index, guide template (boards at 390 + 1440) + critique of each | ✅ 2026-12-05 · isolated critiques (21–26), one fix round each, all checks green | `design/boards/frames/a-*.html`, Round 3 in [design/REVIEW.md](design/REVIEW.md), DF-28…35, Q50–Q59 |
| — | Boards work as a prototype: live hand-off sheet, one hand-off at a time (exact rule), boards linked to each other | ✅ 2026-12-05 | `design/boards/js/handoff.js`, `js/sticky.js`, `scripts/cta-check.mjs` (DF-30, DF-33) |
| — | **STOP: Mustafa reviews the boards in the browser and sends notes** | ⏸ waiting (2026-12-05) | Then: photos in `assets/brand/` → second critique of A → §7 rebuild of the visual layer |

**Resume rule:** read this file first, then continue from the first item that isn't ✅. Never redo ✅ work.
Brief: [RAHAL-V2-MASTER-PROMPT.md](RAHAL-V2-MASTER-PROMPT.md) · decisions: [DECISIONS.md](DECISIONS.md) (V2 entries are `V2-xx`) · questions: [QUESTIONS.md](QUESTIONS.md)
Branch: `v2` (V1 baseline = `8a177f6` on `main`). Never push or deploy.

## Phases
| Phase | Status | Notes |
|---|---|---|
| 0 · Setup | ✅ 2026-12-04 | git + `v2` branch, repo audit (V2-02), tools (V2-03), live API found (V2-04) |
| 1 · Discovery (rendered, ar/en/ku) | ✅ 2026-12-04 | 345 captures, 29 endpoints, 239 images, 40 audit shots. V2-06…13. Re-run: `node scripts/import-live.ts crawl` then `docs` |
| 2 · Research synthesis | ✅ 2026-12-04 | references.md, v2-concept.md, pages/*.md (14 specs), critique V2-14 |
| 3 · Foundations | ✅ 2026-12-05 | Astro 7.4.1 + React islands, i18n (ar/en/ku routing), tokens, illustrations, importer build (data + 183 images), map, vanilla handoff sheet, header/footer/dialog menu. Component library: planner + sheets, ticket, segmented, app preview, flap board, eSIM checker, route map, offer ticket, guide card, persona cards, app band, photo, section |
| 4 · Pages | ⏳ | order: home, esim, flights, hotels, payments, services hub, offers, help, app, guides, visa, staycation, blog, about, maktab, careers, privacy, ads, 404 → then en/ku |
| 5 · QA gate | ☐ | docs/QA.md |
| 6 · Handover | ☐ | docs/final/, REPORT.md, CLAUDE.md/skill/README → V2 |

## Phase 4 page checklist
(Filled in as pages are built: ✅ = built + 390/1280 checked + committed.)

| # | Page | Status | Notes |
|---|---|---|---|
| 1 | Home `/` | ✅ 2026-12-05 | V2-21…23. 142 KB JS gz (budget 200) |
| 2 | `/services/esim` | ✅ 2026-12-05 | V2-24. 80 KB JS gz (10 KB at startup). Probe: `node scripts/esim-check.mjs [/en]` |
| 3 | `/services/flights` | ✅ 2026-12-05 | V2-25. 138 KB JS gz (heavy template). Probe: `node scripts/prefill-check.mjs` |
| 4 | `/services/hotels` | ✅ 2026-12-05 | V2-26. 135 KB JS gz (planner template). Probe: `node scripts/hotels-check.mjs` |
| 5 | `/services/payments` | ✅ 2026-12-05 | V2-27. 8 KB JS. Schedule widget back-ported to home. Probe: `node scripts/installments-check.mjs` |
| 6 | `/services` hub | ☐ | |
| 7 | Offers `/blog/offers` | ☐ | |
| 8 | Help `/help` | ☐ | |
| 9 | App `/app` (+ `/openapp/rahal`) | ☐ | |
| 10 | Travel guide index + 34 guides | ☐ | |
| 11 | Visa `/visa` + 9 guides | ☐ | |
| 12 | `/uae-staycation-deals` | ☐ | |
| 13 | Blog index + posts | ☐ | |
| 14 | About | ☐ | |
| 15 | Maktab Rahal | ☐ | |
| 16 | Careers | ☐ | |
| 17 | Privacy | ☐ | |
| 18 | Ads template | ☐ | |
| 19 | 404 | ☐ | |
| — | en / ku passes, redirects, sitemap | ☐ | |

## Log
- 2026-12-05 · Home ✅ committed. Checks: `npx astro check`, `npx eslint .`, `npx vitest run`, `npx astro build` then `node scripts/budget.mjs`. Look: `node scripts/look.mjs <path|home> [--w=1280] [--scroll=#id] [--click=sel]`, `node scripts/strips.mjs <path|home> <width> <n>`.
- 2026-12-04 · Phase 3 part 1 committed. Dev server: `npx astro dev --port 4321`; quick look: `MSYS_NO_PATHCONV=1 node scripts/look.mjs <path> [--w=1280] [--click=sel] [--full]`.
- 2026-12-04 · Phase 0 done. Crawl launched (264 sitemap URLs × locales + extras).
- 2026-12-04 · Phase 1 done (crawl + docs). Background agent compiling `src/data/esim-devices.json` (EDU, manufacturer sources).
- 2026-12-04 · Written ahead (Phase 3 material): `src/lib/handoff.ts`, `src/lib/planner.ts`, `tests/unit/*.test.ts`, `src/components/illustrations/index.tsx`.

## V1 (history)
V1 single-page site completed 2026-12-03 (phases 0–4 of the rebuilt plan). See DECISIONS.md D-01…D-20.
