// One-time "touch size" pass on the shadcn system components (AS decision log).
// The site's hard rule is a 48px minimum touch target; Maia ships 36px controls.
// Each change is made once, in the component's own size map, never at a call site.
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
  'src/components/ui/breadcrumb.tsx': [['"transition-colors hover:text-foreground"', '"inline-flex min-h-12 items-center transition-colors hover:text-foreground"']],
  'src/components/ui/calendar.tsx': [['[--cell-size:--spacing(8)]', '[--cell-size:--spacing(11)]']],
}
let n = 0
for (const [file, pairs] of Object.entries(edits)) {
  let s = readFileSync(file, 'utf8')
  for (const [a, b] of pairs) {
    if (!s.includes(a)) { console.error(`MISSING in ${file}: ${a}`); process.exitCode = 1; continue }
    s = s.replace(a, b); n++
  }
  writeFileSync(file, s)
}
console.log(`${n} edits`)
