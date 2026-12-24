/**
 * Editorial helpers (blog, offers, travel guide, entry requirements), design pass Dec 17 2026.
 *
 * Post bodies in src/data/posts.json are Markdown strings with a few raw HTML blocks from the live CMS
 * (md-card boxes, a CTA link, contact lists, a countdown widget, images). There is no Markdown library in
 * the repo, so this file holds a small renderer for exactly that subset. It ESCAPES all text and never
 * passes raw HTML through: known tags are turned into Markdown first, everything else is dropped.
 * Pictures inside a body are drawn only when the page passes `image` (blog posts do); otherwise they are dropped.
 *
 * Links: old rahal.net paths become local links only when the page exists on this site, otherwise plain
 * text; SuperQi app links (Rahal inside SuperQi) point to /app; tel: and other https sites stay as they are.
 */
import posts from '../data/posts.json'
import guides from '../data/guides.json'
import visa from '../data/visa.json'
import { localePath, type Locale } from './i18n'

export type Post = (typeof posts)[number]
export type Guide = (typeof guides)[number]
export type Visa = (typeof visa)[number]

// ── Paths that exist on this site ──────────────────────────────────────────
const postSlugs = new Set(posts.map((p) => p.slug).filter((s) => s !== 'offers'))
const guideSlugs = new Set(guides.map((g) => g.slug))
const visaSlugs = new Set(visa.map((v) => v.slug))
const staticPaths = new Set(['/', '/offers', '/blog', '/blog/offers', '/blog/travel-tips', '/blog/news', '/travel-guide', '/visa', '/services', '/services/flights', '/services/hotels', '/services/esim', '/services/payments', '/help', '/about', '/app'])
const appHosts = ['link.qi.iq', 'deeplink.qi.iq', 'app.adjust.com', 'apps.apple.com', 'play.google.com']

function localPage(path: string): string | null {
  const clean = (path.replace(/[?#].*$/, '').replace(/\/+$/, '') || '/').replace(/^\/(en|ku)(?=\/|$)/, '') || '/'
  if (staticPaths.has(clean)) return clean
  const m = clean.match(/^\/(blog|travel-guide|visa)\/([^/]+)$/)
  if (!m) return null
  const [, base, slug] = m
  if (base === 'blog' && postSlugs.has(slug)) return clean
  if (base === 'travel-guide' && guideSlugs.has(slug)) return clean
  if (base === 'visa' && visaSlugs.has(slug)) return clean
  return null
}

type Link = { href: string; external: boolean } | null

/** Decides where a link from a content body may go (null = render as text). */
export function resolveHref(raw: string, locale: Locale): Link {
  const href = raw.trim()
  if (/^tel:\+?[\d\s-]+$/.test(href)) return { href: href.replace(/\s/g, ''), external: false }
  if (href.startsWith('/') && !href.startsWith('//')) {
    const p = localPage(href)
    return p ? { href: localePath(locale, p), external: false } : null
  }
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  const host = url.hostname.replace(/^www\./, '')
  if (host === 'rahal.net') {
    const p = localPage(url.pathname)
    return p ? { href: localePath(locale, p), external: false } : null
  }
  if (appHosts.includes(host)) return { href: localePath(locale, '/app'), external: false }
  if (url.protocol !== 'https:') return null
  return { href: url.href, external: true }
}

// ── Text helpers ───────────────────────────────────────────────────────────
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' }
const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, k: string) => ENTITIES[k])
export const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Markdown/HTML → plain text, for leads, card lines and meta descriptions. */
export function plain(s: string | null | undefined): string {
  if (!s) return ''
  return decode(
    s
      .replace(/<[^>]*>/g, '')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\*\*|__/g, '')
      .replace(/(^|\s)\*(\S[^*]*\S|\S)\*(?=\s|$|[.,،:؛!?؟])/g, '$1$2'),
  )
    .replace(/\s+/g, ' ')
    .trim()
}

