/**
 * /sitemap.xml (hand-written; no sitemap package). Every indexable page in every locale it really exists in,
 * with hreflang alternates (ar, en, ckb + x-default = Arabic) and <lastmod> where a date is known (blog posts).
 *
 * - Static pages: every non-dynamic page file under src/pages/[...lang] (files starting with "_", the
 *   query-driven /search/* result pages and the account pages, which are noindex, are left out, and so are
 *   sample-only pages while their `index` flag is off: /explore, /services/esim/destinations).
 * - Posts, guides and entry requirements: only the locales with their own text (lib/seo: postLocales,
 *   bodyLocales); an Arabic-only post under /en or /ku has its canonical on the Arabic URL.
 * - Help answers (/help/<slug>): every locale the article has (src/data/help.ts).
 * - Route pages (/flights/<from>-<to>): every locale, only the routes with `index: true` (src/data/route-pages.ts).
 * - Airport pages (/flights/<city>-airport): every locale, only the airports with a live source today.
 * - eSIM country pages (/services/esim/<country>): every locale, only the codes in `index` (src/data/esim-country-pages.ts).
 * - eSIM install guides and help pages (/services/esim/install/<phone>, /services/esim/help/<topic>): every locale (src/data/esim-guides.ts).
 * - Offers: /blog/offers/<slug> is canonical to the blog post /blog/<slug> when that post exists, so only
 *   offers without a post are listed.
 */
import type { APIRoute } from 'astro'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { LOCALES, LOCALE_META, hasLocale, localePath, type Locale } from '../lib/i18n'
import { SITE_URL } from '../lib/site'
import { postsByDate, guidesSorted } from '../lib/editorial'
import { bodyLocales, postLocales } from '../lib/seo'
import { routePages } from '../lib/route-pages'
import { esimCountryPages } from '../lib/esim-country-pages'
import { helpArticles } from '../lib/help'
import visa from '../data/visa.json'
import { ESIM_GUIDES, ESIM_HELP, guidePath, helpPath } from '../data/esim-guides'
import offers from '../data/offers.json'
import posts from '../data/posts.json'
import { EXPLORE_PAGE } from '../data/explore'
import { ESIM_DESTINATIONS_PAGE } from '../data/esim-destinations'

type Entry = { path: string; locales: readonly Locale[]; lastmod?: string }

const PAGES_DIR = 'src/pages/[...lang]'
const SKIP = [/^\/search(\/|$)/, /^\/sign-in$/, /^\/checkout$/, /^\/bookings$/, /^\/account$/, /^\/travellers$/]
/** Pages that stay out of search while their data is sample only; each one's flag lives in its data file. */
const SAMPLE_ONLY: [path: string, index: boolean][] = [
  ['/explore', EXPLORE_PAGE.index],
  ['/services/esim/destinations', ESIM_DESTINATIONS_PAGE.index],
]

/** Unprefixed paths of the static (non-dynamic) pages under [...lang]. */
function staticPaths(dir = PAGES_DIR, base = ''): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_') || name.startsWith('[')) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) {
      out.push(...staticPaths(full, `${base}/${name}`))
      continue
    }
    if (!name.endsWith('.astro')) continue
    const slug = name.replace(/\.astro$/, '')
    out.push(slug === 'index' ? base || '/' : `${base}/${slug}`)
  }
  return out.filter((p) => !SKIP.some((re) => re.test(p)) && !SAMPLE_ONLY.some(([path, index]) => path === p && !index))
}

function entries(): Entry[] {
  const list: Entry[] = staticPaths()
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)))
    .map((path) => ({ path, locales: LOCALES }))
  for (const p of postsByDate()) list.push({ path: `/blog/${p.slug}`, locales: postLocales(p), lastmod: p.updated || p.created || undefined })
  const postSlugs = new Set(posts.map((p) => p.slug))
  for (const o of offers) {
    if (postSlugs.has(o.slug)) continue
    list.push({ path: `/blog/offers/${o.slug}`, locales: LOCALES.filter((l) => l === 'ar' || hasLocale(o.title, l)), lastmod: o.updated || undefined })
  }
  for (const g of guidesSorted()) list.push({ path: `/travel-guide/${g.slug}`, locales: bodyLocales(g) })
  for (const a of helpArticles('ar')) list.push({ path: `/help/${a.slug}`, locales: LOCALES.filter((l) => helpArticles(l).some((x) => x.slug === a.slug)) })
  for (const v of visa) list.push({ path: `/visa/${v.slug}`, locales: bodyLocales(v) })
  for (const city of ['baghdad', 'erbil']) list.push({ path: `/flights/${city}-airport`, locales: LOCALES })
  for (const r of routePages()) if (r.index) list.push({ path: r.path, locales: LOCALES })
  for (const c of esimCountryPages()) if (c.index) list.push({ path: c.path, locales: c.locales })
  for (const g of ESIM_GUIDES) list.push({ path: guidePath(g.id), locales: LOCALES })
  for (const h of ESIM_HELP) list.push({ path: helpPath(h.id), locales: LOCALES })
  return list
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const abs = (l: Locale, path: string) => esc(SITE_URL + localePath(l, path))

export const GET: APIRoute = () => {
  const urls: string[] = []
  for (const e of entries()) {
    const alternates = [
      ...e.locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[l].hreflang}" href="${abs(l, e.path)}"/>`),
      ...(e.locales.includes('ar') ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs('ar', e.path)}"/>`] : []),
    ].join('\n')
    for (const l of e.locales) {
      urls.push(`  <url>\n    <loc>${abs(l, e.path)}</loc>\n${e.lastmod ? `    <lastmod>${esc(e.lastmod)}</lastmod>\n` : ''}${alternates}\n  </url>`)
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
