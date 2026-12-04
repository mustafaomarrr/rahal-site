# Progress — V2

**Resume rule:** read this file first, then continue from the first item that isn't ✅. Never redo ✅ work.
Brief: [RAHAL-V2-MASTER-PROMPT.md](RAHAL-V2-MASTER-PROMPT.md) · decisions: [DECISIONS.md](DECISIONS.md) (V2 entries are `V2-xx`) · questions: [QUESTIONS.md](QUESTIONS.md)
Branch: `v2` (V1 baseline = `8a177f6` on `main`). Never push or deploy.

## Phases
| Phase | Status | Notes |
|---|---|---|
| 0 · Setup | ✅ 2026-12-04 | git + `v2` branch, repo audit (V2-02), tools (V2-03), live API found (V2-04) |
| 1 · Discovery (rendered, ar/en/ku) | ✅ 2026-12-04 | 345 captures, 29 endpoints, 239 images, 40 audit shots. V2-06…13. Re-run: `node scripts/import-live.ts crawl` then `docs` |
| 2 · Research synthesis | ⏳ | references.md ✅, v2-concept.md ✅ (draft), pages/*.md ✅ (14 specs) — critique pending |
| 3 · Foundations | ☐ | Astro + islands, i18n, tokens, illustrations, components, importer build |
| 4 · Pages | ☐ | order: home, esim, flights, hotels, payments, services hub, offers, help, app, guides, visa, staycation, blog, about, maktab, careers, privacy, ads, 404 → then en/ku |
| 5 · QA gate | ☐ | docs/QA.md |
| 6 · Handover | ☐ | docs/final/, REPORT.md, CLAUDE.md/skill/README → V2 |

## Phase 4 page checklist
(Filled in as pages are built: ✅ = built + 390/1280 checked + committed.)

## Log
- 2026-12-04 · Phase 0 done. Crawl launched (264 sitemap URLs × locales + extras).
- 2026-12-04 · Phase 1 done (crawl + docs). Background agent compiling `src/data/esim-devices.json` (EDU, manufacturer sources).
- 2026-12-04 · Written ahead (Phase 3 material): `src/lib/handoff.ts`, `src/lib/planner.ts`, `tests/unit/*.test.ts`, `src/components/illustrations/index.tsx`.

## V1 (history)
V1 single-page site completed 2026-12-03 (phases 0–4 of the rebuilt plan). See DECISIONS.md D-01…D-20.
