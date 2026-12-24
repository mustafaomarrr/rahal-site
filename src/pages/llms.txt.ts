/**
 * /llms.txt: a plain map of the site for AI search tools (llmstxt.org). The hand-written part is
 * src/data/llms.md; this adds the parts that come from data, so they stay current on their own:
 * - the key facts page (src/data/facts.ts), when it is on;
 * - the trust pages (src/data/trust-pages.ts): Aqsati, payment methods and security, why book with Rahal, when on;
 * - help centre answers (src/data/help.ts), one line each;
 * - eSIM install guides per phone and eSIM help pages (src/data/esim-guides.ts);
 * - flight route pages (src/data/route-pages.ts), only those with `index: true` (the ones search engines see).
 */
import type { APIRoute } from 'astro'
import base from '../data/llms.md?raw'
import { FACTS_PAGE } from '../data/facts'
import { trustPath } from '../data/trust-pages'
import { cityName, routePages } from '../lib/route-pages'
import { helpArticles } from '../lib/help'
import { localePath, pick } from '../lib/i18n'
import { ESIM_GUIDES, ESIM_HELP, guidePath, helpPath } from '../data/esim-guides'
import { esimGuides } from '../i18n/pages/esim-guides'
import { SITE_URL } from '../lib/site'

const url = (path: string) => SITE_URL + localePath('en', path)

export const GET: APIRoute = () => {
  const parts: string[] = []
  if (FACTS_PAGE.on) {
    parts.push(`## Key facts\n\n- [Rahal key facts](${url('/facts')}): what Rahal is, what you can book, paying in Iraqi dinars or in interest-free instalments, travel eSIM, numbers and contact, in short plain sentences.`)
  }
  const trust = [
    [trustPath('aqsati'), 'Aqsati instalments', 'who qualifies (Rafidain Bank salary and an activated Qi Card), 3, 5 or 10 months with 0% instalment fees, a payment calculator and the cancellation terms.'],
    [trustPath('paymentMethods'), 'Payment methods and security', 'Qi Card or Qi wallet inside SuperQi, in full or in Aqsati instalments, all in Iraqi dinars, and how payments are kept safe.'],
    [trustPath('whyRahal'), 'Why book with Rahal', 'IATA accredited agent, part of the SuperQi ecosystem, flights, hotels and eSIM in one place, 24/7 support on WhatsApp.'],
  ].filter(([path]) => path) as [string, string, string][]
  if (trust.length) {
    parts.push(`## Paying and trust\n\n${trust.map(([path, name, line]) => `- [${name}](${url(path)}): ${line}`).join('\n')}`)
  }
  const help = helpArticles('en')
  if (help.length) {
    parts.push(`## Help centre answers\n\n${help.map((a) => `- [${a.q}](${url(`/help/${a.slug}`)})`).join('\n')}`)
  }
  const eg = pick(esimGuides, 'en', 'esim-guides')
  const esim = [
    ...ESIM_GUIDES.map((g) => `- [${eg.title.replace('{phone}', eg.phones[g.id])}](${url(guidePath(g.id))})`),
    ...ESIM_HELP.map((h) => `- [${eg.help[h.id].title}](${url(helpPath(h.id))})`),
  ]
  if (esim.length) parts.push(`## eSIM install guides and help\n\n${esim.join('\n')}`)
  const routes = routePages().filter((r) => r.index)
  if (routes.length) {
    parts.push(`## Flights\n\n${routes.map((r) => `- [Flights from ${cityName(r.from, 'en')} to ${cityName(r.to, 'en')}](${url(r.path)})`).join('\n')}`)
  }
  const marker = '## Optional'
  const text = parts.length && base.includes(marker) ? base.replace(marker, `${parts.join('\n\n')}\n\n${marker}`) : [base.trimEnd(), ...parts].join('\n\n') + '\n'
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
