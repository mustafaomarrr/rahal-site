import { describe, expect, it } from 'vitest'
import { createFeed, toFlights, toStatus } from '../../airport/feed.js'
import { clock, isLive, matches, shownStatus, upcoming, type Flight } from '../../src/lib/airport-board'

const NOW = Date.parse('2026-12-24T10:00:00Z') // 13:00 in Baghdad
const row = (o = {}) => ({ flight: 'RJ 814', airlineCode: 'RJ', airlineName: 'Royal Jordanian', destAr: 'عمان', destEn: 'Amman', destIata: 'AMM', time: '19:45', revised: false, gate: '', status: 'Expected', timestamp: NOW + 6e6, ...o })
const flight = (o = {}): Flight => ({ no: 'RJ 814', airline: 'RJ', airlineName: '', place: 'AMM', placeName: 'Amman', at: NOW + 6e6, status: 'scheduled', ...o })
const answer = (fetchedAt: number, rows = [row()]) => new Response(JSON.stringify({ rows, fetchedAt, source: 'live' }))

describe('statuses', () => {
  it('never guesses: words that say nothing stay scheduled', () => {
    for (const kind of ['dep', 'arr']) for (const w of ['Expected', 'Unknown', '', undefined, 'CanceledUncertain']) expect(toStatus(kind, w)).toBe('scheduled')
  })
  it('keeps departures and arrivals apart', () => {
    expect(toStatus('dep', 'Arrived')).toBe('departed')
    expect(toStatus('arr', 'Arrived')).toBe('landed')
    expect(toStatus('arr', 'Boarding')).toBe('scheduled')
    expect(toStatus('dep', 'Canceled')).toBe('cancelled')
  })
  it('a flight past its time with no news waits for an update', () => {
    expect(shownStatus(flight({ at: NOW - 10 * 60_000 }), NOW)).toBe('noUpdate')
    expect(shownStatus(flight({ at: NOW - 10 * 60_000, status: 'landed' }), NOW)).toBe('landed')
    expect(shownStatus(flight(), NOW)).toBe('scheduled')
  })
})

describe('feed', () => {
  const make = (answers: (() => Response)[], env = {}) => {
    const asked: string[] = []
    const queue = { Departure: [...answers], Arrival: [...answers] }
    const handle = createFeed({
      env, now: () => NOW, wait: async () => {},
      fetch: async (input: URL | RequestInfo) => {
        const url = new URL(String(input))
        asked.push(String(url))
        const q = queue[url.searchParams.get('direction') as 'Departure' | 'Arrival']
        return (q.length > 1 ? q.shift()! : q[0])()
      },
    })
    return { handle, asked }
  }
  it('asks again when the source hands out an old copy', async () => {
    const { handle, asked } = make([() => answer(NOW - 19 * 3600_000), () => answer(NOW - 1000)])
    const body = await (await handle()).json()
    expect(body.dep.updatedAt).toBe(NOW - 1000)
    expect(asked).toHaveLength(4)
  })
  it('sends the old copy with its real age when no newer one comes', async () => {
    const { handle } = make([() => answer(NOW - 3600_000)])
    const body = await (await handle()).json()
    expect(body.arr.updatedAt).toBe(NOW - 3600_000)
    expect(isLive(body.arr.updatedAt, NOW)).toBe(false)
  })
  it('is shared for a minute, and an error is never kept', async () => {
    const good = await make([() => answer(NOW)]).handle()
    expect(good.headers.get('cache-control')).toContain('s-maxage=60')
    const err = console.error
    console.error = () => {}
    const bad = await make([() => new Response('no', { status: 500 })]).handle()
    console.error = err
    expect(bad.status).toBe(502)
    expect(bad.headers.get('cache-control')).toBe('no-store')
  })
  it('refuses an answer it does not know, and sorts by time', () => {
    expect(() => toFlights('dep', { flights: [] })).toThrow()
    const { flights } = toFlights('dep', { fetchedAt: NOW, rows: [row({ flight: 'B 2', timestamp: NOW + 9 }), row({ flight: 'A 1', timestamp: NOW + 1 }), row({ timestamp: null })] })
    expect(flights.map((f: Flight) => f.no)).toEqual(['A 1', 'B 2'])
  })
})

describe('board', () => {
  const names = 'AMM عمّان Amman عەممان الملكية الأردنية Royal Jordanian'
  it('finds a flight the way people type it', () => {
    for (const q of ['', 'RJ 814', 'rj814', '814', '٨١٤', 'عمان', 'أردنية', 'amm', 'royal jord', 'rj-814']) expect(matches(flight(), q, names), q).toBe(true)
    for (const q of ['RJ 815', 'دبي', '14', 'xyz']) expect(matches(flight(), q, names), q).toBe(false)
  })
  it('reads the clock in Baghdad', () => {
    expect(clock(NOW)).toEqual(['1:00', true])
    expect(clock(Date.parse('2026-12-24T21:05:00Z'))).toEqual(['12:05', false])
  })
  it('drops a flight an hour after its time', () => {
    expect(upcoming([flight({ at: NOW - 61 * 60_000 }), flight({ at: NOW - 30 * 60_000 })], NOW)).toHaveLength(1)
  })
})
