/**
 * Baghdad airport's flights, live. One function for the whole site: visitors ask /api/airport-flights, it asks the
 * source, and Vercel keeps the answer for a minute, so a thousand visitors cost the source one request.
 *
 * Source: Rahal's own flight feed (the one behind the board on rahal.net). No key needed.
 *  - AIRPORT_FEED_URL (server setting, optional): the feed's address, if it moves.
 *  - AIRPORT_FEED_KEY (server setting, optional): sent as "Authorization: Bearer …" if the feed asks for one.
 *
 * What it takes care of:
 *  - Freshness: the feed answers with its last copy and only then goes to get a new one. An old copy is therefore
 *    asked for again until the new one is in, and `updatedAt` always says how old the answer really is.
 *  - Statuses: departures and arrivals are mapped apart. A status the source doesn't know stays "scheduled";
 *    nothing is guessed. The source has no baggage status, so none is ever sent.
 */
export const FEED_URL = 'https://www.rahal.net/api/flights'
/** The feed renews itself about every five minutes; anything older is worth a second try. */
const FRESH_MS = 6 * 60_000
const TRIES = 3
const WAIT_MS = 1500
const TIMEOUT_MS = 6000

/** The source's words → ours. Kept apart so an arrival's word can never land on a departure. */
const STATUS = {
  dep: {
    CheckIn: 'checkIn', Boarding: 'boarding', GateClosed: 'gateClosed', Delayed: 'delayed',
    Departed: 'departed', EnRoute: 'departed', Approaching: 'departed', Arrived: 'departed',
    Canceled: 'cancelled', Cancelled: 'cancelled', Diverted: 'diverted',
  },
  arr: {
    Departed: 'onTheWay', EnRoute: 'onTheWay', Approaching: 'approaching', Arrived: 'landed', Delayed: 'delayed',
    Canceled: 'cancelled', Cancelled: 'cancelled', Diverted: 'diverted',
  },
}

export const toStatus = (kind, word) => STATUS[kind][word] ?? 'scheduled'

const text = (v) => (typeof v === 'string' ? v.trim().slice(0, 60) : '')

/** One feed answer → { updatedAt, flights }. Throws on anything that isn't the feed's shape. */
export function toFlights(kind, data) {
  if (!data || !Array.isArray(data.rows) || !Number.isFinite(data.fetchedAt)) throw new Error('unexpected feed shape')
  const flights = data.rows
    .filter((r) => r && text(r.flight) && Number.isFinite(r.timestamp))
    .map((r) => ({
      no: text(r.flight),
      airline: text(r.airlineCode) || text(r.flight).split(' ')[0],
      airlineName: text(r.airlineName),
      place: text(r.destIata),
      placeName: text(r.destEn) || text(r.destAr),
      at: r.timestamp,
      ...(r.revised === true ? { moved: true } : {}),
      status: toStatus(kind, r.status),
    }))
    .sort((a, b) => a.at - b.at)
  return { updatedAt: data.fetchedAt, flights }
}

/** @param {{ env?: Record<string, string | undefined>, fetch?: typeof fetch, now?: () => number, wait?: (ms: number) => Promise<unknown> }} [deps] */
export function createFeed({ env = {}, fetch: get = fetch, now = Date.now, wait = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  const base = env.AIRPORT_FEED_URL || FEED_URL
  const headers = { accept: 'application/json', ...(env.AIRPORT_FEED_KEY ? { authorization: `Bearer ${env.AIRPORT_FEED_KEY}` } : {}) }

  async function side(kind) {
    const url = new URL(base)
    url.searchParams.set('direction', kind === 'dep' ? 'Departure' : 'Arrival')
    let best = null
    for (let i = 0; i < TRIES; i++) {
      if (i) await wait(WAIT_MS)
      try {
        const res = await get(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) })
        if (!res.ok) throw new Error(`feed ${res.status}`)
        const got = toFlights(kind, await res.json())
        if (!best || got.updatedAt > best.updatedAt) best = got
      } catch (e) {
        // A failed second try must not lose the copy already in hand.
        if (i === TRIES - 1 && !best) throw e
        continue
      }
      if (now() - best.updatedAt < FRESH_MS) break
    }
    return best
  }

  return async function handle() {
    const [dep, arr] = await Promise.allSettled([side('dep'), side('arr')])
    for (const r of [dep, arr]) if (r.status === 'rejected') console.error('airport feed', r.reason?.message)
    const body = { airport: 'BGW', dep: dep.value ?? null, arr: arr.value ?? null }
    const ok = body.dep || body.arr
    return new Response(JSON.stringify(ok ? body : { error: 'unavailable' }), {
      status: ok ? 200 : 502,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        // Shared for a minute. The stale window is short on purpose: a quiet night must not serve last evening's flights.
        'cache-control': body.dep && body.arr ? 'public, max-age=0, s-maxage=60, stale-while-revalidate=30' : 'no-store',
      },
    })
  }
}
