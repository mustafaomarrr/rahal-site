/** /maps/world.svg — the dotted world behind each guide's route map (built once, see src/lib/guide-geo.ts). */
import type { APIRoute } from 'astro'
import { worldSvg } from '../../lib/guide-geo'

export const GET: APIRoute = () => new Response(worldSvg(), { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } })
