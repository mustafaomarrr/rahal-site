/**
 * Live flights at Iraq's airports. One function for the whole site: visitors ask /api/airport-flights?airport=EBL, it
 * asks that airport's source, and Vercel shares the answer, so a thousand visitors cost the source one request.
 *
 * Sources, per airport (first one that answers wins; the rest are only asked when it fails):
 *  - BGW Baghdad: Rahal's own flight feed (the one behind the board on rahal.net). No key.
 *      AIRPORT_FEED_URL / AIRPORT_FEED_KEY (server settings, optional): if that feed moves or asks for a key.
 *  - EBL Erbil: the airport's own public board (eia.krd, renewed there every 5 minutes, with gates and delays). No key.
 *      In a quiet hour it can go longer without a renewal, so its copy counts as live for longer (`liveMin`).
 *      Ask the airport for its OK before the site goes public.
 *  - NJF, BSR, ISU: AirLabs, once AIRLABS_KEY is set in the server settings. Until then they answer "no_source" and
 *      the page says so; nothing is made up. With the key it also backs up Baghdad and Erbil.
 * Keys live in the server settings only, never in this repo.
 *
 * What it takes care of:
 *  - Freshness: `updatedAt` is when the source itself last renewed, never when we asked.
 *  - Statuses: departures and arrivals are mapped apart. A word we don't know becomes "scheduled"; nothing is guessed.
 */
export const RAHAL_URL = 'https://www.rahal.net/api/flights'
export const ERBIL_URL = 'https://www.eia.krd/english/flight-information'
export const AIRLABS_URL = 'https://airlabs.co/api/v9/schedules'

const MIN = 60_000
const TIMEOUT_MS = 7000
/** Rahal's feed renews itself about every five minutes; an older copy is worth a second try. */
const FRESH_MS = 6 * MIN
const TRIES = 3
const WAIT_MS = 1500

const text = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, 60) : '')
const byTime = (a, b) => a.at - b.at
const sides = (dep, arr) => ({ dep, arr })

/* ---------- Rahal's feed (Baghdad) ---------- */

