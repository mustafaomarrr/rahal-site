/**
 * Test copy of the site for GitHub Pages (https://<owner>.github.io/rahal-site/). Never used by the real site.
 *
 *   npm run build
 *   node scripts/github-copy.mjs dist ../github-copy
 *
 * A project page lives under /rahal-site/, while the site's own links start at "/". The source stays as it is (the
 * real site is at the root); this rewrites the BUILT files instead, then checks that every local link has a file.
 * It stops with an error when it meets something it doesn't know, so a new kind of link can't break quietly.
 *
 * Also: every page is noindex, x/index.html becomes x.html (same addresses as the real site, no trailing slash), and
 * the parts that need a server (/arrival, /api) or are only for us (/dev) are left out.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const [from = 'dist', to = '../github-copy'] = process.argv.slice(2)
const BASE = process.env.BASE ?? '/rahal-site'
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const problems = []
/** Swaps a known piece of code; says so when it is no longer there. */
const swap = (text, what, a, b) => {
  if (!text.includes(a)) problems.push(`${what}: expected code not found: ${a}`)
  return text.replaceAll(a, b)
}

if (existsSync(to) && readdirSync(to).some((f) => f !== '.git' && f !== '.nojekyll') && !existsSync(join(to, '.nojekyll'))) {
  console.error(`${to} has other files in it; give an empty folder`)
  process.exit(1)
}
mkdirSync(to, { recursive: true })
for (const f of readdirSync(to)) if (f !== '.git') rmSync(join(to, f), { recursive: true })
const LEAVE_OUT = ['dev', 'arrival', 'sitemap.xml', 'llms.txt', 'robots.txt']
for (const f of readdirSync(from)) if (!LEAVE_OUT.includes(f)) cpSync(join(from, f), join(to, f), { recursive: true })

const files = () => readdirSync(to, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => join(d.parentPath, d.name)).filter((f) => !relative(to, f).startsWith('.git/'))
for (const f of files()) if (f.endsWith('/index.html') && f !== join(to, 'index.html')) renameSync(f, f.replace(/\/index\.html$/, '.html'))

