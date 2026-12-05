/**
 * Importer stage 3: turns the crawl cache (+ live API payloads) into typed data for the V2 site.
 *   src/data/site.json        ui-content sections (services, service pages, app showcase, personas, about, partners, stats…)
 *   src/data/guides.json      34 country guides (API metadata + rendered bodies, ar/en/ku)
 *   src/data/posts.json       blog posts (API Markdown, sanitised, ar/en/ku)
 *   src/data/offers.json      offers derived from posts (status rule V2-09, codes, tags)
 *   src/data/visa.json        entry-requirement guides (rendered DOM, assistance offer removed — V2 visa rule)
 *   src/data/faq.json         FAQ items (API + guide/post FAQs) with help-center categories
 *   src/data/departures.json  build-time snapshot of the live departures/arrivals board (fallback only)
 *   src/assets/live/**        hero/cover/app/team/partner images, re-encoded to WebP (astro:assets makes AVIF/WebP srcsets)
 *   public/media/**           inline images inside Markdown bodies (WebP, lazy)
 * Every downloaded file is listed in docs/assets.md (v2 section) with its source URL.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CACHE, ROOT, ensureDir, readApi, readCapture, type Block, type Capture, type LocaleId } from './live-shared.ts'

type L3 = { ar: string; en: string | null; ku: string | null }
const LOCS: LocaleId[] = ['ar', 'en', 'ku']
const today = new Date().toISOString().slice(0, 10)
const downloads: { file: string; source: string; use: string }[] = []

// ───────────────────────────── helpers ─────────────────────────────
const clean = (s: unknown) => (typeof s === 'string' ? s.replace(/\r/g, '').trim() : '')
const l3 = (o: Record<string, unknown> | null | undefined, base: string): L3 => ({
  ar: clean(o?.[`${base}_ar`]) || '',
  en: clean(o?.[`${base}_en`]) || null,
  ku: clean(o?.[`${base}_ku`]) || null,
})
const l3obj = (o: { ar?: string | null; en?: string | null; ku?: string | null } | null | undefined): L3 => ({
  ar: clean(o?.ar),
  en: clean(o?.en) || null,
  ku: clean(o?.ku) || null,
})
/** Decorative emoji at the start of headings / list items / lines (anti-template rule, V2-17). */
const EMOJI = /^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\u200d|\ufe0f|\s)+/u
const stripLeadEmoji = (s: string) => s.replace(EMOJI, '').trim()
const stripAllEmoji = (s: string) => s.replace(/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u200d|\ufe0f/gu, '').replace(/\s{2,}/g, ' ').trim()
const realUrl = (u: string) => {
  const m = u.match(/\/_next\/image\?url=([^&]+)/)
  return m ? decodeURIComponent(m[1]) : u
}
const slugify = (s: string) => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)

let sharpMod: any = null
async function getSharp() {
  if (!sharpMod) sharpMod = (await import('sharp')).default
  return sharpMod
}

/** Downloads an image once, re-encodes to WebP and returns the repo-relative path (or null on failure). */
async function image(url: string | null | undefined, rel: string, use: string, opts: { width?: number; quality?: number; publicDir?: boolean } = {}): Promise<string | null> {
  if (!url) return null
  const src = realUrl(url.startsWith('/') ? 'https://www.rahal.net' + url : url)
  const isSvg = /\.svg(\?|$)/i.test(src)
  const base = opts.publicDir ? join(ROOT, 'public', 'media') : join(ROOT, 'src', 'assets', 'live')
  const file = join(base, rel + (isSvg ? '.svg' : '.webp'))
  const out = (opts.publicDir ? '/media/' : 'live/') + rel + (isSvg ? '.svg' : '.webp')
  if (!existsSync(file)) {
    try {
      const res = await fetch(src)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      ensureDir(join(file, '..'))
      if (isSvg) writeFileSync(file, buf)
      else {
        const sharp = await getSharp()
        await sharp(buf).rotate().resize({ width: opts.width ?? 1600, withoutEnlargement: true }).webp({ quality: opts.quality ?? 78, effort: 4 }).toFile(file)
      }
    } catch (e) {
      console.log('  image FAIL', src, (e as Error).message)
      return null
    }
  }
  downloads.push({ file: out, source: src, use })
  return out
}

