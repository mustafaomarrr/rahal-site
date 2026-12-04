# Progress

Where the work stands, so a new session can resume without redoing anything.
Details and reasons: [DECISIONS.md](DECISIONS.md) · open items: [QUESTIONS.md](QUESTIONS.md) · string sources: [CONTENT-SOURCES.md](CONTENT-SOURCES.md).

> **Read first:** `docs/RAHAL-MASTER-PROMPT.md` has never been in this project (checked on both runs, 2026-12-03). The phases below are the plan rebuilt from CLAUDE.md and the rahal-ui skill (D-01). When the master prompt arrives, compare its phases with this table and continue from its first unmet item.

## Status: rebuilt plan complete; waiting on team answers

| Phase | Status | Where |
|---|---|---|
| 0 · Discovery: toolchain, baseline, crawl of live rahal.net, logs | ✅ done | D-01 to D-04 |
| 1 · Foundations: token and accessibility fixes, SuperQi link, content from the live site | ✅ done | D-05 to D-13 |
| 2 · Sections: Header, Hero, Intro, Services and service sheet, Steps, Why, FAQ, App, Footer, sticky CTA, handoff sheet | ✅ done | D-14 to D-16 |
| 3 · QA: 390 / 390 reduced motion / 768 / 1280, dialogs, touch targets, bundle | ✅ done | D-17, D-18 |
| 4 · Handoff: batched questions, content sources, docs | ✅ done | D-19 |

**Last verified 2026-12-03:**
- `typecheck` ✓ and `build` ✓.
- JS **191.84 KB gzip** (budget 200).
- `npm run shot` passes at all four sizes.
- The only ✎ strings left are the 2 in the handoff sheet.

## Next actions, each unblocked by one answer

| When this arrives | Do this |
|---|---|
| Master prompt (Q-00) | Compare its phases with the table above, log the differences as new D-entries, and continue from the first unmet item |
| Font files (Q-01) | Put the 3 woff2 files in `public/fonts`, run `npm run shot`, and adjust the `--text-*` line heights in `src/styles/index.css` only if the shots show a need |
| Sheet copy (Q-02) | Replace `handoff.next` and `handoff.confirm` in `site.ts`. The ✎ count goes to 0 |
| CTA label (Q-03) | Change `hero.primaryCta`, `app.cta` and `handoff.sticky` in `site.ts` |
| Link / utm (Q-04) | Edit `superQiMiniApp` / `superQiHref` in `src/lib/config.ts`. If the site runs inside SuperQi, decide whether the CTA skips the sheet |
| Confirmed numbers (Q-05) | Fill `site.stats`. The Stats section and CountUp appear automatically |
| Testimonials / partners (Q-06, Q-07) | Build each as a new section that stays hidden while its list in `site.ts` is empty (same pattern as Stats) |
| Copy fixes (Q-08, Q-12, Q-14) | Edit `site.ts` only and update `CONTENT-SOURCES.md` |
| Page scope (Q-09) | Plan routing for the pages that carry over, then build one page at a time |
| Figma frames (Q-15, Q-17) | Authorise the Figma connector in claude.ai connector settings, then match one section at a time to its frame (CLAUDE.md "How to work") |

## Deliberately not started
- **Lenis:** needs testing on real phones and in the SuperQi webview.
- **Lottie:** no files yet (Q-18).
- **Lazy-loading:** about 8 KB of budget is left. Lazy-load the FAQ and sheet only when new sections push past it (D-19).

## Session log
- **2026-12-03, run 1:** phases 0–4 (all of the above).
- **2026-12-03, run 2:** asked to resume from this file and the master prompt. Neither existed. Brought the Arabic README up to date (content status, SuperQi link, digits, `shot` options, bundle size) and created this file (D-20). No other work was unblocked.
