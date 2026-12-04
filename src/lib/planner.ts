/**
 * Trip Planner state (V2 §5.1). Pure and framework-free so it is unit-tested (tests/planner.test.ts).
 * No prices, no availability: the planner only prepares an intent and hands it to the app.
 *
 * Generic seat rules used only to bound the steppers (not presented as Rahal policy):
 * at most 9 seated passengers (adults + children), at least 1 adult, infants ≤ adults.
 */

export type Service = 'flights' | 'hotels' | 'esim'
export type TripType = 'oneway' | 'round'
export type Pax = { adults: number; children: number; infants: number }
export type Guests = { adults: number; children: number }
export type DeviceResult = 'yes' | 'no' | 'region' | null

export type PlannerState = {
  v: 1
  service: Service
  flights: { origin: string | null; destination: string | null; tripType: TripType; depart: string | null; ret: string | null; pax: Pax }
  hotels: { city: string | null; checkIn: string | null; checkOut: string | null; guests: Guests; rooms: number }
  esim: { country: string | null; days: number; device: DeviceResult }
}

export const LIMITS = { seats: 9, rooms: 9, days: [1, 90] as const, guestsPerRoom: 9 }

export const initialState = (service: Service = 'flights', origin: string | null = 'BGW'): PlannerState => ({
  v: 1,
  service,
  flights: { origin, destination: null, tripType: 'round', depart: null, ret: null, pax: { adults: 1, children: 0, infants: 0 } },
  hotels: { city: null, checkIn: null, checkOut: null, guests: { adults: 2, children: 0 }, rooms: 1 },
  esim: { country: null, days: 7, device: null },
})

export type Action =
  | { type: 'service'; service: Service }
  | { type: 'origin'; id: string }
  | { type: 'destination'; id: string | null }
  | { type: 'tripType'; tripType: TripType }
  | { type: 'dates'; depart: string | null; ret: string | null }
  | { type: 'pax'; key: keyof Pax; delta: number }
  | { type: 'hotelCity'; id: string | null }
  | { type: 'hotelDates'; checkIn: string | null; checkOut: string | null }
  | { type: 'guests'; key: keyof Guests; delta: number }
  | { type: 'rooms'; delta: number }
  | { type: 'esimCountry'; id: string | null }
  | { type: 'esimDays'; days: number }
  | { type: 'esimDevice'; result: DeviceResult }
  | { type: 'prefill'; service: Service; place?: string | null; origin?: string | null }
  | { type: 'load'; state: PlannerState }
  | { type: 'reset' }

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/** Applies a passenger change and keeps every seat rule true. */
export function applyPax(pax: Pax, key: keyof Pax, delta: number): Pax {
  const next = { ...pax, [key]: pax[key] + delta }
  next.adults = Math.max(1, next.adults)
  next.children = Math.max(0, next.children)
  // Raising one group past the seat cap is refused, never silently lowering the other group.
  if (next.adults + next.children > LIMITS.seats) return pax
  next.infants = clamp(next.infants, 0, next.adults)
  return next
}

/** Repairs passenger data from storage or prefill so every seat rule holds. */
export function normalizePax(p: Partial<Pax> | undefined): Pax {
  const adults = clamp(Math.round(p?.adults ?? 1), 1, LIMITS.seats)
  const children = clamp(Math.round(p?.children ?? 0), 0, LIMITS.seats - adults)
  const infants = clamp(Math.round(p?.infants ?? 0), 0, adults)
  return { adults, children, infants }
}

export function applyGuests(g: Guests, key: keyof Guests, delta: number, rooms: number): Guests {
  const next = { ...g, [key]: g[key] + delta }
  next.adults = clamp(next.adults, Math.max(1, rooms), LIMITS.guestsPerRoom * rooms)
  next.children = clamp(next.children, 0, LIMITS.guestsPerRoom * rooms - next.adults)
  return next
}

