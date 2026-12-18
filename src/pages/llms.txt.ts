/**
 * /llms.txt: a plain map of the site for AI search tools (llmstxt.org). The hand-written part is
 * src/data/llms.md; this adds the parts that come from data, so they stay current on their own:
 * - the key facts page (src/data/facts.ts), when it is on;
 * - help centre answers (src/data/help.ts), one line each;
 * - flight route pages (src/data/route-pages.ts), only those with `index: true` (the ones search engines see).
 */
import type { APIRoute } from 'astro'
import base from '../data/llms.md?raw'
import { FACTS_PAGE } from '../data/facts'
import { cityName, routePages } from '../lib/route-pages'
import { helpArticles } from '../lib/help'
import { localePath } from '../lib/i18n'
import { SITE_URL } from '../lib/site'

const url = (path: string) => SITE_URL + localePath('en', path)

export const GET: APIRoute = () => {
  const parts: string[] = []
  if (FACTS_PAGE.on) {
    parts.push(`## Key facts\n\n- [Rahal key facts](${url('/facts')}): what Rahal is, what you can book, paying in Iraqi dinars or in interest-free instalments, travel eSIM, numbers and contact, in short plain sentences.`)
  }
  const help = helpArticles('en')
  if (help.length) {
    parts.push(`## Help centre answers\n\n${help.map((a) => `- [${a.q}](${url(`/help/${a.slug}`)})`).join('\n')}`)
  }
  const routes = routePages().filter((r) => r.index)
  if (routes.length) {
    parts.push(`## Flights\n\n${routes.map((r) => `- [Flights from ${cityName(r.from, 'en')} to ${cityName(r.to, 'en')}](${url(r.path)})`).join('\n')}`)
  }
  const marker = '## Optional'
  const text = parts.length && base.includes(marker) ? base.replace(marker, `${parts.join('\n\n')}\n\n${marker}`) : [base.trimEnd(), ...parts].join('\n\n') + '\n'
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
