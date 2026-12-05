# design/kit: the assemble boards (not site code)

Boards for the assemble reset (`docs/RAHAL-ASSEMBLE-PROMPT.md`), built from **shadcn/ui** (Radix, Maia style, RTL),
free **shadcnblocks** sections and one Mobbin reference per page (`docs/design/SOURCES.md`).

- `src/components/ui/` — the system (installed with the shadcn CLI; one touch-size pass, `scripts/touch-sizes.mjs`)
- `src/blocks/` — the shadcnblocks originals as installed (reference only, not built)
- `src/components/site/` — the adapted blocks and the assembled parts (header, footer, planner, hand-off, sections)
- `src/content/` — all copy (no text in components; sources marked LIVE / A / BRIEF / NEW, ✎ = placeholder)
- `src/pages/<board>.tsx` — one file per board; `<board>.html` sets `data-page`
- `@engine` imports the site's own logic from `../../src` (deep links, places, search, dates)

```
npm install                 # once
npx vite                    # dev on http://127.0.0.1:4410/home.html
npx tsc -p tsconfig.app.json --noEmit
npx vite build              # → design/boards/assemble/ (served by node scripts/serve-design.mjs)
node ../../scripts/assemble-shots.mjs            # PNGs + checks (run from the repo root)
```
