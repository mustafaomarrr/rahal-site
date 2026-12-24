/**
 * Blog helpers: reading time, topics, related posts, the items the list pages draw, and photos for the places a post
 * names. Settings: src/data/blog.ts. Copy: src/i18n/pages/editorial.ts.
 */
import offers from '../data/offers.json'
import { BLOG, PLACE_ALIASES, POST_TOPICS, type BlogTopic } from '../data/blog'
import { GUIDE_COUNTRY } from '../data/trip-links'
import { cityPhoto, guidePhoto, postPhoto, type SitePhoto } from '../data/photos'
import guides from '../data/guides.json'
import { places } from '../data/places'
import { LOCALE_META, formatDate, formatNumber, hasLocale, localePath, tr, type Locale } from './i18n'
import { plain, postCategory, postsByDate, type Post, type PostCategory } from './editorial'
import { fold } from './search'
import { postCountry } from './trip-links'
import type { IconName } from './icons'

// ── Text ─────────────────────────────────────────────────────────────────
const EMOJI = /(?:(?![©®™])\p{Extended_Pictographic}|\p{Regional_Indicator}|\p{Emoji_Modifier}|\u200D|\uFE0F|\u20E3)+[ \t]?/gu
/** Drops emoji (BLOG.emoji), each run with the space after it. Line breaks and indents stay, so it is safe on Markdown. */
export const calm = (s: string): string => (BLOG.emoji ? s : s.replace(EMOJI, ''))
const tidy = (s: string): string => calm(plain(s)).replace(/\s+/g, ' ').replace(/ +([!؟?.,،:])/g, '$1').trim()

/** One clean line of text from an imported title or summary. */
export { tidy }

export const postTitle = (p: Pick<Post, 'title'>, locale: Locale): string => tidy(tr(p.title, locale))
export const postLead = (p: Pick<Post, 'excerpt'>, locale: Locale): string => tidy(tr(p.excerpt, locale))

export const countWords = (text: string): number => plain(text.replace(/<[^>]*>/g, ' ')).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
export const minutesFor = (words: number): number => Math.max(1, Math.round(words / BLOG.wordsPerMinute))

/** Plural-aware label, e.g. "5 دقائق قراءة", "12 دقيقة قراءة", "5 min read". `{n}` is the number. */
export type Plural = { one: string; two: string; few: string; other: string }
export function countLabel(n: number, forms: Plural, locale: Locale): string {
  const rule = locale === 'ar' ? new Intl.PluralRules('ar').select(n) : n === 1 ? 'one' : 'other'
  const form = rule === 'one' || rule === 'two' || rule === 'few' ? forms[rule] : forms.other
  return form.replace('{n}', formatNumber(n, locale))
}

// ── What a post is about ─────────────────────────────────────────────────
type Offer = (typeof offers)[number]
const offerOf = (slug: string): Offer | undefined => offers.find((o) => o.slug === slug)

/** Running, ended, or null for a post that is not an offer. */
export function offerState(p: Pick<Post, 'slug' | 'category' | 'offerStatus'>): 'active' | 'ended' | null {
  const o = offerOf(p.slug)
  if (o) return o.status === 'active' ? 'active' : 'ended'
  if (p.category !== 'offers') return null
  return p.offerStatus === 'active' ? 'active' : 'ended'
}

export function postTopics(p: Post): BlogTopic[] {
  const found = new Set<string>([...(POST_TOPICS[p.slug] ?? []), ...(offerOf(p.slug)?.tags ?? [])])
  if (postCountry(p)) found.add('places')
  return BLOG.topics.filter((t) => found.has(t))
}

/** Posts written in the page's language first, ended offers last, newest first inside each group. */
export function postsFor(locale: Locale, category?: PostCategory): Post[] {
  const rank = (p: Post) => (hasLocale(p.body, locale) ? 0 : 1) + (offerState(p) === 'ended' ? 2 : 0)
  return postsByDate()
    .filter((p) => !category || postCategory(p) === category)
    .sort((a, b) => rank(a) - rank(b))
}

