/**
 * Help centre (Dec 17): turns src/data/help.ts into localized articles for /help and /help/[slug].
 * Answers come from src/data/faq.json (live answers) or from live copy the site already shows (payments and hotels
 * pages), so nothing here says more than rahal.net does. `schemaOwner` keeps each question marked up once site-wide.
 */
import faq from '../data/faq.json'
import { HELP_ARTICLES, HELP_POPULAR, HELP_RELATED, HELP_TOPICS, type HelpArticleDef, type HelpCopyId, type HelpTopicId } from '../data/help'
import { HOME_FAQ_IDS } from '../data/home-faq'
import { helpCenter } from '../i18n/pages/help-center'
import { hotelsPage } from '../i18n/pages/hotels'
import { paymentsPage } from '../i18n/pages/payments'
import { trustPages } from '../i18n/pages/trust-pages'
import { trustPath } from '../data/trust-pages'
import { pick, tr, type Locale } from './i18n'

export type HelpPoint = { title?: string; body: string }
export type HelpAnswer = { paras: string[]; points: HelpPoint[]; note?: string }
/** home = the homepage marks it up, post = its blog post does, page = its own answer page does. */
export type SchemaOwner = 'home' | 'post' | 'page'
export type HelpArticle = { slug: string; topic: HelpTopicId; q: string; answer: HelpAnswer; text: string; owner: SchemaOwner; post?: string }

const homeIds: readonly string[] = HOME_FAQ_IDS
const faqById = new Map(faq.map((f) => [f.id, f]))

function fromCopy(id: HelpCopyId, locale: Locale): HelpAnswer {
  const h = pick(hotelsPage, locale, 'hotels')
  const p = pick(paymentsPage, locale, 'payments')
  switch (id) {
    case 'pickHotel':
      return { paras: [h.hero.lead], points: h.why.items.map((it) => ({ title: it.title, body: it.body })) }
    case 'hotelInstalments':
      return { paras: [h.pay.body, p.schedule.lead], points: p.schedule.benefits.slice(0, 2).map((body) => ({ body })), note: p.schedule.note }
    case 'aqsatiHow':
      return { paras: [p.schedule.lead], points: p.schedule.benefits.map((body) => ({ body })), note: p.schedule.note }
    case 'aqsatiWho':
      return { paras: [p.ways.items[2]?.body ?? ''].filter(Boolean), points: p.who.steps.map((s) => ({ title: s.title, body: s.body })), note: `${p.who.family.title} ${p.who.family.body}` }
    case 'aqsatiCancel':
      return { paras: p.terms.cancel, points: [], note: p.terms.fees[2] }
  }
}

const plainOf = (a: HelpAnswer) => [...a.paras, ...a.points.map((pt) => (pt.title ? `${pt.title}: ${pt.body}` : pt.body)), a.note ?? ''].filter(Boolean).join(' ')

function build(def: HelpArticleDef, locale: Locale): HelpArticle | null {
  if ('faq' in def) {
    const f = faqById.get(def.faq)
    if (!f) return null
    const q = tr(f.q, locale)
    const a = tr(f.a, locale)
    if (!q || !a) return null
    const post = f.source.startsWith('post:') ? f.source.slice(5) : undefined
    const owner: SchemaOwner = homeIds.includes(f.id) ? 'home' : post ? 'post' : 'page'
    const answer = { paras: [a], points: [] }
    return { slug: def.slug, topic: def.topic, q, answer, text: plainOf(answer), owner, post }
  }
  const q = pick(helpCenter, locale, 'helpCenter').questions[def.copy]
  const answer = fromCopy(def.copy, locale)
  return { slug: def.slug, topic: def.topic, q, answer, text: plainOf(answer), owner: 'page' }
}

/** Every article in a locale, in data order. */
export function helpArticles(locale: Locale): HelpArticle[] {
  return HELP_ARTICLES.filter((d) => d.on !== false).map((d) => build(d, locale)).filter((a): a is HelpArticle => Boolean(a))
}

/** Topics with their articles (empty topics left out). */
export function helpTopics(locale: Locale) {
  const all = helpArticles(locale)
  return HELP_TOPICS.map((t) => ({ ...t, articles: all.filter((a) => a.topic === t.id) })).filter((t) => t.articles.length)
}

/** The trust pages a topic links to (Aqsati, payment methods, why Rahal), only those that are on. */
export function helpTrustLinks(topic: HelpTopicId, locale: Locale): { href: string; label: string }[] {
  const names = pick(trustPages, locale, 'trust-pages').nav
  const ids = HELP_TOPICS.find((t) => t.id === topic)?.trust ?? []
  return ids.flatMap((id) => {
    const href = trustPath(id)
    return href ? [{ href, label: names[id] }] : []
  })
}

export function helpPopular(locale: Locale): HelpArticle[] {
  const all = helpArticles(locale)
  return HELP_POPULAR.map((s) => all.find((a) => a.slug === s)).filter((a): a is HelpArticle => Boolean(a))
}

/** Same topic first (in data order), then popular ones, without the article itself. */
export function helpRelated(article: HelpArticle, locale: Locale): HelpArticle[] {
  const all = helpArticles(locale)
  const same = all.filter((a) => a.topic === article.topic && a.slug !== article.slug)
  const rest = helpPopular(locale).filter((a) => a.slug !== article.slug && !same.includes(a))
  return [...same, ...rest].slice(0, HELP_RELATED)
}

/** Compact search index for the client (one per page language). */
export function helpIndex(locale: Locale, href: (slug: string) => string) {
  const c = pick(helpCenter, locale, 'helpCenter')
  return helpArticles(locale).map((a) => ({ h: href(a.slug), q: a.q, t: c.topics[a.topic], x: a.text.length > 220 ? `${a.text.slice(0, 219).replace(/\s+\S*$/, '')}…` : a.text }))
}
export type HelpIndexItem = ReturnType<typeof helpIndex>[number]
