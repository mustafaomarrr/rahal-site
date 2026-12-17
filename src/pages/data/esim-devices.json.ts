/**
 * The eSIM phone list as one static JSON file (built once, same for every language).
 * The checker (scripts/esim-check.ts) fetches it only when someone uses the checker, so pages
 * that just show it (eSIM page, results pop-up, checkout) don't carry ~45 KB of inline data.
 * Row order must match `Row` in scripts/esim-check.ts.
 */
import type { APIRoute } from 'astro'
import { ESIM_DEVICES } from '../../data/esim-devices'

export const GET: APIRoute = () =>
  new Response(JSON.stringify(ESIM_DEVICES.map((d) => [d.brand, d.model, d.support, d.note, d.year, d.source, d.aliases])), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
