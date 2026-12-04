/**
 * Live rahal.net importer — re-runnable, renders pages with Playwright (the live site is
 * client-rendered in many places: departures, FAQ tabs, counters, reviews, guides).
 *
 *   node scripts/import-live.ts crawl [--only=<substr>] [--concurrency=4] [--no-shots] [--shots-only]
 *       → .cache/live/pages/<lang>/<slug>.json   one capture per URL (blocks, meta, images, links)
 *       → .cache/live/api/<name>.json             every JSON response from /api/* and Supabase REST
 *       → .cache/live/index.json                  crawl index (status, redirects, titles)
 *       → docs/audit/<lang>-<slug>-<width>.jpg     screenshots of key templates at 390 and 1280
 *   node scripts/import-live.ts docs    → docs/content-inventory.md, docs/inventory/**, docs/data-sources.md, docs/assets.md
 *   node scripts/import-live.ts build   → src/content/** collections + images (see buildCollections)
 *
 * Runs with plain Node 22 (native TypeScript type stripping). Never writes outside this repo.
 */
import { chromium, type Browser, type BrowserContext, type Page, type Response } from 'playwright'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
export const CACHE = join(ROOT, '.cache', 'live')
const ORIGIN = 'https://www.rahal.net'
export const LOCALES = [
  { id: 'ar', prefix: '' },
  { id: 'en', prefix: '/en' },
  { id: 'ku', prefix: '/ku' },
] as const
export type LocaleId = (typeof LOCALES)[number]['id']

