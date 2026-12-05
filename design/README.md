# design/: design-first boards (not site code)

These are throwaway design boards for the design-first reset (`docs/RAHAL-DESIGN-FIRST-PROMPT.md`).
- Nothing here ships: they are not part of the Astro build.
- They stand in for the Figma file "Rahal.net Redesign: Design Directions" until the Figma connector is authorized.
- The approved direction gets designed in Figma, and only then rebuilt in `src/`.

| Board | Figma page it stands in for |
|---|---|
| `boards/01-moodboard.html` | 01 Moodboard |
| `boards/02-foundations.html` | 02 Foundations |
| `boards/03-directions.html` | 03 Directions |
| `boards/frames/a.html`, `b.html`, `c.html` | The direction frames. Each file is responsive and is rendered at 390 and 1440. |

## View
```
node scripts/serve-design.mjs          # http://127.0.0.1:4400/design/boards/
node scripts/render-boards.mjs a,b,c 390,1440               # → docs/design/directions/*.png
node scripts/render-boards.mjs 01-moodboard.html,02-foundations.html,03-directions.html 1440 docs/design/boards
```
- **Font:** the boards use Graphik Arabic by name. It is installed on the design machine, and the licensed font files are not in the repo.
- **Images:** loaded from `src/assets/live/` (real Rahal assets).
- **Moodboard pictures:** they load from `docs/design/refs/`, which holds Mobbin downloads and is gitignored.
- **Icons:** Lucide 1.88, ISC licence (`boards/icons/`).
- **QR code:** a real code for the SuperQi link (`scripts/design-qr.mjs`).

## Into Figma
1. **With the Figma connector authorized** (claude.ai → Settings → Connectors → Figma): the next run captures these served pages into a new Figma file, "Rahal.net Redesign: Design Directions". Each page becomes a Figma page, and each frame becomes an editable frame at 390 and 1440.
2. **Without it:** import a page with the html.to.design Figma plugin from `http://127.0.0.1:4400/design/boards/frames/a.html` (set the import width to 390, then 1440), or place the PNGs from `docs/design/directions/`.