const RAHAL_STATUS = {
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
export const toStatus = (kind, word) => RAHAL_STATUS[kind][word] ?? 'scheduled'

/** One feed answer → { updatedAt, flights }. Throws on anything that isn't the feed's shape. */
export function fromRahal(kind, data) {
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
    .sort(byTime)
  return { updatedAt: data.fetchedAt, flights }
}

function rahal({ env, get, now, wait }) {
  const headers = { accept: 'application/json', ...(env.AIRPORT_FEED_KEY ? { authorization: `Bearer ${env.AIRPORT_FEED_KEY}` } : {}) }
  // The feed answers with its last copy and only then goes to get a new one, so an old copy is asked for again.
  const side = async (kind) => {
    const url = new URL(env.AIRPORT_FEED_URL || RAHAL_URL)
    url.searchParams.set('direction', kind === 'dep' ? 'Departure' : 'Arrival')
    let best = null
    for (let i = 0; i < TRIES; i++) {
      if (i) await wait(WAIT_MS)
      try {
        const got = fromRahal(kind, await (await get(url, { headers })).json())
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
  return async () => sides(...(await both(side)))
}

/* ---------- Erbil airport's own board ---------- */

const ERBIL_STATUS = {
  dep: {
    'check in': 'checkIn', 'check in open': 'checkIn', 'check in closed': 'checkInClosed', 'gate open': 'gateOpen', boarding: 'boarding', 'last call': 'finalCall', 'final call': 'finalCall',
    'now boarding': 'boarding', 'boarding closed': 'gateClosed', 'gate closed': 'gateClosed', departed: 'departed', delayed: 'delayed', cancelled: 'cancelled', canceled: 'cancelled', diverted: 'diverted',
  },
  arr: { 'en route': 'onTheWay', landed: 'landed', arrived: 'landed', delayed: 'delayed', cancelled: 'cancelled', canceled: 'cancelled', diverted: 'diverted' },
}
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 }
const unescape = (s) => s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'")

/** The page's HTML → both sides. The board lists one day, the day it was last updated; times are Iraq's (UTC+3). */
export function fromErbil(html) {
  const stamp = /id="UpdatedTime"[^>]*>\s*(\d{1,2})\s+([A-Za-z]{3})[a-z]*,?\s*(\d{4})\s+(\d{1,2}):(\d{2})/.exec(html)
  const month = stamp && MONTHS[stamp[2].toLowerCase()]
  if (!stamp || month === undefined) throw new Error('unexpected board shape')
  const day = Date.UTC(+stamp[3], month, +stamp[1]) - 180 * MIN
  const updatedAt = day + (+stamp[4] * 60 + +stamp[5]) * MIN
  const at = (v) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(v)
    return m ? day + (+m[1] * 60 + +m[2]) * MIN : null
  }
  const out = { dep: [], arr: [] }
  for (const block of html.split(/<div[^>]*class="listingInfos"/).slice(1)) {
    const field = (cls) => text(unescape(new RegExp(`class="${cls}[^"]*"[^>]*>\\s*<span class="value">([\\s\\S]*?)</span>\\s*</div>`).exec(block)?.[1] ?? ''))
    const kind = /data-mobilelabel="Departing To"/i.test(block) ? 'dep' : /data-mobilelabel="Arriving From"/i.test(block) ? 'arr' : null
    const due = at(field('listingTime'))
    const no = field('listingLogoCode')
    if (!kind || due === null || !no) continue
    let real = at(field('listingEstimated')) ?? due
    // A flight due just before midnight that leaves after it, and the other way round.
    if (real - due < -720 * MIN) real += 1440 * MIN
    if (real - due > 720 * MIN) real -= 1440 * MIN
    // "Istanbul - Erbil" or "Erbil - Istanbul": the other end is the one that isn't Erbil.
    const route = field('from').split(/\s+-\s+/).map((s) => s.trim())
    out[kind].push({
      no, airline: no.split(' ')[0], airlineName: field('airline'), place: '', placeName: route.find((s) => s && s !== 'Erbil') ?? '',
      at: real,
      ...(Math.abs(real - due) >= 5 * MIN ? { was: due } : {}),
      status: ERBIL_STATUS[kind][field('status').toLowerCase()] ?? 'scheduled',
    })
  }
  if (!out.dep.length && !out.arr.length) throw new Error('empty board')
  return sides({ updatedAt, liveMin: 45, flights: out.dep.sort(byTime) }, { updatedAt, liveMin: 45, flights: out.arr.sort(byTime) })
}

const erbil = ({ get }) => async () => fromErbil(await (await get(new URL(ERBIL_URL), { headers: { accept: 'text/html' } })).text())

/* ---------- AirLabs (any airport, needs AIRLABS_KEY) ---------- */

/** One AirLabs answer → { updatedAt, flights }. https://airlabs.co/docs/schedules */
export function fromAirlabs(kind, data, now) {
  if (!data || !Array.isArray(data.response)) throw new Error('unexpected AirLabs shape')
  const me = kind === 'dep' ? 'dep' : 'arr'
  const other = kind === 'dep' ? 'arr' : 'dep'
  const flights = data.response
    // The same plane sold under a partner's number is listed again; only its own number stays.
    .filter((r) => r && !r.cs_flight_iata && text(r.flight_iata) && Number.isFinite(r[`${me}_time_ts`]))
    .map((r) => {
      const due = r[`${me}_time_ts`] * 1000
      const at = (r[`${me}_actual_ts`] ?? r[`${me}_estimated_ts`] ?? r[`${me}_time_ts`]) * 1000
      const airline = text(r.airline_iata) || text(r.flight_iata).slice(0, 2)
      const waiting = at - due >= 15 * MIN ? 'delayed' : 'scheduled'
      const status = {
        cancelled: 'cancelled', diverted: 'diverted', landed: kind === 'dep' ? 'departed' : 'landed', active: kind === 'dep' ? 'departed' : 'onTheWay',
      }[r.status] ?? waiting
      return { no: `${airline} ${text(r.flight_iata).slice(airline.length)}`, airline, airlineName: '', place: text(r[`${other}_iata`]), placeName: '', at, ...(Math.abs(at - due) >= 5 * MIN ? { was: due } : {}), status }
    })
    .sort(byTime)
  return { updatedAt: now, flights }
}

function airlabs({ env, get, now }, code) {
  const side = async (kind) => {
    const url = new URL(AIRLABS_URL)
    url.searchParams.set(kind === 'dep' ? 'dep_iata' : 'arr_iata', code)
    url.searchParams.set('api_key', env.AIRLABS_KEY)
    return fromAirlabs(kind, await (await get(url, {})).json(), now())
  }
  return async () => sides(...(await both(side)))
}

/* ---------- The answer ---------- */

/** Both sides at once; one may be missing, both may not. */
async function both(side) {
  const got = await Promise.allSettled([side('dep'), side('arr')])
  if (got.every((r) => r.status === 'rejected')) throw got[0].reason
  return got.map((r) => r.value ?? null)
}

export const AIRPORTS = ['BGW', 'EBL', 'NJF', 'BSR', 'ISU']

/** @param {{ env?: Record<string, string | undefined>, fetch?: typeof fetch, now?: () => number, wait?: (ms: number) => Promise<unknown> }} [deps] */
export function createFeed({ env = {}, fetch: ask = fetch, now = Date.now, wait = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  const get = async (url, init) => {
    const res = await ask(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) })
    if (!res.ok) throw new Error(`${url.host} ${res.status}`)
    return res
  }
  const tools = { env, get, now, wait }
  const sourcesOf = (code) => [
    ...(code === 'BGW' ? [{ ask: rahal(tools), keep: 60 }] : []),
    ...(code === 'EBL' ? [{ ask: erbil(tools), keep: 120 }] : []),
    // AirLabs counts every request, so its answers are shared for longer.
    ...(env.AIRLABS_KEY ? [{ ask: airlabs(tools, code), keep: 300 }] : []),
  ]
  const answer = (status, body, cache) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache } })

  /** @param {string | null} [airport] */
  return async function handle(airport) {
    const code = airport || 'BGW'
    if (!AIRPORTS.includes(code)) return answer(404, { error: 'unknown_airport' }, 'public, max-age=3600')
    const sources = sourcesOf(code)
    if (!sources.length) return answer(200, { airport: code, error: 'no_source' }, 'public, max-age=0, s-maxage=300')
    for (const s of sources) {
      try {
        const got = await s.ask()
        // The stale window is short on purpose: a quiet night must not serve last evening's flights.
        return answer(200, { airport: code, ...got }, got.dep && got.arr ? `public, max-age=0, s-maxage=${s.keep}, stale-while-revalidate=30` : 'no-store')
      } catch (e) {
        console.error('airport feed', code, e?.message)
      }
    }
    return answer(502, { airport: code, error: 'unavailable' }, 'no-store')
  }
}