/**
 * The live guide and blog images are designed banners: photo on the left, Arabic title on the right.
 * For photo-led crops (cards, strips, sheets) we derive a photo-only version from the left part.
 */
async function photoCrop(rel: string | null, fraction: number): Promise<string | null> {
  if (!rel || !rel.endsWith('.webp')) return null
  const src = join(ROOT, 'src', 'assets', rel)
  const outRel = rel.replace(/.webp$/, '-photo.webp')
  const out = join(ROOT, 'src', 'assets', outRel)
  if (!existsSync(out)) {
    try {
      const sharp = await getSharp()
      const meta = await sharp(src).metadata()
      await sharp(src).extract({ left: 0, top: 0, width: Math.round((meta.width as number) * fraction), height: meta.height as number }).webp({ quality: 80 }).toFile(out)
    } catch (e) {
      console.log('  crop FAIL', rel, (e as Error).message)
      return null
    }
  }
  return outRel
}

/** Runs async jobs with limited concurrency. */
async function pool<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length)
  let i = 0
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const k = i++
        out[k] = await fn(items[k])
      }
    }),
  )
  return out
}

// ───────────────────────────── Markdown sanitising (posts) ─────────────────────────────
const KEEP_CLASS: Record<string, string> = { 'card-green': 'md-card', 'card-dark': 'md-card md-card-dark', 'feature-card': 'md-card' }

