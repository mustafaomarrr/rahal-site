/**
 * JS budget per built page (V2 §7: ≤120 KB gzip on content pages, ≤200 KB on the heaviest).
 *   node scripts/budget.mjs [dist]
 * Follows every module a page can load (script tags, astro-island component/renderer URLs and their
 * static imports) and sums gzip sizes. "eager" = loaded at startup (client:load + page scripts);
 * "all" adds client:visible / client:idle islands.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, resolve, relative, sep } from 'node:path'
import { gzipSync } from 'node:zlib'

const dist = resolve(process.argv[2] ?? 'dist')
const pages = []
const walk = (d) =>
  readdirSync(d).forEach((f) => {
    const p = join(d, f)
    if (statSync(p).isDirectory()) {
      if (f !== '_astro') walk(p)
    } else if (f.endsWith('.html')) pages.push(p)
  })
walk(dist)

const gz = new Map()
const size = (file) => {
  if (!gz.has(file)) gz.set(file, gzipSync(readFileSync(file)).length)
  return gz.get(file)
}
const deps = new Map()
const importRe = /(?:import|export)\s*(?:[^'"()]*?from\s*)?["'](\.{1,2}\/[^"']+\.js)["']/g
const importsOf = (file) => {
  if (deps.has(file)) return deps.get(file)
  const src = readFileSync(file, 'utf8')
  const out = new Set()
  for (const m of src.matchAll(importRe)) out.add(resolve(dirname(file), m[1]))
  deps.set(file, [...out])
  return deps.get(file)
}
const closure = (entries) => {
  const seen = new Set()
  const stack = [...entries]
  while (stack.length) {
    const f = stack.pop()
    if (seen.has(f)) continue
    seen.add(f)
    stack.push(...importsOf(f))
  }
  return seen
}
const toFile = (url) => join(dist, url.replace(/^\//, '').split('?')[0])

const rows = []
for (const page of pages) {
  const html = readFileSync(page, 'utf8')
  const eager = new Set()
  const lazy = new Set()
  for (const m of html.matchAll(/<script[^>]*\ssrc="(\/_astro\/[^"]+\.js)"/g)) eager.add(toFile(m[1]))
  for (const m of html.matchAll(/<astro-island([^>]*)>/g)) {
    const attrs = m[1]
    const comp = attrs.match(/component-url="([^"]+)"/)?.[1]
    const rend = attrs.match(/renderer-url="([^"]+)"/)?.[1]
    const when = attrs.match(/client="([^"]+)"/)?.[1]
    const target = when === 'load' ? eager : lazy
    for (const u of [comp, rend]) if (u) target.add(toFile(u))
  }
  for (const m of html.matchAll(/import\s*["'](\/_astro\/[^"']+\.js)["']/g)) eager.add(toFile(m[1]))
  const sum = (s) => [...s].reduce((n, f) => n + size(f), 0)
  const rel = relative(dist, page).split(sep).join('/')
  rows.push({ page: '/' + rel.replace(/index\.html$/, ''), eager: sum(closure(eager)), all: sum(closure([...eager, ...lazy])), html: gzipSync(readFileSync(page)).length })
}
rows.sort((x, y) => y.all - x.all)
const kb = (n) => (n / 1024).toFixed(1).padStart(7)
console.log('page'.padEnd(44), 'eagerJS   allJS  html(gz)   KB gzip')
for (const r of rows) console.log(r.page.padEnd(44), kb(r.eager), kb(r.all), kb(r.html))
// Interactive templates allowed the 200 KB budget (the Trip Planner pages: home, flights, hotels); everything else ≤120 KB.
const HEAVY = /^\/(?:en\/|ku\/)?(?:services\/(?:flights|hotels)\/)?$/
const limit = (r) => (HEAVY.test(r.page) ? 200 : 120) * 1024
const over = rows.filter((r) => r.all > limit(r))
console.log(`\nheaviest ${rows[0]?.page} ${kb(rows[0]?.all ?? 0)} KB · pages over budget: ${over.length}`)
for (const r of over) console.log('  over:', r.page, kb(r.all), '>', limit(r) / 1024)
if (over.length) process.exitCode = 1