/** The lead posts of a list page: the picks in BLOG.lead first, then the newest. */
export function leadPosts(list: Post[], locale: Locale): Post[] {
  const picks = BLOG.lead.flatMap((slug) => list.filter((p) => p.slug === slug && hasLocale(p.body, locale)))
  return [...new Set([...picks, ...list])].slice(0, BLOG.leadCount)
}

/** Posts to read next: same country, then shared topics, then same category; ended offers never. */
export function relatedPosts(post: Post, locale: Locale, max = BLOG.related): Post[] {
  const country = postCountry(post)
  const topics = postTopics(post)
  const score = (p: Post) =>
    (country && postCountry(p) === country ? 6 : 0) +
    postTopics(p).filter((t) => topics.includes(t)).length * 2 +
    (postCategory(p) === postCategory(post) ? 1 : 0) +
    (hasLocale(p.body, locale) ? 3 : 0)
  return postsByDate()
    .filter((p) => p.slug !== post.slug && offerState(p) !== 'ended')
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, max)
    .map((x) => x.p)
}

// ── Items for the lists ──────────────────────────────────────────────────
export interface BlogItem {
  slug: string
  href: string
  title: string
  excerpt: string
  photo: SitePhoto
  /** First word of the meta line, in bold: the category or an offer's status. */
  kicker: string
  meta: string[]
  topics: string[]
  /** Set when the text is Arabic on an English or Kurdish page. */
  lang?: 'ar'
}

export interface ItemCopy {
  categories: Record<PostCategory, string>
  minutes: Plural
  ended: string
}

export function blogItem(p: Post, locale: Locale, t: ItemCopy): BlogItem {
  const foreign = locale !== 'ar' && !hasLocale(p.title, locale)
  const state = offerState(p)
  return {
    slug: p.slug,
    href: localePath(locale, `/blog/${p.slug}`),
    title: postTitle(p, locale),
    excerpt: postLead(p, locale),
    photo: postPhoto(p.slug),
    kicker: t.categories[postCategory(p)],
    meta: [state === 'ended' ? t.ended : '', formatDate(p.created, locale), countLabel(minutesFor(countWords(tr(p.body, locale))), t.minutes, locale), foreign ? LOCALE_META.ar.label : ''].filter(Boolean),
    topics: postTopics(p),
    lang: foreign ? 'ar' : undefined,
  }
}

/** One link of the "Plan this trip" part (_Plan.astro) and of the phone button. */
export interface PlanLink {
  href: string
  label: string
  icon: IconName
  rel?: string
}

// ── Places a post names ──────────────────────────────────────────────────
type GuideRow = { slug: string; country: { ar: string; en?: string | null; ku?: string | null } }
const PLACE_NAMES: { name: string; iso: string; city?: string }[] = [
  ...places.filter((p) => p.kind === 'city' && p.country).flatMap((p) => [p.name.ar, p.name.en, p.name.ku].map((n) => ({ name: n, iso: p.country!, city: p.code }))),
  ...(guides as GuideRow[]).flatMap((g) => [g.country.ar, g.country.en, g.country.ku].map((n) => ({ name: n, iso: GUIDE_COUNTRY[g.slug] }))),
  ...Object.entries(PLACE_ALIASES).map(([name, iso]) => ({ name, iso })),
]
  .flatMap((x) => (x.name && x.iso ? [{ ...x, name: fold(x.name).trim() }] : []))
  .filter((x) => x.name.length > 1)
  .sort((a, b) => b.name.length - a.name.length)

export type NamedPlace = { iso: string; photo: SitePhoto }

/** The place a heading or list item starts with ("2. Türkiye: Istanbul, Trabzon"), with its photo; null when none. */
export function leadingPlace(text: string): NamedPlace | null {
  const s = `${fold(plain(calm(text)).replace(/^[\s\d.)\-–—]+/, '')).trim()} `
  const hit = PLACE_NAMES.find((p) => s.startsWith(`${p.name} `))
  if (!hit) return null
  const guide = Object.keys(GUIDE_COUNTRY).find((g) => GUIDE_COUNTRY[g] === hit.iso)
  const photo = (hit.city ? cityPhoto(hit.city) : undefined) ?? (guide ? guidePhoto(guide) : undefined)
  return photo ? { iso: hit.iso, photo } : null
}