// ── Inline Markdown ───────────────────────────────────────────────────────
const INLINE = /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+?)\*\*|`([^`\n]+)`|(^|[\s(«"])\*([^*\s][^*\n]*?)\*(?=[\s).,،:؛!?؟»"]|$)/

function inline(src: string, locale: Locale): string {
  let out = ''
  let rest = src
  for (let guard = 0; guard < 2000; guard++) {
    const m = INLINE.exec(rest)
    if (!m) break
    out += escapeHtml(rest.slice(0, m.index))
    if (m[1] !== undefined) {
      const text = inline(m[1], locale)
      const link = resolveHref(m[2], locale)
      if (!link) out += text
      else if (link.external) out += `<a href="${escapeHtml(link.href)}" rel="noopener noreferrer" target="_blank">${text}</a>`
      else out += `<a href="${escapeHtml(link.href)}">${text}</a>`
    } else if (m[3] !== undefined) {
      out += `<strong>${inline(m[3], locale)}</strong>`
    } else if (m[4] !== undefined) {
      out += `<bdi>${escapeHtml(m[4])}</bdi>`
    } else {
      out += `${escapeHtml(m[5])}<em>${inline(m[6], locale)}</em>`
    }
    rest = rest.slice(m.index + m[0].length)
  }
  return out + escapeHtml(rest)
}

// ── Raw HTML from the CMS → Markdown lines ─────────────────────────────────
const CTA = '\u0001cta\u0001'
const IMG = '\u0001img\u0001'

function htmlToMd(src: string, images = false): string {
  let s = src.replace(/\r\n?/g, '\n')
  // Countdown widget (the live page's JS fills it; here it would only show "--").
  s = s.replace(/<div>\s*(?:<div>\s*<span>[^<]*<\/span>\s*<span>[^<]*<\/span>\s*<\/div>\s*)+<\/div>\s*<div>[^<]*<\/div>/g, '\n')
  // Pictures: each becomes a line of its own (src, tab, alt), or is dropped.
  if (images) {
    s = s.replace(/<img\b([^>]*)>/gi, (_, attrs: string) => `\n\n${IMG}${/src="([^"]*)"/i.exec(attrs)?.[1] ?? ''}\t${/alt="([^"]*)"/i.exec(attrs)?.[1] ?? ''}\n\n`)
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]*)\)/g, (_, alt: string, src: string) => `\n\n${IMG}${src}\t${alt}\n\n`)
  }
  s = s.replace(/<img\b[^>]*>/gi, '').replace(/^[ \t]*!\[[^\]]*\]\([^)]*\)[ \t]*$/gm, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  // Links (Markdown form keeps them escaped and resolved later).
  s = s.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, attrs: string, text: string) => {
    const href = /href="([^"]*)"/i.exec(attrs)?.[1] ?? ''
    const label = text.replace(/<[^>]*>/g, '').trim()
    if (!label) return ''
    const md = href ? `[${label}](${href})` : label
    return /class="[^"]*md-cta/.test(attrs) ? `\n\n${CTA}${md}\n\n` : md
  })
  s = s.replace(/<\/?(b|strong)>/gi, '**').replace(/<\/?(i|em)>/gi, '*')
  s = s.replace(/<li>/gi, '\n- ').replace(/<\/li>/gi, '\n').replace(/<\/?(ul|ol)>/gi, '\n')
  s = s.replace(/<\/?p>/gi, '\n\n').replace(/<br\s*\/?>/gi, '\n').replace(/<\/?span>/gi, ' ')
  // Divs: md-card boxes become containers; any other div is only a wrapper.
  const stack: string[] = []
  s = s.replace(/<div\b([^>]*)>|<\/div>/gi, (tag: string, attrs: string | undefined) => {
    if (tag.startsWith('</')) {
      const open = stack.pop()
      return open ? '\n\n:::end\n\n' : '\n'
    }
    const cls = /class="([^"]*)"/i.exec(attrs ?? '')?.[1] ?? ''
    if (/\bmd-card\b/.test(cls)) {
      stack.push('card')
      return `\n\n:::${/md-card-dark/.test(cls) ? 'note' : 'card'}\n\n`
    }
    stack.push('')
    return '\n'
  })
  // Any tag left over is dropped (its text stays).
  s = s.replace(/<[^>]*>/g, '')
  return decode(s)
}

// ── Block Markdown ────────────────────────────────────────────────────────
export type Heading = { id: string; text: string }

const CARD_CLASS = {
  card: 'md-box rounded-block bg-grey-50 p-5 lg:p-6 [&>*+*]:mt-3 [&>:first-child]:mt-0 [&>p:first-child]:font-bold',
  note: 'md-box md-note rounded-block border-s-4 border-forest bg-grey-50 p-5 lg:p-6 [&>*+*]:mt-3 [&>:first-child]:mt-0',
}

export interface RenderOptions {
  dropLead?: string[]
  idPrefix?: string
  /** HTML for a picture in the body ('' leaves it out). Pictures that follow each other share one `.md-photos` block. */
  image?: (src: string, alt: string) => string
  /** HTML placed under a heading of level 3 or 4, from its text ('' for none). */
  underHeading?: (text: string) => string
  /** HTML for a whole bullet list, from its items (raw text and rendered HTML); null draws the normal list. */
  list?: (items: { text: string; html: string }[]) => string | null
}

/**
 * Renders a post body. `dropLead` removes a first paragraph that only repeats the title.
 * Returns escaped HTML for `set:html` and the h2 headings for an "in this article" list.
 */
export function renderMarkdown(md: string, locale: Locale, opts: RenderOptions = {}): { html: string; headings: Heading[] } {
  const lines = htmlToMd(md, Boolean(opts.image)).split('\n')
  const out: string[] = []
  const headings: Heading[] = []
  const prefix = opts.idPrefix ?? 's'
  let para: string[] = []
  let list: { type: 'ul' | 'ol'; items: string[] } | null = null
  let quote: string[] = []
  let first = true
  let depth = 0

  const flushPara = () => {
    if (!para.length) return
    const text = para.join(' ').trim()
    para = []
    if (!text) return
    if (first && opts.dropLead?.some((t) => plain(t) === plain(text))) {
      first = false
      return
    }
    first = false
    if (text.startsWith(CTA)) {
      const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(text.slice(CTA.length).trim())
      const link = m ? resolveHref(m[2], locale) : null
      if (m && link) {
        out.push(`<p><a class="md-cta" href="${escapeHtml(link.href)}"${link.external ? ' rel="noopener noreferrer" target="_blank"' : ''}>${escapeHtml(m[1])}</a></p>`)
        return
      }
      out.push(`<p>${inline(text.slice(CTA.length).replace(/^\[([^\]]+)\]\([^)]*\)$/, '$1'), locale)}</p>`)
      return
    }
    out.push(`<p>${inline(text, locale)}</p>`)
  }
  const flushList = () => {
    if (!list) return
    const items = list.items.map((text) => ({ text, html: inline(text, locale) }))
    const own = list.type === 'ul' ? opts.list?.(items) : null
    out.push(own ?? `<${list.type}>${items.map((it) => `<li>${it.html}</li>`).join('')}</${list.type}>`)
    list = null
    first = false
  }
  const flushQuote = () => {
    if (!quote.length) return
    out.push(`<blockquote><p>${inline(quote.join(' '), locale)}</p></blockquote>`)
    quote = []
    first = false
  }
  let photos: string[] = []
  const flushPhotos = () => {
    if (photos.length) out.push(`<div class="md-photos" data-n="${photos.length}">${photos.join('')}</div>`)
    photos = []
  }
  const flushAll = () => {
    flushPhotos()
    flushPara()
    flushList()
    flushQuote()
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) {
      flushPara()
      flushQuote()
      // A blank line ends a list unless the next text line continues it.
      if (list) {
        let j = i + 1
        while (j < lines.length && !lines[j].trim()) j++
        const next = lines[j]?.trim() ?? ''
        const same = list.type === 'ul' ? /^[-*+]\s+/.test(next) : /^\d+[.)]\s+/.test(next)
        if (!same) flushList()
      }
      continue
    }
    if (line.startsWith(IMG)) {
      flushPara()
      flushList()
      flushQuote()
      const [src, alt = ''] = line.slice(IMG.length).split('\t')
      const html = opts.image?.(src, alt) ?? ''
      if (html) photos.push(html)
      first = false
      continue
    }
    flushPhotos()
    const container = /^:::(card|note|end)$/.exec(line)
    if (container) {
      flushAll()
      if (container[1] === 'end') {
        if (depth > 0) {
          out.push('</div>')
          depth--
        }
      } else {
        out.push(`<div class="${CARD_CLASS[container[1] as 'card' | 'note']}">`)
        depth++
        first = false
      }
      continue
    }
    const h = /^(#{1,6})\s+(.*)$/.exec(line)
    if (h) {
      flushAll()
      const text = h[2].replace(/\s+#+\s*$/, '')
      if (first && opts.dropLead?.some((t) => plain(t) === plain(text))) {
        first = false
        continue
      }
      first = false
      const level = h[1].length <= 2 ? 2 : h[1].length === 3 ? 3 : 4
      if (level === 2) {
        const id = `${prefix}-${headings.length + 1}`
        headings.push({ id, text: plain(text) })
        out.push(`<h2 id="${id}" class="scroll-mt-24">${inline(text, locale)}</h2>`)
      } else out.push(`<h${level}>${inline(text, locale)}</h${level}>${opts.underHeading?.(plain(text)) ?? ''}`)
      continue
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
      flushAll()
      out.push('<hr class="border-grey-200" />')
      continue
    }
    if (line.startsWith('|')) {
      flushAll()
      const rows: string[][] = []
      let j = i
      while (j < lines.length && lines[j].trim().startsWith('|')) {
        const cells = lines[j].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells)
        j++
      }
      i = j - 1
      if (rows.length) {
        const [head, ...body] = rows
        out.push(
          `<div class="overflow-x-auto rounded-card border border-grey-200"><table class="w-full text-small"><thead class="bg-grey-50"><tr>${head.map((c) => `<th class="p-3 text-start font-bold">${inline(c, locale)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr class="border-t border-grey-200">${r.map((c) => `<td class="p-3 align-top">${inline(c, locale)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
        )
      }
      first = false
      continue
    }
    const ul = /^[-*+]\s+(.*)$/.exec(line)
    const ol = /^\d+[.)]\s+(.*)$/.exec(line)
    if (ul || ol) {
      flushPara()
      flushQuote()
      const type = ul ? 'ul' : 'ol'
      if (list && list.type !== type) flushList()
      if (!list) list = { type, items: [] }
      list.items.push((ul ?? ol)![1])
      continue
    }
    if (line.startsWith('>')) {
      flushPara()
      flushList()
      quote.push(line.replace(/^>\s?/, ''))
      continue
    }
    if (list && para.length === 0 && /^\s{2,}/.test(lines[i])) {
      // Continuation line of a list item.
      list.items[list.items.length - 1] += ` ${line}`
      continue
    }
    flushList()
    flushQuote()
    para.push(line)
  }
  flushAll()
  while (depth-- > 0) out.push('</div>')
  return { html: out.join('\n'), headings }
}

