/** The eSIM countries and bundles the search box loads on first search (see src/lib/esim-more.ts). One file per language. */
import type { APIRoute } from 'astro'
import { LOCALES, type Locale } from '../../lib/i18n'
import { esimMore } from '../../lib/esim-more'

export const getStaticPaths = () => LOCALES.map((locale) => ({ params: { locale } }))

export const GET: APIRoute = ({ params }) =>
  new Response(JSON.stringify(esimMore(params.locale as Locale)), { headers: { 'Content-Type': 'application/json; charset=utf-8' } })