const args = process.argv.slice(2)
const flag = (name: string) => args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`))
const flagValue = (name: string, fallback: string) => flag(name)?.split('=')[1] ?? fallback

/** Pages the brief names that are missing from sitemap.xml. */
const EXTRA_PATHS = ['/visa', '/blog/offers', '/uae-staycation-deals', '/openapp/rahal', '/app']

/** Key templates screenshotted for docs/audit (ar at 390 + 1280; en/ku at 390). */
const AUDIT = {
  ar: ['/', '/about', '/services', '/services/flights', '/services/hotels', '/services/esim', '/blog/offers', '/travel-guide',
    '/travel-guide/turkey', '/visa', '/blog', '/blog/what-is-rahal-esim', '/maktab-rahal', '/careers', '/privacy', '/app',
    '/ads/rahal-welcome-promo-code'],
  en: ['/', '/travel-guide/turkey', '/services/esim'],
  ku: ['/', '/travel-guide/turkey', '/services/esim'],
} as Record<LocaleId, string[]>

export const slugOf = (path: string) =>
  path === '/' || path === '' ? 'home' : path.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9؀-ۿ-]+/gi, '__')

const stripLocale = (path: string) => {
  for (const l of LOCALES) if (l.prefix && (path === l.prefix || path.startsWith(l.prefix + '/'))) return path.slice(l.prefix.length) || '/'
  return path
}

function ensureDir(p: string) {
  mkdirSync(p, { recursive: true })
}

// ───────────────────────────────── crawl ─────────────────────────────────
async function sitemapPaths(): Promise<string[]> {
  const res = await fetch('https://rahal.net/sitemap.xml')
  const xml = await res.text()
  ensureDir(CACHE)
  writeFileSync(join(CACHE, 'sitemap.xml'), xml)
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/')
  return [...new Set(locs)]
}

/** Runs inside the page. Returns everything we need about the rendered document. */
function capturePage() {
  const INLINE = new Set(['A', 'SPAN', 'STRONG', 'B', 'EM', 'I', 'BR', 'SMALL', 'SUP', 'SUB', 'CODE', 'MARK', 'BDI', 'TIME', 'U', 'S', 'ABBR', 'LABEL', 'WBR'])
  const SKIP = 'script, style, noscript, template, .sq-root'
  const isInlineOnly = (el: Element): boolean => {
    for (const c of Array.from(el.children)) {
      if (!INLINE.has(c.tagName)) return false
      if (c.tagName !== 'BR' && !isInlineOnly(c)) return false
    }
    return true
  }
  const isHidden = (el: Element) => {
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') return true
    const r = el.getBoundingClientRect()
    return r.width === 0 && r.height === 0
  }
  const region = (el: Element) => {
    const z = el.closest('header, footer, nav, aside, [role="dialog"]')
    return z ? z.tagName.toLowerCase() === 'div' ? 'dialog' : z.tagName.toLowerCase() : 'main'
  }
  const sectionOf = (el: Element) => el.closest('[id]')?.id || undefined
  const hrefOf = (el: Element) => (el.closest('a') as HTMLAnchorElement | null)?.href || undefined
  const kind = (el: Element) => {
    const t = el.tagName
    if (/^H[1-6]$/.test(t)) return 'h' + t[1]
    return ({ P: 'p', LI: 'li', BUTTON: 'button', A: 'link', SUMMARY: 'summary', LABEL: 'label', FIGCAPTION: 'caption', BLOCKQUOTE: 'quote', TD: 'cell', TH: 'cell', DT: 'dt', DD: 'dd' } as Record<string, string>)[t] || 'text'
  }
  type Block = Record<string, unknown>
  const blocks: Block[] = []
  const push = (b: Block, el: Element) => {
    const hidden = isHidden(el) || undefined
    blocks.push({ ...b, region: region(el), section: sectionOf(el), href: b.href ?? hrefOf(el), hidden })
  }
  const walk = (el: Element) => {
    for (const child of Array.from(el.children)) {
      if (child.matches(SKIP)) continue
      const tag = child.tagName
      if (tag === 'IMG') {
        const img = child as HTMLImageElement
        push({ t: 'img', src: img.currentSrc || img.src, alt: img.alt, w: img.naturalWidth, h: img.naturalHeight }, child)
        continue
      }
      if (tag === 'IFRAME') {
        push({ t: 'embed', src: (child as HTMLIFrameElement).src, title: child.getAttribute('title') }, child)
        continue
      }
      if (tag === 'svg' || tag === 'SVG') continue
      if (tag === 'TABLE') {
        const rows = Array.from((child as HTMLTableElement).rows).map((r) => Array.from(r.cells).map((c) => (c as HTMLElement).innerText.trim()))
        push({ t: 'table', rows }, child)
        continue
      }
      if (/^H[1-6]$/.test(tag) || isInlineOnly(child)) {
        const text = ((child as HTMLElement).innerText || child.textContent || '').trim()
        if (text) push({ t: kind(child), text, id: child.id || undefined }, child)
        continue
      }
      walk(child)
    }
  }
  walk(document.body)

  const meta: Record<string, string | null> = {}
  document.querySelectorAll('meta[name], meta[property]').forEach((m) => {
    meta[(m.getAttribute('name') || m.getAttribute('property')) as string] = m.getAttribute('content')
  })
  const linkTags = Array.from(document.querySelectorAll('link[rel="canonical"], link[rel="alternate"]')).map((l) => ({
    rel: l.getAttribute('rel'),
    hreflang: l.getAttribute('hreflang'),
    href: (l as HTMLLinkElement).href,
  }))
  const jsonld = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((s) => s.textContent)
  const anchors = Array.from(document.querySelectorAll('a[href]')).map((a) => ({
    text: ((a as HTMLElement).innerText || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 160),
    href: (a as HTMLAnchorElement).href,
    region: region(a),
  }))
  const images = Array.from(document.images).map((i) => ({ src: i.currentSrc || i.src, alt: i.alt, w: i.naturalWidth, h: i.naturalHeight }))
  return {
    title: document.title,
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    meta,
    linkTags,
    jsonld,
    anchors,
    images,
    blocks,
    text: document.body.innerText,
  }
}

type Task = { path: string; locale: LocaleId; url: string }

async function crawlOne(ctx: BrowserContext, task: Task, apiSink: Map<string, unknown>) {
  const page = await ctx.newPage()
  const apis: { url: string; status: number; size: number }[] = []
  page.on('response', async (r: Response) => {
    const u = r.url()
    const type = r.request().resourceType()
    if ((type === 'fetch' || type === 'xhr') && (u.includes('/api/') || u.includes('supabase.co/rest'))) {
      try {
        const body = await r.json()
        apis.push({ url: u, status: r.status(), size: JSON.stringify(body).length })
        if (!apiSink.has(u)) apiSink.set(u, body)
      } catch {
        apis.push({ url: u, status: r.status(), size: -1 })
      }
    }
  })
  let status = 0
  let finalUrl = task.url
  let error: string | undefined
  try {
    const res = await page.goto(task.url, { waitUntil: 'domcontentloaded', timeout: 60000 })
    status = res?.status() ?? 0
    await page.waitForLoadState('load', { timeout: 30000 }).catch(() => {})
    await page.waitForTimeout(1500)
    // Scroll through the page so lazy content, counters and in-view sections render.
    await page.evaluate(async () => {
      const step = Math.max(400, Math.floor(innerHeight * 0.8))
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 180))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(1200)
    finalUrl = page.url()
    const data = await page.evaluate(capturePage)
    const out = { path: task.path, locale: task.locale, url: task.url, finalUrl, status, apis, capturedAt: new Date().toISOString(), ...data }
    const dir = join(CACHE, 'pages', task.locale)
    ensureDir(dir)
    writeFileSync(join(dir, slugOf(task.path) + '.json'), JSON.stringify(out, null, 1))
    return { ...task, status, finalUrl, title: data.title, blocks: data.blocks.length, anchors: data.anchors }
  } catch (e) {
    error = (e as Error).message.split('\n')[0]
    return { ...task, status, finalUrl, error, anchors: [] as { href: string }[] }
  } finally {
    await page.close()
  }
}

/** Never send crawler pageviews to Rahal's analytics or ad pixels (GA4, Google Ads, PostHog…). */
const TRACKERS = /google-analytics\.com|googletagmanager\.com|analytics\.google\.com|doubleclick\.net|googleadservices\.com|google\.[a-z.]+\/(ccm|pagead|rmkt|ads)|posthog\.com|facebook\.(com|net)\/tr|connect\.facebook\.net|clarity\.ms|hotjar/
async function blockTrackers(ctx: BrowserContext) {
  await ctx.route(TRACKERS, (route) => route.abort())
}

async function hideOverlays(page: Page) {
  await page.addStyleTag({ content: '.sq-root{display:none!important}' }).catch(() => {})
  await page.evaluate(() => {
    document.querySelectorAll<HTMLElement>('[role="dialog"]').forEach((d) => {
      const cs = getComputedStyle(d)
      if (cs.position === 'fixed') d.style.display = 'none'
    })
  }).catch(() => {})
}

async function auditShots(browser: Browser) {
  const outDir = join(ROOT, 'docs', 'audit')
  ensureDir(outDir)
  for (const width of [390, 1280]) {
    const ctx = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 800 },
      deviceScaleFactor: 1,
      isMobile: width === 390,
      hasTouch: width === 390,
    })
    await blockTrackers(ctx)
    for (const l of LOCALES) {
      if (width === 1280 && l.id !== 'ar') continue
      for (const path of AUDIT[l.id]) {
        const page = await ctx.newPage()
        try {
          await page.goto(ORIGIN + l.prefix + (path === '/' ? (l.prefix ? '' : '/') : path), { waitUntil: 'domcontentloaded', timeout: 60000 })
          await page.waitForLoadState('load', { timeout: 30000 }).catch(() => {})
          await page.waitForTimeout(1500)
          await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 500) {
              window.scrollTo(0, y)
              await new Promise((r) => setTimeout(r, 120))
            }
            window.scrollTo(0, 0)
          })
          await page.waitForTimeout(900)
          await hideOverlays(page)
          const file = join(outDir, `${l.id}-${slugOf(path)}-${width}.jpg`)
          await page.screenshot({ path: file, fullPage: true, type: 'jpeg', quality: 50 })
          console.log('shot', file.replace(ROOT, ''))
        } catch (e) {
          console.log('shot FAIL', l.id, path, (e as Error).message.split('\n')[0])
        } finally {
          await page.close()
        }
      }
    }
    await ctx.close()
  }
}

async function crawl() {
  const concurrency = Number(flagValue('concurrency', '4'))
  const only = flagValue('only', '')
  const browser = await chromium.launch()
  if (!flag('shots-only')) {
    const sitemap = await sitemapPaths()
    const base = [...new Set([...sitemap, ...EXTRA_PATHS])].filter((p) => !only || p.includes(only))
    const queue: Task[] = []
    const seen = new Set<string>()
    const enqueue = (path: string, locale: LocaleId) => {
      const key = locale + path
      if (seen.has(key)) return
      seen.add(key)
      const prefix = LOCALES.find((l) => l.id === locale)!.prefix
      queue.push({ path, locale, url: ORIGIN + prefix + (path === '/' ? (prefix ? '' : '/') : path) })
    }
    for (const p of base) for (const l of LOCALES) enqueue(p, l.id)

    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 })
    await blockTrackers(ctx)
    await ctx.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        const s = document.createElement('style')
        s.textContent = '.sq-root{display:none!important}'
        document.head.appendChild(s)
      })
    })
    const apiSink = new Map<string, unknown>()
    const index: unknown[] = []
    let discovered = 0
    const worker = async () => {
      while (queue.length) {
        const task = queue.shift()!
        const r = await crawlOne(ctx, task, apiSink)
        index.push({ ...r, anchors: undefined })
        console.log(`${r.status || 'ERR'} ${task.locale} ${task.path}${'error' in r && r.error ? ' ' + r.error : ''}${r.finalUrl !== task.url ? ' → ' + r.finalUrl : ''}`)
        // Discover internal pages that aren't in the sitemap (one level deep, capped).
        if (!only && discovered < 120) {
          for (const a of r.anchors ?? []) {
            try {
              const u = new URL(a.href)
              if (!/(^|\.)rahal\.net$/.test(u.hostname)) continue
              if (/^\/(api|_next|assets)\//.test(u.pathname) || /\.(png|jpe?g|webp|svg|pdf|xml|txt)$/i.test(u.pathname)) continue
              const path = stripLocale(u.pathname.replace(/\/$/, '') || '/')
              if (!seen.has(task.locale + path)) {
                discovered++
                enqueue(path, task.locale)
              }
            } catch {}
          }
        }
      }
    }
    await Promise.all(Array.from({ length: concurrency }, worker))
    ensureDir(join(CACHE, 'api'))
    for (const [u, body] of apiSink) {
      const name = u.replace(/^https?:\/\/[^/]+/, '').replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '').slice(0, 120)
      writeFileSync(join(CACHE, 'api', name + '.json'), JSON.stringify({ url: u, body }, null, 1))
    }
    writeFileSync(join(CACHE, 'index.json'), JSON.stringify(index, null, 1))
    console.log(`crawled ${index.length} pages, ${apiSink.size} API payloads, discovered ${discovered} extra paths`)
    await ctx.close()
  }
  if (!flag('no-shots') && !only) await auditShots(browser)
  await browser.close()
}

// ───────────────────────────────── main ─────────────────────────────────
const cmd = args[0]
if (cmd === 'crawl') await crawl()
else if (cmd === 'docs') await (await import('./import-live-docs.ts')).writeDocs()
else if (cmd === 'build') await (await import('./import-live-build.ts')).buildCollections()
else {
  console.log('usage: node scripts/import-live.ts <crawl|docs|build> [--only=…] [--concurrency=4] [--no-shots] [--shots-only]')
  process.exitCode = 1
}

// Shared helpers for the docs/build stages.
export function readCapture(locale: LocaleId, path: string) {
  const f = join(CACHE, 'pages', locale, slugOf(path) + '.json')
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null
}
export function listCaptures(locale: LocaleId): string[] {
  const dir = join(CACHE, 'pages', locale)
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')) : []
}
