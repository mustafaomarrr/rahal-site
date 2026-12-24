import { describe, expect, it } from 'vitest'
import { createFeed, fromAirlabs, fromErbil, fromRahal, toStatus } from '../../airport/feed.js'
import { ago, clock, isLive, matches, shownStatus, upcoming, type Flight } from '../../src/lib/airport-board'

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
  const make = (answers: (() => Response)[], env: Record<string, string> = {}) => {
    const asked: string[] = []
    const queue = { Departure: [...answers], Arrival: [...answers] }
    const feed = createFeed({
      env, now: () => NOW, wait: async () => {},
      fetch: async (input: URL | RequestInfo) => {
        const url = new URL(String(input))
        asked.push(String(url))
        const q = queue[url.searchParams.get('direction') as 'Departure' | 'Arrival']
        return (q.length > 1 ? q.shift()! : q[0])()
      },
    })
    return { handle: () => feed('BGW'), asked }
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
    expect(() => fromRahal('dep', { flights: [] })).toThrow()
    const { flights } = fromRahal('dep', { fetchedAt: NOW, rows: [row({ flight: 'B 2', timestamp: NOW + 9 }), row({ flight: 'A 1', timestamp: NOW + 1 }), row({ timestamp: null })] })
    expect(flights.map((f: Flight) => f.no)).toEqual(['A 1', 'B 2'])
  })
})

describe('Erbil airport', () => {
  const item = (label: string, route: string, due: string, real: string, no: string, status: string) => `<div class="listingInfos" data-mh="sameHeight">
    <div class="listingTime col-md-3" data-mobilelabel="Scheduled"> <span class="value">${due}</span> </div>
    <div class="listingEstimated col-md-3" data-mobilelabel="Estimated"> <span class="value">${real}</span> </div>
    <div class="listingLogoCode col-md-2" data-mobilelabel="Flight"> <span class="value"> <img alt="x" src="a.png"> <span class="title">${no}</span> </span> </div>
    <div class="listingDescription col-md-7"> <div class="from" data-mobilelabel="${label}"> <span class="value"> ${route}</span> </div>
    <div class="airline" data-mobilelabel="Airline"> <span class="value">Some Air </span> </div> <div class="gates" data-mobilelabel="Gate"> <span class="value">204</span> </div>
    <div class="status" data-mobilelabel="Status"> <span class="value"> <span class="x">${status}</span> </span> </div> </div> </div>`
  const page = (...items: string[]) => `<b id="UpdatedTime"> 24 Dec,2026 13:07</b> <div class="listingInfos container"><ul></ul></div> ${items.join('')}`
  it("reads the airport's own board, in Iraq's time", () => {
    const { dep, arr } = fromErbil(page(
      item('Departing To', 'Erbil - Dubai', '10:20', '10:46', 'FZ 210', 'Gate Closed'),
      item('Departing To', 'Erbil - Basra', '13:15', '', 'IA 912', 'Gate Open'),
      item('Departing To', 'Erbil - Ankara', '23:55', '00:20', 'PC 1705', 'Delayed'),
      item('Arriving From', 'Hamburg-Fuhlsbuettel - Erbil', '13:15', '', 'EW 7976', 'Delayed'),
      item('Arriving From', 'Istanbul - Erbil', '10:30', '10:32', 'TK 314', 'Arrived'),
      item('Arriving From', 'Baghdad - Erbil', '17:00', '', 'IA 947', 'Something new'),
    ))
    const t = (s: string) => Date.parse(`2026-12-24T${s}:00+03:00`)
    expect(dep.updatedAt).toBe(t('13:07'))
    // A quiet half hour is still live; a board nobody renewed for longer is not.
    expect([t('13:37'), t('13:53')].map((now) => isLive(dep.updatedAt, now, dep.liveMin))).toEqual([true, false])
    expect(dep.flights.map((f: Flight) => [f.no, f.placeName, f.at, f.was, f.status])).toEqual([
      ['FZ 210', 'Dubai', t('10:46'), t('10:20'), 'gateClosed'],
      ['IA 912', 'Basra', t('13:15'), undefined, 'gateOpen'],
      ['PC 1705', 'Ankara', t('00:20') + 86_400_000, t('23:55'), 'delayed'],
    ])
    expect(arr.flights.map((f: Flight) => [f.no, f.placeName, f.status])).toEqual([['TK 314', 'Istanbul', 'landed'], ['EW 7976', 'Hamburg-Fuhlsbuettel', 'delayed'], ['IA 947', 'Baghdad', 'scheduled']])
  })
  it("knows every word on the airport's board", () => {
    const words = ['Check in Open', 'Check in Closed', 'Gate Open', 'Final Call', 'Boarding Closed', 'Departed', 'Scheduled']
    const { dep } = fromErbil(page(...words.map((w, i) => item('Departing To', 'Erbil - Dubai', `1${i}:00`, '', `FZ ${i}`, w))))
    expect(dep.flights.map((f: Flight) => f.status)).toEqual(['checkIn', 'checkInClosed', 'gateOpen', 'finalCall', 'gateClosed', 'departed', 'scheduled'])
  })
  it('fails loudly when the page changes, so nothing wrong is shown', () => {
    expect(() => fromErbil('<html></html>')).toThrow()
    expect(() => fromErbil('<b id="UpdatedTime"> 24 Dec,2026 13:07</b>')).toThrow()
  })
})