const top = [...new Set([...readdirSync(from).map((f) => f.replace(/\.html$/, '')).filter((f) => f !== 'index' && f !== '404'), 'api'])]
const TOP = top.map(esc).join('|')
const END = '(?![A-Za-z0-9_-])'
// In pages, data and styles: a value that starts with "/" and one of the site's own first folders.
const PAGE = new RegExp(`(?<=["'\`(=]|&quot;|&#34;|,\\s?|\\s(?=/_astro/))/(?=(?:${TOP})${END})`, 'g')
const ROOT = /(?<=(?:="|":"|&quot;:&quot;))\/(?=["?#]|&quot;)/g
// In scripts, only files: page addresses there are pieces that get joined to an address from the page.
const FILES = 'flags|globe|_astro|fonts|lottie|data|api'
const SCRIPT = new RegExp(`(?<=["'\`(=])/(?=(?:${FILES})/)`, 'g')
const OTHER = new RegExp(`["'\`]/(?:${TOP})${END}[^"'\`]*`, 'g')
const PIECES = [/^.\/(esim\/plan|flight|hotel|visa)\/\$\{/, /^.\/search\/flights$/, /^.\/rahal-site/]

const inScript = (s, name) => {
  let out = s.replace(SCRIPT, `${BASE}/`)
  // Vite's own file loader: "/" + "_astro/…"
  if (name.includes('preload-helper')) out = swap(out, name, 'return`/`+e', `return\`${BASE}/\`+e`)
  out = out.replace(/\^\\\/(?=\(\?:\(\?:en\|ku\)\\\/\)\?checkout)/g, `^\\/${BASE.slice(1)}\\/`)
  for (const m of out.match(OTHER) ?? []) if (!PIECES.some((p) => p.test(m)) && !m.slice(1).startsWith(BASE)) problems.push(`${name}: unknown address in a script: ${m.slice(0, 60)}`)
  for (const m of out.match(/\^\\\/.{0,30}/g) ?? []) if (!m.startsWith(`^\\/${BASE.slice(1)}`)) problems.push(`${name}: unknown address test in a script: ${m}`)
  return out
}

let seen404 = 0
for (const f of files()) {
  const name = relative(to, f)
  if (/\.(js|mjs)$/.test(f)) {
    if (!name.includes('maplibre-gl.')) writeFileSync(f, inScript(readFileSync(f, 'utf8'), name))
  } else if (/\.(css|json)$/.test(f)) {
    writeFileSync(f, readFileSync(f, 'utf8').replace(PAGE, `${BASE}/`))
  } else if (f.endsWith('.html')) {
    let s = readFileSync(f, 'utf8').replace(PAGE, `${BASE}/`).replace(ROOT, `${BASE}/`)
    // Checkout joins this to a page address; on Arabic pages it is empty.
    s = s.replaceAll('&quot;base&quot;:&quot;&quot;', `&quot;base&quot;:&quot;${BASE}&quot;`)
    // Hover loading and the 404 page look at whole addresses.
    s = s.replaceAll('"/*', `"${BASE}/*`)
    if (s.includes("'rahal-404',location.pathname")) {
      seen404++
      s = swap(s, name, '/^\\/(en|ku)', `/^\\${BASE}\\/(en|ku)`)
      s = swap(s, name, "location.replace('/'+m[1]", `location.replace('${BASE}/'+m[1]`)
      // The real site drops a "/" at the end of an address; GitHub shows its 404 page, so do it from there.
      s = s.replace(/<head>/, `<head><script>(function(){var p=location.pathname;if(p.length>${BASE.length + 1}&&/\\/$/.test(p))location.replace(p.replace(/\\/+$/,'')+location.search+location.hash)})()</script>`)
    }
    s = s.replace(/<meta name="robots"[^>]*>/g, '').replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, '')
    s = s.replace(/<meta charset="utf-8"\s*\/?>/i, '$&<meta name="robots" content="noindex, nofollow">')
    if (!s.includes('content="noindex, nofollow"')) problems.push(`${name}: no place for noindex`)
    writeFileSync(f, s)
  }
}
if (!seen404) problems.push('404 page: its language step was not found')

// Every local link needs a file.
const have = new Set(files().map((f) => `/${relative(to, f)}`))
const missing = new Map()
let links = 0
for (const f of files().filter((x) => /\.(html|css)$/.test(x))) {
  const s = readFileSync(f, 'utf8')
  const urls = [...s.matchAll(/\s(?:href|src|action|poster|content|data-[a-z-]+)="(\/[^"]*)"/g)].map((m) => m[1])
  for (const m of s.matchAll(/srcset="([^"]*)"/g)) urls.push(...m[1].split(/,\s+/).map((x) => x.trim().split(' ')[0]).filter((x) => x.startsWith('/')))
  for (const m of s.matchAll(/url\(["']?(\/[^)"']*)/g)) urls.push(m[1])
  for (const m of s.matchAll(/(?:"|&quot;)(\/[A-Za-z_][^"&\s<]*)(?:"|&quot;)/g)) urls.push(m[1])
  for (const u of urls) {
    links++
    const p = decodeURI(u.replace(/&amp;/g, '&').replace(/[?#].*$/, ''))
    const path = p === BASE || p === `${BASE}/` ? '/index.html' : p.startsWith(`${BASE}/`) ? p.slice(BASE.length) : null
    if (path && (have.has(path) || have.has(`${path}.html`) || path.includes('*') || path.startsWith('/api/') || path === '/globe/earth')) continue
    if (!missing.has(u)) missing.set(u, relative(to, f))
  }
}
for (const [u, f] of missing) problems.push(`no file for ${u} (in ${f})`)

writeFileSync(join(to, '.nojekyll'), '')
// Vercel must not build this branch.
writeFileSync(join(to, 'vercel.json'), JSON.stringify({ $schema: 'https://openapi.vercel.sh/vercel.json', git: { deploymentEnabled: false } }, null, 2) + '\n')

console.log(`${have.size} files, ${links} links checked, ${problems.length} problems`)
for (const p of problems.slice(0, 60)) console.log('-', p)
process.exit(problems.length ? 1 : 0)