export function reducer(state: PlannerState, action: Action): PlannerState {
  switch (action.type) {
    case 'service':
      return { ...state, service: action.service }
    case 'origin': {
      const destination = state.flights.destination === action.id ? null : state.flights.destination
      return { ...state, flights: { ...state.flights, origin: action.id, destination } }
    }
    case 'destination':
      if (action.id && action.id === state.flights.origin) return state
      return { ...state, flights: { ...state.flights, destination: action.id } }
    case 'tripType':
      return { ...state, flights: { ...state.flights, tripType: action.tripType, ret: action.tripType === 'oneway' ? null : state.flights.ret } }
    case 'dates': {
      const ret = state.flights.tripType === 'oneway' ? null : action.ret && action.depart && action.ret < action.depart ? null : action.ret
      return { ...state, flights: { ...state.flights, depart: action.depart, ret } }
    }
    case 'pax':
      return { ...state, flights: { ...state.flights, pax: applyPax(state.flights.pax, action.key, action.delta) } }
    case 'hotelCity':
      return { ...state, hotels: { ...state.hotels, city: action.id } }
    case 'hotelDates': {
      const checkOut = action.checkOut && action.checkIn && action.checkOut <= action.checkIn ? null : action.checkOut
      return { ...state, hotels: { ...state.hotels, checkIn: action.checkIn, checkOut } }
    }
    case 'guests':
      return { ...state, hotels: { ...state.hotels, guests: applyGuests(state.hotels.guests, action.key, action.delta, state.hotels.rooms) } }
    case 'rooms': {
      const rooms = clamp(state.hotels.rooms + action.delta, 1, LIMITS.rooms)
      const guests = applyGuests(state.hotels.guests, 'adults', 0, rooms)
      return { ...state, hotels: { ...state.hotels, rooms, guests } }
    }
    case 'esimCountry':
      return { ...state, esim: { ...state.esim, country: action.id } }
    case 'esimDays':
      return { ...state, esim: { ...state.esim, days: clamp(Math.round(action.days), LIMITS.days[0], LIMITS.days[1]) } }
    case 'esimDevice':
      return { ...state, esim: { ...state.esim, device: action.result } }
    case 'prefill': {
      const s = { ...state, service: action.service }
      if (action.service === 'flights') {
        const origin = action.origin ?? s.flights.origin
        const destination = action.place && action.place !== origin ? action.place : s.flights.destination
        return { ...s, flights: { ...s.flights, origin, destination } }
      }
      if (action.service === 'hotels') return { ...s, hotels: { ...s.hotels, city: action.place ?? s.hotels.city } }
      return { ...s, esim: { ...s.esim, country: action.place ?? s.esim.country } }
    }
    case 'load':
      return action.state
    case 'reset':
      return initialState(state.service)
  }
}

export type Missing = 'origin' | 'destination' | 'depart' | 'ret' | 'city' | 'checkIn' | 'checkOut' | 'country'

/** Which required fields are still empty for the active service (in the order the UI shows them). */
export function missing(state: PlannerState): Missing[] {
  const out: Missing[] = []
  if (state.service === 'flights') {
    const f = state.flights
    if (!f.origin) out.push('origin')
    if (!f.destination) out.push('destination')
    if (!f.depart) out.push('depart')
    if (f.tripType === 'round' && !f.ret) out.push('ret')
  } else if (state.service === 'hotels') {
    const h = state.hotels
    if (!h.city) out.push('city')
    if (!h.checkIn) out.push('checkIn')
    if (!h.checkOut) out.push('checkOut')
  } else if (!state.esim.country) out.push('country')
  return out
}

export const isComplete = (state: PlannerState) => missing(state).length === 0

// ── Dates (ISO yyyy-mm-dd, local calendar days, no time zones involved) ──
export const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const fromISO = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const addDays = (iso: string, n: number) => {
  const d = fromISO(iso)
  d.setDate(d.getDate() + n)
  return toISO(d)
}
export const daysBetween = (a: string, b: string) => Math.round((fromISO(b).getTime() - fromISO(a).getTime()) / 86_400_000)

// ── Persistence (localStorage, versioned; past dates are dropped on load) ──
export const STORAGE_KEY = 'rahal:last-trip'

export function serialize(state: PlannerState): string {
  return JSON.stringify(state)
}

export function deserialize(raw: string | null, today: string): PlannerState | null {
  if (!raw) return null
  try {
    const s = JSON.parse(raw) as PlannerState
    if (!s || s.v !== 1 || !s.flights || !s.hotels || !s.esim) return null
    const past = (iso: string | null) => (iso && iso < today ? null : iso)
    const depart = past(s.flights.depart)
    const ret = depart ? past(s.flights.ret) : null
    const checkIn = past(s.hotels.checkIn)
    const checkOut = checkIn ? past(s.hotels.checkOut) : null
    return {
      ...initialState(),
      ...s,
      flights: { ...initialState().flights, ...s.flights, depart, ret, pax: normalizePax(s.flights.pax) },
      hotels: { ...initialState().hotels, ...s.hotels, checkIn, checkOut },
      esim: { ...initialState().esim, ...s.esim },
    }
  } catch {
    return null
  }
}

/** True when a saved trip has something worth showing as "رحلتك اللي خططتها". */
export function hasPlan(state: PlannerState | null): state is PlannerState {
  if (!state) return false
  return Boolean(state.flights.destination || state.hotels.city || state.esim.country)
}
