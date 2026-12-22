// Vercel function for Rahal arrival notifications. All logic lives in /arrival.
// vercel.json rewrites /api/arrival/<route> here as ?p=<route>.
import { createService } from '../arrival/service.js'

let service

async function route(request) {
  const url = new URL(request.url)
  const p = url.searchParams.get('p')
  if (p !== null && /\/api\/arrival\/?$/.test(url.pathname)) {
    url.pathname = '/api/arrival/' + p
    url.searchParams.delete('p')
    const body = request.method === 'GET' || request.method === 'HEAD' ? undefined : await request.text()
    return new Request(url, { method: request.method, headers: request.headers, body })
  }
  return request
}

async function handler(request) {
  service ||= createService({ env: process.env })
  try {
    return await service.handle(await route(request))
  } catch (e) {
    console.error('arrival', e)
    return new Response(JSON.stringify({ ok: false, reason: 'server_error' }), { status: 500, headers: { 'content-type': 'application/json' } })
  }
}

export const GET = handler
export const POST = handler