describe('airports without a source', () => {
  it('say so, and never ask anyone', async () => {
    const feed = createFeed({ env: {}, fetch: async () => { throw new Error('asked') } })
    expect(await (await feed('NJF')).json()).toEqual({ airport: 'NJF', error: 'no_source' })
    expect((await feed('XXX')).status).toBe(404)
  })
  it('go live once the server has an AirLabs key', async () => {
    const asked: URL[] = []
    const feed = createFeed({ env: { AIRLABS_KEY: 'k' }, now: () => NOW, fetch: async (input: URL | RequestInfo) => { asked.push(new URL(String(input))); return new Response(JSON.stringify({ response: [] })) } })
    const body = await (await feed('NJF')).json()
    expect(body.dep).toEqual({ updatedAt: NOW, flights: [] })
    expect(asked.map((u) => [u.host, u.searchParams.get('dep_iata') ?? u.searchParams.get('arr_iata')])).toEqual([['airlabs.co', 'NJF'], ['airlabs.co', 'NJF']])
    expect(JSON.stringify(body)).not.toContain('api_key')
  })
  it("maps AirLabs' answer, without partner numbers", () => {
    const base = { airline_iata: 'G9', flight_iata: 'G9374', dep_iata: 'NJF', arr_iata: 'SHJ', dep_time_ts: NOW / 1000, arr_time_ts: NOW / 1000 + 7200, status: 'scheduled' }
    const { flights } = fromAirlabs('dep', { response: [base, { ...base, cs_flight_iata: 'G9374', flight_iata: 'XX1' }, { ...base, flight_iata: 'G9376', dep_estimated_ts: NOW / 1000 + 2400 }] }, NOW)
    expect(flights.map((f: Flight) => [f.no, f.place, f.at - NOW, f.was, f.status])).toEqual([['G9 374', 'SHJ', 0, undefined, 'scheduled'], ['G9 376', 'SHJ', 2_400_000, NOW, 'delayed']])
    expect(fromAirlabs('arr', { response: [{ ...base, status: 'active' }] }, NOW).flights[0].status).toBe('onTheWay')
  })
})

describe('board', () => {
  const names = 'AMM عمّان Amman عەممان الملكية الأردنية Royal Jordanian'
  it('finds a flight the way people type it', () => {
    for (const q of ['', 'RJ 814', 'rj814', '814', '٨١٤', 'عمان', 'أردنية', 'amm', 'royal jord', 'rj-814']) expect(matches(flight(), q, names), q).toBe(true)
    for (const q of ['RJ 815', 'دبي', '14', 'xyz']) expect(matches(flight(), q, names), q).toBe(false)
  })
  it('counts the minutes since the last update, in Arabic forms', () => {
    const w = { now: 'هسه', one: 'قبل دقيقة', two: 'قبل دقيقتين', few: 'قبل {n} دقايق', many: 'قبل {n} دقيقة' }
    const at = (min: number) => ago(0, min * 60_000, w)
    expect([at(0.9), at(1.5), at(2), at(3), at(10), at(11)]).toEqual(['هسه', 'قبل دقيقة', 'قبل دقيقتين', 'قبل 3 دقايق', 'قبل 10 دقايق', 'قبل 11 دقيقة'])
    expect(ago(60_000, 0, w)).toBe('هسه')
  })
  it('reads the clock in Baghdad', () => {
    expect(clock(NOW)).toEqual(['1:00', true])
    expect(clock(Date.parse('2026-12-24T21:05:00Z'))).toEqual(['12:05', false])
  })
  it('drops a flight an hour after its time', () => {
    expect(upcoming([flight({ at: NOW - 61 * 60_000 }), flight({ at: NOW - 30 * 60_000 })], NOW)).toHaveLength(1)
  })
})
