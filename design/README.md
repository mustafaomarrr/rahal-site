# design/: design-first boards (not site code)

These are throwaway design boards for the design-first reset (`docs/RAHAL-DESIGN-FIRST-PROMPT.md`).
- Nothing here ships: they are not part of the Astro build.
- They are the design source: Mustafa reviews them in the browser and sends notes (there is no Figma step).
- Pages are rebuilt in `src/` only after the boards are approved.

| Board | What it shows |
|---|---|
| `boards/01-moodboard.html` | 01 Moodboard |
| `boards/02-foundations.html` | 02 Foundations |
| `boards/03-directions.html` | 03 Directions |
| `boards/frames/a.html`, `b.html`, `c.html` | The direction frames. Each file is responsive and is rendered at 390 and 1440. |
| `boards/frames/a-*.html` | Direction A (approved): the ten key pages and `a-parts.html` (the kept components). The boards link to each other, so they can be clicked through like a prototype. |
| `boards/js/a.js` | Photo slots (load `assets/brand/<slot>.jpg`, or show a labelled placeholder) and the clickable planner |
| `boards/js/sticky.js` | One hand-off at a time: the phone bar and the desktop header button show only while no main button (`[data-cta]`) is on screen |
| `boards/js/handoff.js` | The hand-off sheet (phones) or QR dialog (desktop), opened by every hand-off button; carries the planner picks or an offer code |

**Checks:**
```
node scripts/render-boards.mjs a,a-flights 390,1440   # PNGs + overflow, broken images, console errors
node scripts/cta-check.mjs a-flights 390x844          # never more or fewer than one hand-off on screen
```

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

