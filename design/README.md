# design/: design boards (not site code)

Nothing here ships: none of it is part of the Astro build. Mustafa reviews the boards in the browser and sends notes (there is no Figma step). Pages are rebuilt in `src/` only after the boards are approved.

## Current: the assemble boards (`docs/RAHAL-ASSEMBLE-PROMPT.md`)
Built from **shadcn/ui** (Radix, Maia, RTL), free **shadcnblocks** sections and one Mobbin reference per page. See `docs/design/SOURCES.md` and `docs/design/CUT-LIST.md`.

| Where | What |
|---|---|
| `kit/` | The board app (Vite + React 19 + Tailwind v4 + shadcn/ui). Its own `package.json`; see `kit/README.md`. The theme is `kit/src/index.css`; all copy is in `kit/src/content/` |
| `boards/assemble/` | The built boards (`cd kit && npx vite build`), served at <http://127.0.0.1:4400/design/boards/assemble/> |

**Checks** (from the repo root, with `node scripts/serve-design.mjs` running):
```
node scripts/assemble-shots.mjs [pages] [widths]     # PNGs + overflow, errors, touch targets, sections, busy test
node scripts/assemble-cta-check.mjs [pages] [sizes]  # one hand-off at a time at every scroll position
sh .claude/skills/impeccable/scripts/impeccable detect --json --viewport 390x844 http://127.0.0.1:4400/design/boards/assemble/home.html
node scripts/assemble-compare.mjs                    # board beside its reference → docs/design/compare/ (local)
node scripts/assemble-team-pdf.mjs                   # → docs/design/TEAM-REVIEW.pdf
node scripts/banners-check.mjs                       # the home banners list (assets/banners/README.md)
```
The captures run with reduced motion (the reveal would leave unscrolled sections blank); the one-hand-off check runs with motion on.

**Merge round (2026-12-06):** the boards now carry the purposeful motion from the V2 site and the UX-pass reorder (`docs/design/MERGE-PLAN.md`, `docs/design/UX-PASS.md`), and home has the promo banner carousel (`assets/banners/README.md`).
While working, `cd kit && npx vite` serves the boards on port 4410; pass `BASE=http://127.0.0.1:4410` to the scripts.

## Earlier: the design-first boards (Direction A and before)
Kept as history; the assemble rule replaced their hand-made parts (see the cut list).

| Board | What it shows |
|---|---|
| `boards/01-moodboard.html` | 01 Moodboard |
| `boards/02-foundations.html` | 02 Foundations |
| `boards/03-directions.html` | 03 Directions |
| `boards/frames/a.html`, `b.html`, `c.html` | The direction frames, each responsive, rendered at 390 and 1440 |
| `boards/frames/a-*.html` | Direction A: the ten key pages and `a-parts.html`, linked to each other |
| `boards/js/a.js`, `sticky.js`, `handoff.js` | Photo slots and the planner; one hand-off at a time; the hand-off sheet |

```
node scripts/serve-design.mjs                         # http://127.0.0.1:4400/design/boards/
node scripts/render-boards.mjs a,a-flights 390,1440   # PNGs + overflow, broken images, console errors
node scripts/cta-check.mjs a-flights 390x844          # one hand-off on screen
```
- **Font:** the boards use Graphik Arabic by name. It is installed on the design machine; the licensed files are not in the repo.
- **Images:** real Rahal assets from `src/assets/live/`; brand photos from `assets/brand/` when they exist.
- **Mobbin pictures:** `docs/design/refs/` and `docs/design/compare/` hold third-party screenshots and are gitignored.
- **Icons:** Lucide.
- **QR code:** a real code for the SuperQi link (`scripts/design-qr.mjs`).
