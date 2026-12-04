/**
 * Importer stage 2: turns the crawl cache into Phase 1 documents.
 *   docs/content-inventory.md   index of every page × locale + global template strings
 *   docs/inventory/<lang>/<slug>.md   exact text of each page, in reading order
 *   docs/data-sources.md        every JSON endpoint seen, which pages call it, payload shape
 *   docs/assets.md              every image seen, with host, size, alt and first page
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CACHE, LOCALES, ROOT, ensureDir, listCaptures, slugOf, type Block, type Capture, type LocaleId } from './live-shared.ts'

const KU_LETTERS = /[ڕڵۆێەڤگپچژکی]/
const AR_ONLY = /[ةىإأؤثذضظ]/
const LATIN_HEAVY = /[A-Za-z]{3,}/

const md = (s: string) => s.replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim()

/** A block "looks Arabic" in a non-Arabic locale → likely untranslated. */
function untranslated(locale: LocaleId, text: string) {
  if (!/[؀-ۿ]/.test(text)) return false
  if (locale === 'en') return true
  if (locale === 'ku') return !KU_LETTERS.test(text) && AR_ONLY.test(text)
  return false
}

function blockLine(b: Block): string {
  const hid = b.hidden ? '_(hidden)_ ' : ''
  const sec = b.section ? ` \`#${b.section}\`` : ''
  if (/^h[1-6]$/.test(b.t)) return `\n${'#'.repeat(Math.min(6, Number(b.t[1]) + 2))} ${hid}${b.text}${sec}\n`
  if (b.t === 'img') return `- ${hid}🖼 \`${b.src}\` — alt: “${b.alt || ''}” (${b.w}×${b.h})${sec}`
  if (b.t === 'embed') return `- ${hid}▶ embed \`${b.src}\` ${b.title ? '— ' + b.title : ''}${sec}`
  if (b.t === 'table') return `\n${hid}| ${(b.rows ?? []).map((r) => r.join(' | ')).join(' |\n| ')} |\n`
  const href = b.href && !b.href.endsWith('#') ? ` → <${b.href}>` : ''
  const label = b.t === 'p' || b.t === 'text' ? '' : `**${b.t}** · `
  return `- ${hid}${label}${md(b.text ?? '').replace(/\n+/g, ' ⏎ ')}${href}${sec}`
}

