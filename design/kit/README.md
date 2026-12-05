# design/kit: the assemble boards (not site code)

Boards for the assemble reset (`docs/RAHAL-ASSEMBLE-PROMPT.md`), built from **shadcn/ui** (Radix, Maia style, RTL),
free **shadcnblocks** sections and one Mobbin reference per page (`docs/design/SOURCES.md`).

- `src/components/ui/` — the system (installed with the shadcn CLI; every edit to it is in `scripts/system-pass.mjs`, safe to re-run)
- `src/blocks/` — the shadcnblocks originals as installed (reference only, not built)
- `src/components/site/` — the adapted blocks and the assembled parts (header, footer, planner, hand-off, sections)
- `src/content/` — all copy (no text in components; sources marked LIVE / A / BRIEF / NEW, ✎ = placeholder)
- `src/pages/<board>.tsx` — one file per board; `<board>.html` sets `data-page`
- `@engine` imports the site's own logic from `../../src` (deep links, places, search, dates)
- `src/data/banners.json` — the home promo banners; images in `../../assets/banners/` (`@banners`). How to add one: `assets/banners/README.md`; check with `node scripts/banners-check.mjs` from the repo root
- `src/lib/motion.ts` + `src/index.css` — the motion ported from V2 (reveal, phone header, field highlight; press feedback is in the system pass). What was kept and dropped: `docs/design/MERGE-PLAN.md`

```
npm install                 # once
npx vite                    # dev on http://127.0.0.1:4410/home.html
npx tsc -p tsconfig.app.json --noEmit
npx vite build              # → design/boards/assemble/ (served by node scripts/serve-design.mjs)
node ../../scripts/assemble-shots.mjs            # PNGs + checks (run from the repo root)
```
