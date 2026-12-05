// The one pass on the shadcn system components (DECISIONS AS-05, AS-15). Each change is made once, in the
// component itself, never at a call site:
// - touch sizes: the site's hard rule is a 48px minimum target; Maia ships 36px controls;
// - flat-colour edges and contrast (critique round): overlays lose their shadow to the flat rule, so they get a
//   visible edge; the selected toggle gets a real mark; inactive tabs reach 4.5:1;
// - motion (merge round, MERGE-PLAN §2): buttons press to 0.96 in 120ms on the Rahal ease-out (V2's press),
//   instead of a 1px nudge and `transition-all`;
// - carousel (banners): Embla gets the page direction, arrow keys follow it (in RTL the next slide is to the
//   left), and the English screen-reader text goes (callers name the buttons from content).
// Files are matched with LF endings (the repo's eol). Re-running is safe: an edit already made is skipped.
import { readFileSync, writeFileSync } from 'node:fs'
const edits = {
  'src/components/ui/button.tsx': [
    ['text-sm font-medium whitespace-nowrap', 'text-base font-medium whitespace-nowrap'],
    ['"h-9 gap-1.5 px-3 has-data', '"h-12 gap-2 px-5 has-data'],
    ['sm: "h-8 gap-1 px-3', 'sm: "h-10 gap-1.5 px-4 text-sm'],
    ['lg: "h-10 gap-1.5 px-4', 'lg: "h-14 gap-2 px-6'],
    ['icon: "size-9"', 'icon: "size-12"'],
    ['"icon-sm": "size-8"', '"icon-sm": "size-10"'],
    ['"icon-lg": "size-10"', '"icon-lg": "size-14"'],
  ],
  'src/components/ui/input.tsx': [['"h-9 w-full min-w-0 rounded-4xl border border-input bg-input/30 px-3', '"h-12 w-full min-w-0 rounded-4xl border border-input bg-input/30 px-4']],
  'src/components/ui/input-group.tsx': [['relative flex h-9 w-full', 'relative flex h-12 w-full']],
  'src/components/ui/command.tsx': [['<InputGroup className="h-9 bg-input/30">', '<InputGroup className="h-12 bg-input/30">']],
  'src/components/ui/tabs.tsx': [['group-data-horizontal/tabs:h-9', 'group-data-horizontal/tabs:h-14']],
  'src/components/ui/toggle.tsx': [
    ['"h-9 min-w-9 px-3', '"h-12 min-w-12 px-4'],
    ['sm: "h-8 min-w-8 px-3', 'sm: "h-10 min-w-10 px-3'],
    ['lg: "h-10 min-w-10 px-4', 'lg: "h-14 min-w-14 px-5'],
  ],
  'src/components/ui/navigation-menu.tsx': [['inline-flex h-9 w-max items-center', 'inline-flex h-12 w-max items-center']],
  'src/components/ui/select.tsx': [['data-[size=default]:h-9 data-[size=sm]:h-8', 'data-[size=default]:h-12 data-[size=sm]:h-10']],
  'src/components/ui/breadcrumb.tsx': [['"transition-colors hover:text-foreground"', '"inline-flex min-h-12 min-w-12 items-center justify-center transition-colors hover:text-foreground"']],
  'src/components/ui/calendar.tsx': [['[--cell-size:--spacing(8)]', '[--cell-size:--spacing(12)]']],
  'src/components/ui/popover.tsx': [['ring-1 ring-foreground/5', 'ring-1 ring-foreground/20']],
  'src/components/ui/select.tsx#2': [['ring-1 ring-foreground/5', 'ring-1 ring-foreground/20']],
  'src/components/ui/toggle.tsx#2': [['aria-pressed:bg-muted', 'aria-pressed:bg-muted data-[state=on]:border-primary data-[state=on]:bg-secondary data-[state=on]:text-secondary-foreground']],
  'src/components/ui/tabs.tsx#2': [['text-foreground/60 transition-all', 'text-muted-foreground transition-all']],
  'src/components/ui/button.tsx#2': [
    ['whitespace-nowrap transition-all outline-none', 'whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-120 ease-out outline-none'],
    ['active:not-aria-[haspopup]:translate-y-px', 'active:not-aria-[haspopup]:scale-[0.96]'],
  ],
  // Critique round 2: FAQ rows show keyboard focus (inset: the accordion clips outside it) and a press tint; the
  // command search fills its 48px pill and uses 16px text (smaller text makes iOS zoom the page on focus).
  'src/components/ui/accordion.tsx': [
    ['p-4 text-start text-sm font-medium transition-all outline-none hover:underline', 'p-4 text-start text-sm font-medium transition-[color,background-color,box-shadow] outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-muted/60'],
  ],
  'src/components/ui/command.tsx#2': [['"w-full text-sm outline-hidden disabled:cursor-not-allowed', '"h-full w-full text-base outline-hidden disabled:cursor-not-allowed']],
  'src/components/ui/carousel.tsx': [
    [
      `import { Button } from "@/components/ui/button"
`,
      `import { Button } from "@/components/ui/button"
import { useDirection } from "@/components/ui/direction"
`,
    ],
    [
      `  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
`,
      `  const dir = useDirection()
  const rtl = (opts?.direction ?? dir) === "rtl"
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      direction: rtl ? "rtl" : "ltr",
`,
    ],
    [
      `      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {`,
      `      // In RTL the next slide sits to the left, so ArrowLeft moves forward.
      if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) {`,
    ],
    [
      `    [scrollPrev, scrollNext]
  )`,
      `    [rtl, scrollPrev, scrollNext]
  )`,
    ],
    [
      `      api?.off("select", onSelect)
`,
      `      api?.off("select", onSelect)
      api?.off("reInit", onSelect)
`,
    ],
    [
      `      <span className="sr-only">Previous slide</span>
`,
      '',
    ],
    [
      `      <span className="sr-only">Next slide</span>
`,
      '',
    ],
  ],
}
const CR = String.fromCharCode(13)
let n = 0
for (const [key, pairs] of Object.entries(edits)) {
  const file = key.split('#')[0]
  let s = readFileSync(file, 'utf8').split(CR).join('')
  for (const [a, b] of pairs) {
    if (b ? s.includes(b) : !s.includes(a)) continue // already made
    if (!s.includes(a)) { console.error(`MISSING in ${file}: ${a}`); process.exitCode = 1; continue }
    s = s.replace(a, b); n++
  }
  writeFileSync(file, s)
}
console.log(`${n} edits`)