// ── Lists for the index pages ─────────────────────────────────────────────
export type PostCategory = 'offers' | 'travel-tips' | 'news' | 'other'
export const postCategory = (p: Post): PostCategory => (p.category === 'offers' || p.category === 'travel-tips' || p.category === 'news' ? p.category : 'other')
export const postsByDate = () => [...posts].filter((p) => p.slug !== 'offers').sort((a, b) => (b.created ?? '').localeCompare(a.created ?? ''))
export const guidesSorted = () => [...guides].sort((a, b) => a.sort - b.sort)

export type VisaKind = 'free' | 'voa' | 'evisa' | 'custom'
export const visaKind = (g: Guide): VisaKind => (g.visa.kind === 'free' || g.visa.kind === 'voa' || g.visa.kind === 'evisa' ? g.visa.kind : 'custom')

/** Travel guide ↔ visa page for the same country (where both exist). */
export const guideVisa: Record<string, string> = {
  usa: 'usa-visa-from-iraq',
  'united-kingdom': 'uk-visa-from-iraq',
  jordan: 'jordan-visa-from-iraq',
  lebanon: 'lebanon-visa-from-iraq',
  'united-arab-emirates': 'uae-visa-from-iraq',
  qatar: 'qatar-visa-from-iraq',
  turkiye: '2026-vfs',
  indonesia: 'bali-visa-iraq',
}
export const visaGuide: Record<string, string> = Object.fromEntries(Object.entries(guideVisa).map(([g, v]) => [v, g]))

