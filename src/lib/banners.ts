/**
 * Promo banners: turns the weekly entries in src/data/banners.json into ready-to-render slides.
 * Deal text is never typed here: it comes from offers.json / posts.json / site.json (LIVE content).
 *
 * Kinds
 * - art:    the team's own 1600×840 banner image (same export as the app banner). If the art has
 *           Arabic text baked in, list "ar" in artLocales: English and Kurdish then get the coded
 *           ticket version of the same offer automatically.
 * - ticket: a coded boarding-pass banner for an offer (translates itself, can show a countdown).
 * - esim:   the Rahal eSIM banner (copy from the live eSIM meta).
 * - guide:  a "where to go" banner from a blog post, with the destinations as a route.
 */
import data from '../data/banners.json'
import offers from '../data/offers.json'
import posts from '../data/posts.json'
import site from '../data/site.json'
import { PLACES } from '../data/places'
import { tr, type Locale } from './i18n'
import { superQiLink } from './handoff'

type Loc = { ar?: string | null; en?: string | null; ku?: string | null }

export type BannerEntry = {
  id: string
  kind: 'art' | 'ticket' | 'esim' | 'guide'
  active: boolean
  /** ISO date-time. Hidden before this moment. */
  startsAt?: string
  /** ISO date-time. Shows a live countdown and hides itself after this moment. */
  endsAt?: string
  offer?: string
  art?: string
  artLocales?: Locale[]
  value?: Loc
  unit?: Loc
  post?: string
  places?: string[]
  /** Marks a demo entry (lab page only): shows the ✎ sample label. */
  sample?: boolean
  /**
   * Design-only placeholder (no real deal yet): a boarding pass drawn from this text alone.
   * Every text starts with ✎ so nobody mistakes it for a live offer. Fill real deals later.
   */
  draft?: { tag?: Loc; title: Loc; code?: string; value: Loc; unit: Loc; icon?: TicketIcon; tone?: TicketTone; from?: string; to?: string }
}

export type TicketIcon = 'plane' | 'hotel' | 'sim' | 'payments'
export type TicketTone = 'forest' | 'mint'

type Base = { id: string; endsAt?: string; startsAt?: string; sample?: boolean; href: string; detail: string }

export type Slide =
  | (Base & { kind: 'art'; art: string; alt: string; code?: string; title: string })
  | (Base & { kind: 'ticket'; title: string; code?: string; codes: string[]; value: string; unit: string; forNew: boolean; tag?: string; icon?: TicketIcon; tone?: TicketTone; from?: string; to?: string; draft?: boolean })
  | (Base & { kind: 'esim'; title: string; eyebrow: string; facts: string[]; count?: string })
  | (Base & { kind: 'guide'; title: string; sub: string; photos: { src: string; name: string }[]; postHref: string })

const offerBy = (slug?: string) => offers.find((o) => o.slug === slug)
const postBy = (slug?: string) => (posts as unknown as { slug: string; title: Loc; excerpt: Loc; photo?: string; cover?: string }[]).find((p) => p.slug === slug)

/** First sentence of a live title ("…؟" or "…!" or ":"), so the banner headline stays short and verbatim. */
export function firstClause(text: string): string {
  const m = text.match(/^[^؟?!:]+[؟?!:]?/)
  return (m ? m[0] : text).replace(/:$/, '').trim()
}

/** True while the entry should be on the page at build time (the client script re-checks endsAt live). */
export function isLive(e: Pick<BannerEntry, 'active' | 'startsAt' | 'endsAt'>, now = Date.now()): boolean {
  if (!e.active) return false
  if (e.startsAt && Date.parse(e.startsAt) > now) return false
  if (e.endsAt && Date.parse(e.endsAt) <= now) return false
  return true
}

export function resolveSlides(entries: BannerEntry[], locale: Locale, page: string, esimFacts: string[]): Slide[] {
  const out: Slide[] = []
  for (const e of entries) {
    if (!isLive(e)) continue
    const base = { id: e.id, endsAt: e.endsAt, startsAt: e.startsAt, sample: e.sample }
    const offer = offerBy(e.offer)
    if ((e.kind === 'art' || e.kind === 'ticket') && offer && offer.status !== 'active' && !e.sample) continue

    const link = (detail: string) => ({ detail, href: superQiLink({ page, placement: 'promo_banner', detail, locale }) })

    if (e.draft) {
      const d = e.draft
      out.push({
        ...base,
        kind: 'ticket',
        draft: true,
        title: tr(d.title, locale),
        tag: d.tag ? tr(d.tag, locale) : undefined,
        code: d.code,
        codes: d.code ? [d.code] : [],
        value: tr(d.value, locale),
        unit: tr(d.unit, locale),
        forNew: false,
        icon: d.icon,
        tone: d.tone,
        from: d.from,
        to: d.to,
        ...link(e.id),
      })
      continue
    }

    if (e.kind === 'art' && e.art && offer && (!e.artLocales || e.artLocales.includes(locale))) {
      const title = tr(offer.title, locale)
      out.push({ ...base, kind: 'art', art: e.art, alt: tr(offer.excerpt, locale) || title, title, code: offer.codes[0], ...link(offer.codes[0] ?? offer.slug) })
      continue
    }
    if ((e.kind === 'art' || e.kind === 'ticket') && offer) {
      const title = firstClause(tr(offer.title, locale))
      out.push({
        ...base,
        kind: 'ticket',
        title,
        code: offer.codes[0],
        codes: offer.codes,
        value: tr(e.value, locale),
        unit: tr(e.unit, locale),
        forNew: offer.bullets.some((b) => b.includes('المستخدمين الجدد')),
        ...link(offer.codes[0] ?? offer.slug),
      })
      continue
    }
    if (e.kind === 'esim') {
      const svc = site.services.find((s) => s.id === 'esim')
      out.push({ ...base, kind: 'esim', eyebrow: tr(svc?.title, locale), title: tr(svc?.desc, locale).split(/[،,]/)[0].trim(), facts: esimFacts, count: esimFacts.join(' ').match(/\d+/)?.[0], ...link('esim') })
      continue
    }
    if (e.kind === 'guide') {
      const post = postBy(e.post)
      if (!post) continue
      const photos = (e.places ?? [])
        .map((id) => PLACES.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .map((p) => ({ name: tr(p.name, locale), src: `live/guides/${p.guide}-photo.webp` }))
      const full = tr(post.title, locale)
      const title = firstClause(full)
      out.push({ ...base, kind: 'guide', title, sub: full.slice(title.length).trim(), photos, postHref: `/blog/${post.slug}`, ...link(post.slug) })
    }
  }
  return out
}

export const homeBanners = (data.home ?? []) as BannerEntry[]