export async function writeDocs() {
  const docs = join(ROOT, 'docs')
  const index = JSON.parse(readFileSync(join(CACHE, 'index.json'), 'utf8')) as {
    path: string
    locale: LocaleId
    status: number
    finalUrl: string
    title?: string
    error?: string
  }[]
  const caps: Record<LocaleId, Capture[]> = { ar: listCaptures('ar'), en: listCaptures('en'), ku: listCaptures('ku') }

  // ── Global template: block texts that repeat on ≥ 60% of a locale's pages ──
  const globalText: Record<LocaleId, Set<string>> = { ar: new Set(), en: new Set(), ku: new Set() }
  for (const l of LOCALES) {
    const count = new Map<string, number>()
    for (const c of caps[l.id]) {
      const seen = new Set<string>()
      for (const b of c.blocks) {
        const key = `${b.t}|${b.text ?? b.src ?? ''}`.slice(0, 300)
        if (!seen.has(key)) {
          seen.add(key)
          count.set(key, (count.get(key) ?? 0) + 1)
        }
      }
    }
    const n = caps[l.id].length || 1
    for (const [k, v] of count) if (v / n >= 0.6) globalText[l.id].add(k)
  }
  const isGlobal = (l: LocaleId, b: Block) => globalText[l].has(`${b.t}|${b.text ?? b.src ?? ''}`.slice(0, 300))

  // ── Per-page inventory files ──
  const rows: string[] = []
  const untranslatedReport: string[] = []
  for (const l of LOCALES) {
    const dir = join(docs, 'inventory', l.id)
    ensureDir(dir)
    for (const c of caps[l.id].sort((a, b) => a.path.localeCompare(b.path))) {
      const own = c.blocks.filter((b) => !isGlobal(l.id, b) && b.region !== 'header' && b.region !== 'footer' && b.region !== 'nav')
      const bad = own.filter((b) => b.text && untranslated(l.id, b.text))
      if (bad.length) untranslatedReport.push(`| \`${l.prefix}${c.path}\` | ${bad.length} | ${md(bad[0].text!).slice(0, 70).replace(/\|/g, '/')}… |`)
      const head = [
        `# ${c.title}`,
        '',
        `- **Locale:** ${l.id} (${c.lang}/${c.dir}) · **URL:** <${c.url}> · **Final URL:** <${c.finalUrl}> · **HTTP:** ${c.status}`,
        `- **Captured:** ${c.capturedAt} (rendered with Playwright at 390px)`,
        `- **Description:** ${c.meta.description ?? '—'}`,
        `- **Canonical / alternates:** ${c.linkTags.map((t) => `${t.rel}${t.hreflang ? ':' + t.hreflang : ''} <${t.href}>`).join(' · ') || '—'}`,
        `- **JSON APIs called:** ${[...new Set(c.apis.map((a) => a.url.replace(/^https?:\/\/[^/]+/, '')))].map((u) => '`' + u + '`').join(', ') || '—'}`,
        bad.length ? `- **⚠ Likely untranslated blocks:** ${bad.length}` : '',
        '',
        '## Content (reading order; header, footer and global template blocks omitted)',
        '',
      ]
      writeFileSync(join(dir, slugOf(c.path) + '.md'), head.join('\n') + own.map(blockLine).join('\n') + '\n')
    }
  }
  // Index table: one row per path with the three locales side by side.
  const paths = [...new Set(index.map((r) => r.path))].sort()
  for (const p of paths) {
    const cell = (l: LocaleId) => {
      const r = index.find((x) => x.path === p && x.locale === l)
      if (!r) return '—'
      const redirected = r.finalUrl && !r.finalUrl.includes(p === '/' ? 'rahal.net' : p) ? ` → ${r.finalUrl.replace('https://www.rahal.net', '')}` : ''
      const file = existsSync(join(docs, 'inventory', l, slugOf(p) + '.md')) ? `[${r.status}](inventory/${l}/${slugOf(p)}.md)` : String(r.status || 'ERR')
      return `${file}${redirected}`
    }
    const title = index.find((x) => x.path === p && x.locale === 'ar')?.title ?? ''
    rows.push(`| \`${p}\` | ${title.replace(/\|/g, '/').slice(0, 60)} | ${cell('ar')} | ${cell('en')} | ${cell('ku')} |`)
  }
  const globalSection = LOCALES.map((l) => {
    const items = [...globalText[l.id]].map((k) => {
      const [t, ...rest] = k.split('|')
      return `- **${t}** · ${md(rest.join('|')).replace(/\n+/g, ' ⏎ ').slice(0, 200)}`
    })
    return `### ${l.id} (${items.length} strings on ≥ 60% of pages)\n\n${items.join('\n')}`
  }).join('\n\n')
  writeFileSync(
    join(docs, 'content-inventory.md'),
    [
      '# Content inventory — live rahal.net',
      '',
      `Generated by \`node scripts/import-live.ts docs\` from the crawl in \`.cache/live\` (captured ${caps.ar[0]?.capturedAt?.slice(0, 10) ?? '?'}, rendered with Playwright at 390px, analytics blocked).`,
      'Each page × locale has its exact text in reading order under [`docs/inventory/`](inventory/). Global template strings (header, footer, app block, support team, newsletter) are listed once below instead of on every page.',
      '',
      '## Pages',
      '',
      '| Path | Arabic title | ar | en | ku |',
      '|---|---|---|---|---|',
      ...rows,
      '',
      '## Likely untranslated strings on /en and /ku',
      '',
      'Heuristic: Arabic-script text on /en, or Arabic-only letters without Kurdish letters on /ku.',
      '',
      '| Page | Blocks | First example |',
      '|---|---|---|',
      ...(untranslatedReport.length ? untranslatedReport : ['| — | 0 | — |']),
      '',
      '## Global template strings',
      '',
      globalSection,
      '',
    ].join('\n'),
  )

  // ── Data sources ──
  const apiUse = new Map<string, Set<string>>()
  for (const l of LOCALES)
    for (const c of caps[l.id])
      for (const a of c.apis) {
        const key = a.url.replace(/^https?:\/\/[^/]+/, '').replace(/([?&](?:apikey|select)=)[^&]*/g, '$1…')
        if (!apiUse.has(key)) apiUse.set(key, new Set())
        apiUse.get(key)!.add(`${l.prefix}${c.path}`)
      }
  const shape = (o: unknown, d = 0): string => {
    if (Array.isArray(o)) return `[${o.length}] ${o.length ? shape(o[0], d + 1) : ''}`
    if (o && typeof o === 'object') {
      if (d > 2) return '{…}'
      return '{ ' + Object.entries(o).slice(0, 18).map(([k, v]) => `${k}: ${v && typeof v === 'object' ? shape(v, d + 1) : typeof v}`).join(', ') + (Object.keys(o).length > 18 ? ', …' : '') + ' }'
    }
    return typeof o
  }
  const apiFiles = existsSync(join(CACHE, 'api')) ? readdirSync(join(CACHE, 'api')).filter((f) => f.endsWith('.json')) : []
  const payloads = apiFiles.map((f) => {
    const raw = JSON.parse(readFileSync(join(CACHE, 'api', f), 'utf8'))
    const url = (raw.url ?? f) as string
    return { url: url.replace(/^https?:\/\/[^/]+/, ''), body: raw.body ?? raw }
  })
  const dsRows = [...apiUse.entries()].sort().map(([u, pages]) => {
    const pl = payloads.find((p) => p.url === u || p.url.split('?')[0] === u.split('?')[0])
    const pageList = [...pages].slice(0, 6).join(', ') + (pages.size > 6 ? ` … (+${pages.size - 6})` : '')
    return `| \`${u}\` | ${pages.size} | ${pageList} | ${pl ? '`' + shape(pl.body).slice(0, 220).replace(/\|/g, '/') + '`' : '—'} |`
  })
  const dsExisting = existsSync(join(docs, 'data-sources.md')) ? readFileSync(join(docs, 'data-sources.md'), 'utf8') : ''
  const dsNotes = dsExisting.includes('<!-- notes -->') ? dsExisting.slice(dsExisting.indexOf('<!-- notes -->')) : ''
  writeFileSync(
    join(docs, 'data-sources.md'),
    [
      '# Data sources — live rahal.net',
      '',
      'Every JSON request the live pages made while rendering (all locales), with the pages that call it and the payload shape.',
      'All `/api/*` endpoints answered without authentication (public). They send **no CORS headers**, so a browser on another origin cannot call them: V2 must call them same-origin (reverse proxy under the same domain) or at build time.',
      '',
      '| Endpoint | Pages | Called from | Payload shape (first item) |',
      '|---|---|---|---|',
      ...dsRows,
      '',
    ].join('\n'),
  )

  // ── Assets ──
  const imgs = new Map<string, { alt: string; w: number; h: number; pages: Set<string> }>()
  for (const l of LOCALES)
    for (const c of caps[l.id]) {
      const og = c.meta['og:image']
      const list = [...c.images, ...(og ? [{ src: og, alt: '(og:image)', w: 0, h: 0 }] : [])]
      for (const i of list) {
        if (!i.src || i.src.startsWith('data:')) continue
        const src = i.src.replace(/\/_next\/image\?url=([^&]+).*/, (_m, u) => decodeURIComponent(u))
        if (!imgs.has(src)) imgs.set(src, { alt: i.alt, w: i.w, h: i.h, pages: new Set() })
        imgs.get(src)!.pages.add(`${l.prefix}${c.path}`)
      }
    }
  const host = (u: string) => {
    try {
      return new URL(u, 'https://www.rahal.net').host
    } catch {
      return '?'
    }
  }
  const byHost = new Map<string, number>()
  for (const u of imgs.keys()) byHost.set(host(u), (byHost.get(host(u)) ?? 0) + 1)
  const assetRows = [...imgs.entries()]
    .sort((a, b) => b[1].pages.size - a[1].pages.size)
    .map(([u, v]) => `| <${u}> | ${v.alt.replace(/\|/g, '/').slice(0, 60)} | ${v.w}×${v.h} | ${v.pages.size} | ${[...v.pages][0]} |`)
  const existing = existsSync(join(docs, 'assets.md')) ? readFileSync(join(docs, 'assets.md'), 'utf8') : ''
  const keep = existing.includes('<!-- v2-assets -->') ? existing.slice(existing.indexOf('<!-- v2-assets -->')) : '<!-- v2-assets -->\n## Assets used in V2\n\n_(filled in by the build stage and by hand: every downloaded or third-party image with source, licence and where it is used)_\n'
  writeFileSync(
    join(docs, 'assets.md'),
    [
      '# Assets',
      '',
      '## Images on the live site',
      '',
      `${imgs.size} unique images. By host: ${[...byHost.entries()].map(([h, n]) => `${h} (${n})`).join(', ')}.`,
      '',
      '| URL | Alt | Size | Pages | First page |',
      '|---|---|---|---|---|',
      ...assetRows,
      '',
      keep,
    ].join('\n'),
  )
  console.log(`docs: ${rows.length} paths, ${caps.ar.length + caps.en.length + caps.ku.length} captures, ${apiUse.size} endpoints, ${imgs.size} images, ${untranslatedReport.length} pages with untranslated blocks`)
}