/**
 * Lines the import picked up around the visa text, never shown: page labels, the "we'll handle it" offer
 * (Rahal gives visa information; it does not process visas) and credits of photos this site doesn't use.
 */
const VISA_NOISE = /^(أسئلة وأجوبة|من التأشيرات|Q&A|FROM VISAS|پرسیار و وەڵام|لە ڤیزاکانەوە|Message us on WhatsApp|لە واتساپ پەیوەندیمان پێوە بکە|Want us to handle it\?.*|دەتەوێت ئێمە بیکەین؟.*|Cover photo:.*|صورة الغلاف:.*|وێنەی بەرگ:.*)$/
export const visaText = <T extends { t: string; text?: string | null }>(items: T[], updated?: string | null): T[] =>
  items.filter((i) => !(i.t === 'p' && i.text && (VISA_NOISE.test(i.text.trim()) || (updated && i.text.trim() === updated.trim()))))


// ── Structured bodies (guides.json) ──────────────────────────────
export type BodyItem = { t: string; text?: string | null; label?: string | null; q?: string | null; a?: string | null; items?: (string | null)[] | null; title?: string | null; href?: string | null; rows?: string[][]; links?: { label: string; text: string; href: string }[] }
export type BodySection = { id: string; kind: string; title: string | null; items: BodyItem[] }
/** The old site's scraped "More articles" block (cards with links to old blog URLs). */
export const isRelatedList = (s: BodySection) => s.items.some((it) => Boolean(it.href))
/** "In this article" entries, with the same ids the sections get. */
export const sectionHeadings = (sections: BodySection[], prefix = 'g') =>
  sections.flatMap((s, i) => (s.title && s.title.trim() && s.items.length && !isRelatedList(s) ? [{ id: `${prefix}-${i + 1}`, text: s.title.replace(/\*\*/g, '').trim() }] : []))