/** Cleans live post bodies: removes styles/scripts, decodes encoded HTML blocks, keeps semantic tags only. */
export function sanitizeMarkdown(md: string, ctx: { page: string; locale: LocaleId }): string {
  let s = md.replace(/\r/g, '')
  s = s.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '')
  // Encoded HTML blocks: <div data-html-block data-html="%3Cdiv…"></div>
  for (let k = 0; k < 3; k++)
    s = s.replace(/<div[^>]*data-html="([^"]+)"[^>]*>\s*(<\/div>)?/gi, (_m, enc) => {
      try {
        return decodeURIComponent(enc)
      } catch {
        return ''
      }
    })
  s = s.replace(/<style[\s\S]*?<\/style>/gi, '')
  // Centered CTA paragraphs (inline gradient + shadow on the live site) → brand button through the handoff sheet.
  s = s.replace(/<p[^>]*align="center"[^>]*>\s*<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>\s*<\/p>/gi, (_m, href, text) => {
    const label = stripAllEmoji(text.replace(/<[^>]+>/g, '').replace(/[←→]/g, '').trim())
    return `<p><a class="md-cta" href="${href}" data-handoff-page="${ctx.page}" data-handoff-placement="post_cta">${label}</a></p>`
  })
  // Attributes: keep href/src/alt (+ whitelisted classes); drop style, align, dir, data-*, ids.
  s = s.replace(/<([a-z][a-z0-9]*)(\s[^>]*)?>/gi, (_m: string, tag: string, attrs: string = '') => {
    const t = tag.toLowerCase()
    if (!/^(p|a|br|strong|b|em|i|ul|ol|li|h2|h3|h4|blockquote|table|thead|tbody|tr|th|td|img|div|span|hr|figure|figcaption|sup|sub)$/.test(t)) return ''
    const keep: string[] = []
    const href = attrs.match(/\shref="([^"]*)"/i)
    const src = attrs.match(/\ssrc="([^"]*)"/i)
    const alt = attrs.match(/\salt="([^"]*)"/i)
    const cls = attrs.match(/\sclass="([^"]*)"/i)
    const dh = attrs.match(/\sdata-handoff-(page|placement)="([^"]*)"/gi)
    if (href && t === 'a') keep.push(`href="${href[1]}"`)
    if (src && t === 'img') keep.push(`src="${src[1]}"`, 'loading="lazy"', 'decoding="async"')
    if (alt && t === 'img') keep.push(`alt="${alt[1]}"`)
    if (cls) {
      const mapped = cls[1].split(/\s+/).map((c) => (c === 'md-cta' ? 'md-cta' : KEEP_CLASS[c])).filter(Boolean)
      if (mapped.length) keep.push(`class="${mapped.join(' ')}"`)
    }
    if (dh) keep.push(...dh.map((x) => x.trim()))
    return `<${t}${keep.length ? ' ' + keep.join(' ') : ''}>`
  })
  s = s.replace(/<\/(?!(p|a|strong|b|em|i|ul|ol|li|h2|h3|h4|blockquote|table|thead|tbody|tr|th|td|div|span|figure|figcaption|sup|sub)\b)[a-z0-9]+>/gi, '')
  // A leading "# Title" duplicates the page H1.
  s = s.replace(/^\s*#\s[^\n]+\n/, '')
  // Decorative emoji at the start of headings.
  s = s.replace(/^(#{2,4})\s+(.+)$/gm, (_m, h, t) => `${h} ${stripLeadEmoji(t)}`)
  return s.replace(/\n{3,}/g, '\n\n').trim()
}

async function localiseMarkdownImages(md: string, slug: string): Promise<string> {
  const urls = [...md.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1])
  const imgs = [...md.matchAll(/<img[^>]+src="(https?:\/\/[^"]+)"/g)].map((m) => m[1])
  let out = md
  for (const u of [...new Set([...urls, ...imgs])]) {
    const name = `posts/${slug}/${createHash('md5').update(u).digest('hex').slice(0, 10)}`
    const local = await image(u, name, `post ${slug} (inline)`, { publicDir: true, width: 1400 })
    if (local) out = out.split(u).join(local)
  }
  return out
}

// ───────────────────────────── DOM-captured long-form (guides, visa) ─────────────────────────────
type Item =
  | { t: 'p'; text: string; href?: string }
  | { t: 'list'; items: string[] }
  | { t: 'h3'; text: string }
  | { t: 'tip'; title: string; text: string }
  | { t: 'kv'; label: string; text: string }
  | { t: 'qa'; q: string; a: string }
export type Section = { id: string; kind: string; title: string; items: Item[] }

const GUIDE_KINDS: [string, RegExp][] = [
  ['people', /الناس اللي عايشين|منو الناس|who lives|کێ لەوێ دەژ/i],
  ['cost', /تكلف|daily life cost|cost|تێچوو|چەندە? تێدەچێت/i],
  ['transport', /يتنقلون|get around|چۆن دەگەڕێن|هاتوچۆ|چۆن گەشت دەکەن/i],
  ['food', /ياكلون|eat|چی دەخۆن/i],
  ['places', /أماكن|places|recommended|پێشنیارکراو/i],
  ['rules', /القواعد|unwritten|نەنووسراو/i],
  ['housing', /يسكنون|where do locals live|لە ?کوێ دەژین/i],
  ['playlist', /اسمع|hear|گوێ لە|ببیست/i],
  ['iraqi', /للمسافر العراقي|المسافر العراقي|iraqi travel|گەشتیاری عێراقی/i],
  ['opinion', /الرأي|الخلاصة|honest|bottom line|ڕاستییەکە|ڕاستگۆ|ڕستەی کۆتایی|کورتەی گشتی/i],
  ['before', /قبل ما تسافر|before you travel|پێش گەشت/i],
  ['faq', /أسئلة|faq|پرسیار/i],
]
const isGlobalStart = (b: Block) =>
  b.section === 'contact-us' ||
  /^(استخدم تطبيق رحّال|Use the Rahal app|Use Rahal|ئەپی ڕەحال|بەکارهێنانی ئەپی|لە ڕێگەی سوپەرکی)/i.test(b.text ?? '') ||
  /^(دعم الخبراء|24\/7 Expert|پشتگیری پسپۆڕان)/.test(b.text ?? '')
const isSourcesLine = (t: string) => /^(المصادر|Sources|سەرچاوە)/i.test(t)

function contentBlocks(c: Capture): Block[] {
  const main = c.blocks.filter((b) => b.region === 'main' && !b.hidden && b.t !== 'link')
  const end = main.findIndex(isGlobalStart)
  return end > 0 ? main.slice(0, end) : main
}

function toSections(blocks: Block[], kinds: [string, RegExp][] | null): { intro: Item[]; sections: Section[]; sourcesLine: string | null; hero: string | null } {
  const intro: Item[] = []
  const sections: Section[] = []
  let hero: string | null = null
  let sourcesLine: string | null = null
  let cur: Section | null = null
  let list: string[] | null = null
  let pendingTip: { title: string } | null = null
  let pendingQ: string | null = null
  const target = () => (cur ? cur.items : intro)
  const flushList = () => {
    if (list?.length) target().push({ t: 'list', items: list })
    list = null
  }
  for (const b of blocks) {
    const text = (b.text ?? '').trim()
    if (b.t === 'img') {
      if (!hero && b.src && /supabase|_next\/image/.test(b.src)) hero = realUrl(b.src)
      continue
    }
    if (b.t === 'h1') continue
    if (b.t === 'h2') {
      flushList()
      const title = stripAllEmoji(text)
      if (/start using our app|دەست بە بەکارهێنانی ئەپەکەمان|ابدأ باستخدام تطبيق/i.test(title)) break
      if (!sections.length && /like a local|وەکو? خەڵکی|مثل أهل/i.test(title)) continue
      const kind = kinds?.find(([, re]) => re.test(title))?.[0] ?? `s${sections.length + 1}`
      cur = { id: kind, kind, title, items: [] }
      sections.push(cur)
      pendingTip = null
      pendingQ = null
      continue
    }
    if (b.t === 'h3' || b.t === 'h4') {
      flushList()
      const title = stripAllEmoji(text)
      if (cur?.kind === 'faq') {
        pendingQ = title
        continue
      }
      if (/نصيحة|tip|ئامۆژگاری/i.test(title)) {
        pendingTip = { title }
        continue
      }
      target().push({ t: 'h3', text: title })
      continue
    }
    if (b.t === 'li') {
      ;(list ??= []).push(stripLeadEmoji(text))
      continue
    }
    flushList()
    if (!text) continue
    if (isSourcesLine(text)) {
      sourcesLine = text
      continue
    }
    if (pendingQ) {
      target().push({ t: 'qa', q: pendingQ, a: text })
      pendingQ = null
      continue
    }
    if (pendingTip) {
      target().push({ t: 'tip', title: pendingTip.title, text })
      pendingTip = null
      continue
    }
    const plain = stripLeadEmoji(text)
    const kv = plain.match(/^([^:：.!?\n]{2,22})[:：]\s+(.+)$/s)
    if (cur?.kind === 'iraqi' && kv) {
      target().push({ t: 'kv', label: kv[1].trim(), text: kv[2].trim() })
      continue
    }
    target().push({ t: 'p', text: plain, ...(b.href && !b.href.includes('#main') ? { href: b.href.replace('https://www.rahal.net', '') } : {}) })
  }
  flushList()
  return { intro, sections, sourcesLine, hero }
}

/** "…آخر تحديث: كانون الأول 2026" → the date text after the label. */
const updatedFrom = (line: string | null) => line?.match(/(?:آخر تحديث|Last updated|دوایین نوێکردنەوە)[:：]?\s*([^.،\n]+)/i)?.[1]?.trim() ?? null

// ───────────────────────────── builders ─────────────────────────────
async function buildSite() {
  const ui = (s: string) => readApi<{ content: Record<string, unknown> }>(`api_ui_content_section_${s}`)?.content ?? readApi<{ content: Record<string, unknown> }>(`ui-content_section_${s}`)?.content ?? null
  const services = ui('services') as { items: Record<string, unknown>[] } | null
  const app = ui('app_showcase') as Record<string, unknown> & { features: Record<string, unknown>[]; screenshots: Record<string, unknown>[] }
  const squad = ui('travel_squad') as Record<string, unknown> & { members: Record<string, unknown>[] }
  const about = ui('about') as Record<string, unknown> & { values: Record<string, unknown>[]; pillars: Record<string, unknown>[]; principles: Record<string, unknown>[]; personas: Record<string, unknown>[] }
  const partners = ui('partners') as { logos: { id: string; alt: string; url: string }[]; hotel_logos: { id: string; alt: string; url: string }[] }
  const stats = ui('stats')
  const insta = readApi<{ content: Record<string, unknown>; followers: number; posts: { id: string; href: string; image: string; caption: string }[] }>('api_instagram_feed')
  const serviceMd = (id: string) => {
    const c = ui(`service_${id}`) as Record<string, unknown> | null
    return c ? { title: l3(c, 'title'), desc: l3(c, 'desc'), body: { ar: clean(c.ar), en: clean(c.en) || null, ku: clean(c.ku) || null } } : null
  }

  const screenshots = await pool(app?.screenshots ?? [], 4, async (s, ) => ({
    title: l3(s, 'title'),
    image: await image(String(s.image), `app/screen-${slugify(String(s.title_en || 'screen'))}`, 'App Preview (real app screenshot)', { width: 900, quality: 85 }),
  }))
  const members = await pool(squad?.members ?? [], 2, async (m) => ({
    id: String(m.id),
    name: l3(m, 'name'),
    role: l3(m, 'role'),
    quote: l3(m, 'quote'),
    button: l3(m, 'btn'),
    image: await image(String(m.image), `team/${m.id}`, 'Support persona photo', { width: 480, quality: 85 }),
  }))
  const logo = (g: string) => async (x: { id: string; alt: string; url: string }) => ({ id: x.id, alt: x.alt, image: await image(x.url, `partners/${g}/${x.id}`, `Partner logo (${g})`, { width: 320, quality: 90 }) })

  const site = {
    capturedAt: today,
    services: (services?.items ?? []).filter((s) => s.id !== 'visa').map((s) => ({ id: String(s.id), title: l3(s, 'title'), desc: l3(s, 'desc') })),
    servicePages: { esim: serviceMd('esim'), flights: serviceMd('flights'), hotels: serviceMd('hotels') },
    app: {
      badge: l3(app, 'badge'),
      title: l3(app, 'title'),
      desc: l3(app, 'desc'),
      features: (app?.features ?? []).map((f) => ({ title: l3(f, 'title'), desc: l3(f, 'desc') })),
      screenshots,
      mockup: await image(String(app?.mockup_image ?? ''), 'app/mockup', 'App mockup', { width: 900, quality: 85 }),
      appStoreUrl: String(app?.app_store_url ?? ''),
      googlePlayUrl: String(app?.google_play_url ?? ''),
    },
    squad: { title: l3(squad, 'title'), desc: l3(squad, 'desc'), badge: l3(squad, 'badge'), online: l3(squad, 'online'), members },
    about: about
      ? {
          raw: Object.fromEntries(Object.entries(about).filter(([, v]) => typeof v === 'string')),
          values: about.values,
          pillars: about.pillars,
          principles: about.principles,
          hero: await image(String(about.hero_image ?? ''), 'about/hero', 'About hero', { width: 1600 }),
        }
      : null,
    partners: {
      airlines: await pool(partners?.logos ?? [], 6, logo('airlines')),
      hotels: await pool(partners?.hotel_logos ?? [], 6, logo('hotels')),
    },
    /** Raw live stats, NOT shown (V2-08 / Q9). Kept only as evidence. */
    statsRaw: stats,
    instagram: insta
      ? {
          handle: String(insta.content.handle ?? 'rahal.online'),
          followers: insta.followers ?? null,
          title: l3(insta.content, 'title'),
          titleAccent: l3(insta.content, 'title_accent'),
          posts: await pool((insta.posts ?? []).slice(0, 6), 3, async (p) => ({
            href: p.href,
            caption: clean(p.caption).slice(0, 220),
            image: await image(p.image, `instagram/${slugify(p.id)}`, 'Instagram post (@rahal.online)', { width: 640 }),
          })),
        }
      : null,
    partnerCta: ui('partner_cta'),
    appDownloadCta: ui('app_download_cta'),
    maktab: ui('maktab_rahal'),
    recruitment: ui('recruitment'),
    iata: await image('/assets/logos/iata.svg', 'brand/iata', 'IATA accredited-agent badge'),
    mountainHero: await image('/assets/images/mountain-hero.jpg', 'misc/mountain-hero', 'Rahal hero photo (live /openapp page)'),
  }
  return site
}

async function buildGuides() {
  const api = readApi<Record<string, unknown>[]>('api_travel_guides') ?? []
  return pool(api.filter((g) => g.active !== false), 4, async (g) => {
    const slug = String(g.slug)
    const body: Record<LocaleId, unknown> = { ar: null, en: null, ku: null }
    let heroUrl: string | null = null
    const arCap = readCapture('ar', `/travel-guide/${slug}`)
    const arParsed = arCap ? toSections(contentBlocks(arCap), GUIDE_KINDS) : null
    for (const l of LOCS) {
      const c = l === 'ar' ? arCap : readCapture(l, `/travel-guide/${slug}`)
      if (!c || c.status !== 200) continue
      const parsed = l === 'ar' ? arParsed! : toSections(contentBlocks(c), GUIDE_KINDS)
      // Align section ids with Arabic by position when a locale's headings didn't match a kind.
      if (arParsed && parsed.sections.length === arParsed.sections.length)
        parsed.sections.forEach((s, i) => {
          if (/^s\d+$/.test(s.kind)) {
            s.kind = arParsed.sections[i].kind
            s.id = s.kind
          }
        })
      heroUrl ??= parsed.hero
      const h1 = c.blocks.find((b) => b.t === 'h1')?.text ?? null
      const sameAsAr = l !== 'ar' && JSON.stringify(parsed.sections.map((s) => s.title)) === JSON.stringify(arParsed?.sections.map((s) => s.title))
      body[l] = sameAsAr ? null : { title: h1, metaTitle: c.title, description: c.meta.description ?? null, intro: parsed.intro, sections: parsed.sections, sources: parsed.sourcesLine, updated: updatedFrom(parsed.sourcesLine) }
    }
    const hero = await image(heroUrl, `guides/${slug}`, `Travel guide hero: ${slug}`)
    const photo = await photoCrop(hero, 0.5)
    return {
      slug,
      sort: Number(g.sort_order ?? 0),
      lat: Number(g.lat),
      lon: Number(g.lon),
      country: { ar: clean(g.country_ar), en: clean(g.country_en) || null, ku: clean(g.country_ku) || null },
      tagline: l3obj(g.tagline as L3),
      excerpt: l3obj(g.excerpt as L3),
      visa: {
        kind: String(g.visa_kind ?? ''),
        label: l3(g, 'visa_label'),
        duration: l3(g, 'visa_duration'),
        url: clean(g.visa_url) || null,
      },
      hero,
      photo,
      body,
    }
  })
}

async function buildPosts() {
  const raw = readApi<Record<string, any>[]>('blogs_all') ?? readApi<Record<string, any>[]>('api_blogs') ?? []
  return pool(raw, 4, async (p) => {
    const slug = String(p.slug)
    const body: Record<LocaleId, string | null> = { ar: null, en: null, ku: null }
    for (const l of LOCS) {
      const md = clean(p.content?.[l])
      if (!md) continue
      body[l] = await localiseMarkdownImages(sanitizeMarkdown(md, { page: `blog_${slug}`, locale: l }), slug)
    }
    const catEn = String(p.category?.en ?? '').toLowerCase()
    return {
      slug,
      category: catEn === 'offers' ? 'offers' : catEn === 'travel tips' ? 'travel-tips' : catEn === 'news' ? 'news' : null,
      offerStatus: (p.offer_status as string | null) ?? null,
      title: l3obj(p.title),
      excerpt: l3obj(p.excerpt),
      author: { ar: clean(p.author?.ar) || null, en: clean(p.author?.en) || null },
      created: String(p.created_at).slice(0, 10),
      updated: String(p.updated_at ?? p.created_at).slice(0, 10),
      cover: await image(p.cover_image, `posts/${slug}`, `Blog cover: ${slug}`),
      photo: null as string | null,
      coverAlt: { ar: clean(p.cover_image_alt_ar) || null, en: clean(p.cover_image_alt_en) || null, ku: clean(p.cover_image_alt_ku) || null },
      faqs: Array.isArray(p.faqs) ? p.faqs.map((f: Record<string, unknown>) => ({ q: l3(f, 'q'), a: l3(f, 'a') })) : [],
      keywords: Array.isArray(p.seo_keywords_ar) ? p.seo_keywords_ar : [],
      body,
    }
  })
}

/** Offer details parsed from the Arabic post body (code, headline value, bullet conditions). */
function buildOffers(posts: Awaited<ReturnType<typeof buildPosts>>) {
  const ENDED_BY_OWN_DATES: Record<string, string> = {
    'rahal-november-draw-win-million-dinar': 'The draw ran during November with the final draw on 30 Nov 2026 (post text); live status still says active.',
  }
  return posts
    .filter((p) => p.category === 'offers')
    .map((p) => {
      const ar = p.body.ar ?? ''
      const codes = [...new Set([...ar.matchAll(/\b([A-Z]{3,}[0-9]{2,})\b/g)].map((m) => m[1]))]
      const bullets = [...ar.matchAll(/^\s*[-*]\s+(.+)$/gm)].map((m) => m[1].replace(/\*\*/g, '').trim()).slice(0, 4)
      const tags = [
        /طيران|تذاكر|flight/i.test(ar) && 'flights',
        /فندق|فنادق|hotel/i.test(ar) && 'hotels',
        /eSIM|شريحة/i.test(ar) && 'esim',
        /كي كارد|Qi Card|ماستركارد|Mastercard|كاش باك/i.test(ar) && 'qi',
      ].filter(Boolean) as string[]
      const liveStatus = p.offerStatus === 'active' ? 'active' : 'ended'
      const status = ENDED_BY_OWN_DATES[p.slug] ? 'ended' : liveStatus
      return {
        slug: p.slug,
        status,
        liveStatus: p.offerStatus,
        statusNote: ENDED_BY_OWN_DATES[p.slug] ?? null,
        codes,
        title: p.title,
        excerpt: p.excerpt,
        bullets,
        tags,
        cover: p.cover,
        updated: p.updated,
      }
    })
    .sort((a, b) => (a.status === b.status ? b.updated.localeCompare(a.updated) : a.status === 'active' ? -1 : 1))
}

async function buildVisa() {
  const index = readCapture('ar', '/visa')
  const slugs = [...new Set((index?.anchors ?? []).map((a) => a.href.match(/\/visa\/([a-z0-9-]+)/)?.[1]).filter(Boolean) as string[])]
  return pool(slugs, 3, async (slug) => {
    const body: Record<LocaleId, unknown> = { ar: null, en: null, ku: null }
    let heroUrl: string | null = null
    let titles: L3 = { ar: '', en: null, ku: null }
    let excerpts: L3 = { ar: '', en: null, ku: null }
    for (const l of LOCS) {
      const c = readCapture(l, `/visa/${slug}`)
      if (!c || c.status !== 200) continue
      // Remove the visa-assistance offer (Rahal doesn't sell visas): from "تريد نساعدك بالمعاملة" to the WhatsApp line.
      const blocks = contentBlocks(c).filter((b) => !/(نساعدك بالمعاملة|يكمل طلبك|احجي ويانا على واتساب|help with (your|the) application|WhatsApp us|یارمەتیت بدەین)/i.test(b.text ?? ''))
      const parsed = toSections(blocks, [['faq', /أسئلة|questions|FAQ|پرسیار/i]])
      heroUrl ??= parsed.hero
      const title = (c.title || '').replace(/\s*\|\s*رحّال.*$|\s*\|\s*Rahal.*$/i, '').trim()
      titles = { ...titles, [l]: title }
      excerpts = { ...excerpts, [l]: c.meta.description ?? null }
      const updated = blocks.map((b) => b.text ?? '').find((t) => /آخر تحديث|Last updated|دوایین نوێکردنەوە/.test(t)) ?? null
      // The live related-articles list is replaced by V2's own links.
      const sections = parsed.sections.filter((x) => !/مقالات أخرى|other articles|related|بابەتی تر|وتاری تر/i.test(x.title))
      body[l] = { title, intro: parsed.intro, sections, updated: updated ? stripLeadEmoji(updated) : null }
    }
    return { slug, title: titles, excerpt: excerpts, hero: await image(heroUrl, `visa/${slug}`, `Entry-requirement guide hero: ${slug}`), body }
  })
}

function buildFaq(posts: Awaited<ReturnType<typeof buildPosts>>) {
  const api = readApi<Record<string, unknown>[]>('api_faqs') ?? readApi<Record<string, unknown>[]>('faqs') ?? []
  // Live categories → help-center categories (brief §5.9).
  const CAT: Record<string, string> = { booking: 'booking', payments: 'payments', support: 'account', general: 'account' }
  const items = api.map((f) => ({ id: String(f.id), category: CAT[String(f.category)] ?? 'account', liveCategory: String(f.category), q: l3(f, 'question'), a: l3(f, 'answer'), source: 'api:/api/faqs' }))
  for (const p of posts)
    p.faqs.forEach((f, i) =>
      items.push({ id: `${p.slug}-${i}`, category: p.slug.includes('esim') ? 'esim' : p.slug.includes('installment') ? 'payments' : 'travel', liveCategory: 'post', q: f.q, a: f.a, source: `post:/blog/${p.slug}` }),
    )
  return items
}

function buildDepartures() {
  const dep = readApi<{ rows: unknown[]; fetchedAt: number }>('api_flights_direction_Departure') ?? readApi<{ rows: unknown[]; fetchedAt: number }>('flights_direction_Departure')
  const arr = readApi<{ rows: unknown[]; fetchedAt: number }>('flights_direction_Arrival')
  return { capturedAt: new Date().toISOString(), departures: dep?.rows ?? [], arrivals: arr?.rows ?? [] }
}

export async function buildCollections() {
  const dataDir = join(ROOT, 'src', 'data')
  ensureDir(dataDir)
  const write = (name: string, data: unknown) => {
    writeFileSync(join(dataDir, name), JSON.stringify(data, null, 1) + '\n')
    console.log('wrote src/data/' + name)
  }
  console.log('site…')
  write('site.json', await buildSite())
  console.log('guides…')
  write('guides.json', await buildGuides())
  console.log('posts…')
  const posts = await buildPosts()
  for (const p of posts) p.photo = await photoCrop(p.cover, 0.52)
  write('posts.json', posts)
  write('offers.json', buildOffers(posts))
  console.log('visa…')
  write('visa.json', await buildVisa())
  write('faq.json', buildFaq(posts))
  write('departures.json', buildDepartures())

  // docs/assets.md — v2 section (downloaded files)
  const assetsMd = join(ROOT, 'docs', 'assets.md')
  const existing = existsSync(assetsMd) ? readFileSync(assetsMd, 'utf8') : ''
  const head = existing.includes('<!-- v2-assets -->') ? existing.slice(0, existing.indexOf('<!-- v2-assets -->')) : existing
  const rows = downloads.map((d) => `| \`${d.file}\` | <${d.source}> | ${d.use} |`).join('\n')
  writeFileSync(
    assetsMd,
    `${head}<!-- v2-assets -->\n## Assets used in V2\n\n### Downloaded from the live site by \`node scripts/import-live.ts build\` (${today})\nAll are Rahal's own images (live rahal.net / its Supabase storage). They are re-encoded to WebP; astro:assets generates AVIF/WebP \`srcset\` from \`src/assets/live\`.\n\n| File | Source | Used for |\n|---|---|---|\n${rows}\n\n<!-- third-party -->\n${existing.includes('<!-- third-party -->') ? existing.slice(existing.indexOf('<!-- third-party -->') + '<!-- third-party -->'.length).trim() : '### Third-party images\n_(none yet)_'}\n`,
  )
  console.log(`images: ${downloads.length} referenced (cache: ${CACHE})`)
}
