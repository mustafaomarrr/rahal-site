import { describe, expect, it } from 'vitest'
import {
  LIMITS,
  addDays,
  applyPax,
  daysBetween,
  deserialize,
  hasPlan,
  initialState,
  isComplete,
  missing,
  reducer,
  serialize,
  type PlannerState,
} from '../../src/lib/planner'

const run = (s: PlannerState, ...actions: Parameters<typeof reducer>[1][]) => actions.reduce(reducer, s)

describe('passengers', () => {
  it('keeps at least one adult', () => {
    expect(applyPax({ adults: 1, children: 0, infants: 0 }, 'adults', -1).adults).toBe(1)
  })
  it('never lets infants outnumber adults', () => {
    const p = applyPax({ adults: 1, children: 0, infants: 1 }, 'infants', 1)
    expect(p.infants).toBe(1)
  })
  it('caps seated passengers at 9 without lowering the other group', () => {
    const p = { adults: 5, children: 4, infants: 0 }
    expect(applyPax(p, 'adults', 1)).toEqual(p)
    expect(applyPax(p, 'children', 1)).toEqual(p)
    expect(p.adults + p.children).toBe(LIMITS.seats)
  })
  it('drops infants when adults are removed', () => {
    expect(applyPax({ adults: 2, children: 0, infants: 2 }, 'adults', -1)).toEqual({ adults: 1, children: 0, infants: 1 })
  })
})

describe('flights', () => {
  it('starts in Baghdad, round trip, one adult', () => {
    const s = initialState()
    expect(s.flights.origin).toBe('BGW')
    expect(s.flights.tripType).toBe('round')
    expect(missing(s)).toEqual(['destination', 'depart', 'ret'])
  })
  it('refuses a destination equal to the origin', () => {
    const s = run(initialState(), { type: 'destination', id: 'BGW' })
    expect(s.flights.destination).toBeNull()
  })
  it('clears the destination when the origin is set to it', () => {
    const s = run(initialState(), { type: 'destination', id: 'EBL' }, { type: 'origin', id: 'EBL' })
    expect(s.flights.destination).toBeNull()
  })
  it('one-way removes the return date and the return requirement', () => {
    const s = run(
      initialState(),
      { type: 'destination', id: 'istanbul' },
      { type: 'dates', depart: '2027-01-10', ret: '2027-01-20' },
      { type: 'tripType', tripType: 'oneway' },
    )
    expect(s.flights.ret).toBeNull()
    expect(isComplete(s)).toBe(true)
  })
  it('rejects a return before departure', () => {
    const s = run(initialState(), { type: 'dates', depart: '2027-01-10', ret: '2027-01-05' })
    expect(s.flights.ret).toBeNull()
  })
})

describe('hotels and eSIM', () => {
  it('needs a city and a stay of at least one night', () => {
    let s = run(initialState('hotels'), { type: 'hotelCity', id: 'dubai' }, { type: 'hotelDates', checkIn: '2027-02-01', checkOut: '2027-02-01' })
    expect(s.hotels.checkOut).toBeNull()
    s = reducer(s, { type: 'hotelDates', checkIn: '2027-02-01', checkOut: '2027-02-04' })
    expect(isComplete(s)).toBe(true)
  })
  it('keeps at least one adult per room', () => {
    const s = run(initialState('hotels'), { type: 'rooms', delta: 3 })
    expect(s.hotels.rooms).toBe(4)
    expect(s.hotels.guests.adults).toBeGreaterThanOrEqual(4)
  })
  it('clamps eSIM trip length to 1–90 days', () => {
    expect(reducer(initialState('esim'), { type: 'esimDays', days: 0 }).esim.days).toBe(1)
    expect(reducer(initialState('esim'), { type: 'esimDays', days: 400 }).esim.days).toBe(90)
  })
})

describe('prefill from a guide or a departures row', () => {
  it('sets the destination and switches to flights', () => {
    const s = run(initialState('esim'), { type: 'prefill', service: 'flights', place: 'istanbul' })
    expect(s.service).toBe('flights')
    expect(s.flights.destination).toBe('istanbul')
  })
})

describe('persistence', () => {
  it('round-trips and drops dates that are already past', () => {
    const s = run(initialState(), { type: 'destination', id: 'istanbul' }, { type: 'dates', depart: '2026-01-01', ret: '2026-01-05' })
    const back = deserialize(serialize(s), '2026-12-04')!
    expect(back.flights.destination).toBe('istanbul')
    expect(back.flights.depart).toBeNull()
    expect(back.flights.ret).toBeNull()
    expect(hasPlan(back)).toBe(true)
  })
  it('ignores broken or foreign data', () => {
    expect(deserialize('{nope', '2026-12-04')).toBeNull()
    expect(deserialize(JSON.stringify({ v: 9 }), '2026-12-04')).toBeNull()
    expect(hasPlan(initialState())).toBe(false)
  })
})

describe('date helpers', () => {
  it('adds days across month ends and counts nights', () => {
    expect(addDays('2027-01-30', 3)).toBe('2027-02-02')
    expect(daysBetween('2027-02-01', '2027-02-04')).toBe(3)
  })
})
