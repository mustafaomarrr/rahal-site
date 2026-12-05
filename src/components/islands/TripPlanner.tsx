/**
 * Trip Planner «خطّط رحلتك» (V2 §5.1). Compact on the home hero, full on /services/flights.
 * Prepares an intent (flights / hotels / eSIM) and turns it into a boarding-pass trip card,
 * then hands off to Rahal in SuperQi. No prices, no availability. Saves the last plan locally.
 * Listens for "rahal:plan" (prefill from departures rows, guides, map) and opens the handoff sheet
 * through openHandoff() with the trip summary.
 */
import { MotionConfig, AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { Icon, type IconName } from '../ui/Icon'
import { Segmented } from '../ui/Segmented'
import { TicketCard } from '../ui/TicketCard'
import { CounterSheet, DateSheet, PlaceSheet, type PlaceOption } from '../planner/sheets'
import { unpackPlaces } from '../../lib/pack'
import { openHandoff, type TripSummary } from '../../lib/handoff-events'
import { STORAGE_KEY, deserialize, daysBetween, hasPlan, initialState, missing, reducer, serialize, LIMITS, type Missing, type PlannerState, type Service } from '../../lib/planner'
import { dateRange, shortDate, todayISO, type Locale } from '../../lib/dates'
import { duration, ease } from '../../lib/motion'

export type PlannerCopy = {
  title: string
  tabs: Record<Service, string>
  from: string
  to: string
  tripType: { round: string; oneway: string }
  depart: string
  ret: string
  dates: string
  datesPick: string
  passengers: string
  adults: string
  adultsHint: string
  children: string
  childrenHint: string
  infants: string
  infantsHint: string
  city: string
  checkIn: string
  checkOut: string
  guests: string
  rooms: string
  nights: string
  night: string
  country: string
  days: string
  dayUnit: string
  phoneCheck: string
  searchPlaceholder: string
  noResults: string
  popular: string
  cta: string
  prepare: string
  missing: string
  saved: string
  clear: string
  edit: string
  done: string
  confirm: string
  clearDates: string
  tripCard: string
  passengerCount: string
  passengerCountOne: string
  guestUnit: string
  guestUnitOne: string
  roomUnit: string
  roomUnitOne: string
  pricesInApp: string
  originNote: string
  minus: string
  plus: string
  close: string
}

type Origin = { id: string; iata: string; name: string; note?: boolean }
type Props = {
  locale: Locale
  page: string
  variant?: 'compact' | 'full'
  defaultService?: Service
  copy: PlannerCopy
  origins: Origin[]
  /** packed with lib/pack.ts (keeps the island props small) */
  places: string
  countries: string
  esimHref: string
}
type SheetKind = null | 'dest' | 'dates' | 'pax' | 'hotelCity' | 'hotelDates' | 'guests' | 'country'

const fmt = (n: number, l: Locale) => new Intl.NumberFormat(l === 'en' ? 'en-GB' : `${l === 'ku' ? 'ckb' : 'ar'}-IQ-u-nu-latn`).format(n)

function Field({ id, label, value, placeholder, icon, invalid, onClick, missingText }: { id: string; label: string; value?: string | null; placeholder: string; icon: IconName; invalid?: boolean; onClick: () => void; missingText: string }) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-err` : undefined}
      className={`flex min-h-16 w-full items-center gap-3 rounded-chip border-2 bg-paper px-4 py-2 text-start ${invalid ? 'border-[color:var(--color-status-alert)]' : 'border-line hover:border-forest'}`}
    >
      <Icon name={icon} className="size-6 text-forest-700" />
      <span className="min-w-0 flex-1">
        <span className="block text-micro font-medium text-soft">{label}</span>
        <span className={`block truncate ${value ? 'font-bold' : 'text-soft'}`}>{value || placeholder}</span>
      </span>
      <Icon name="chevronDown" className="size-5 text-soft" />
      {invalid && <span id={`${id}-err`} className="sr-only">{missingText}</span>}
    </button>
  )
}

export default function TripPlanner({ locale, page, variant = 'compact', defaultService = 'flights', copy, origins, places: placesPacked, countries: countriesPacked, esimHref }: Props) {
  const places = useMemo<PlaceOption[]>(() => unpackPlaces(placesPacked), [placesPacked])
  const countries = useMemo<PlaceOption[]>(() => unpackPlaces(countriesPacked), [countriesPacked])
  const [state, dispatch] = useReducer(reducer, initialState(defaultService))
  const [sheet, setSheet] = useState<SheetKind>(null)
  const [card, setCard] = useState(false)
  const [tried, setTried] = useState(false)
  const [saved, setSaved] = useState<PlannerState | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const today = todayISO()
  const uid = `planner-${variant}`

  const placeById = useMemo(() => new Map(places.map((p) => [p.id, p])), [places])
  const countryById = useMemo(() => new Map(countries.map((p) => [p.id, p])), [countries])
  const originById = useMemo(() => new Map(origins.map((o) => [o.id, o])), [origins])

  useEffect(() => {
    try {
      const s = deserialize(window.localStorage.getItem(STORAGE_KEY), today)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read after hydration so SSR markup matches
      if (hasPlan(s)) setSaved(s)
    } catch {
      /* storage blocked: the planner still works */
    }
  }, [today])

  useEffect(() => {
    const onPlan = (e: Event) => {
      const d = (e as CustomEvent<{ service: Service; place?: string; origin?: string }>).detail
      dispatch({ type: 'prefill', service: d.service, place: d.place ?? null, origin: d.origin ?? null })
      setCard(false)
      setTried(false)
      root.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
      // Focus the next useful field for that service: place known → dates, else the place field.
      const next = { flights: d.place ? 'dates' : 'dest', hotels: d.place ? 'hdates' : 'hcity', esim: d.place ? 'days' : 'country' }[d.service] ?? 'dest'
      window.setTimeout(() => root.current?.querySelector<HTMLElement>(`#${uid}-${next}`)?.focus({ preventScroll: true }), reduce ? 0 : 500)
    }
    window.addEventListener('rahal:plan', onPlan)
    return () => window.removeEventListener('rahal:plan', onPlan)
  }, [reduce, uid])

  const miss = missing(state)
  const invalid = (m: Missing) => tried && miss.includes(m)
  const f = state.flights
  const h = state.hotels
  const paxTotal = f.pax.adults + f.pax.children + f.pax.infants
  const dest = f.destination ? placeById.get(f.destination) : null
  const city = h.city ? placeById.get(h.city) : null
  const country = state.esim.country ? countryById.get(state.esim.country) : null
  const origin = f.origin ? originById.get(f.origin) : null
  const nights = h.checkIn && h.checkOut ? daysBetween(h.checkIn, h.checkOut) : 0

  const dateText = (a: string | null, b: string | null) => (a ? (b ? dateRange(a, b, locale) : shortDate(a, locale)) : null)

  function summary(s: PlannerState = state): TripSummary {
    if (s.service === 'flights') {
      const o = s.flights.origin ? originById.get(s.flights.origin) : null
      const d = s.flights.destination ? placeById.get(s.flights.destination) : null
      const n = s.flights.pax.adults + s.flights.pax.children + s.flights.pax.infants
      return {
        service: 'flights',
        label: copy.tripCard,
        from: o ? { code: o.iata, name: o.name } : undefined,
        to: d ? { code: d.iata, name: d.name } : undefined,
        lines: [
          { icon: 'calendar', text: dateText(s.flights.depart, s.flights.tripType === 'round' ? s.flights.ret : null) ?? copy.datesPick },
          { icon: 'person', text: `${fmt(n, locale)} ${n === 1 ? copy.passengerCountOne : copy.passengerCount}` },
          { icon: 'plane', text: copy.tripType[s.flights.tripType] },
        ],
      }
    }
    if (s.service === 'hotels') {
      const c = s.hotels.city ? placeById.get(s.hotels.city) : null
      const nn = s.hotels.checkIn && s.hotels.checkOut ? daysBetween(s.hotels.checkIn, s.hotels.checkOut) : 0
      return {
        service: 'hotels',
        label: copy.tripCard,
        to: c ? { name: c.name } : undefined,
        lines: [
          { icon: 'calendar', text: `${dateText(s.hotels.checkIn, s.hotels.checkOut) ?? copy.datesPick}${nn ? ` · ${fmt(nn, locale)} ${nn === 1 ? copy.night : copy.nights}` : ''}` },
          { icon: 'person', text: `${fmt(s.hotels.guests.adults + s.hotels.guests.children, locale)} ${s.hotels.guests.adults + s.hotels.guests.children === 1 ? copy.guestUnitOne : copy.guestUnit} · ${fmt(s.hotels.rooms, locale)} ${s.hotels.rooms === 1 ? copy.roomUnitOne : copy.roomUnit}` },
        ],
      }
    }
    const ct = s.esim.country ? countryById.get(s.esim.country) : null
    return {
      service: 'esim',
      label: copy.tripCard,
      to: ct ? { name: ct.name } : undefined,
      lines: [{ icon: 'clock', text: `${fmt(s.esim.days, locale)} ${copy.dayUnit}` }],
    }
  }

  const focusFirstMissing = () => {
    const first = missing(state)[0]
    const id = { origin: 'origins', destination: 'dest', depart: 'dates', ret: 'dates', city: 'hcity', checkIn: 'hdates', checkOut: 'hdates', country: 'country' }[first]
    root.current?.querySelector<HTMLElement>(`#${uid}-${id}`)?.focus()
  }

  const prepare = () => {
    setTried(true)
    if (miss.length) return focusFirstMissing()
    setCard(true)
    try {
      window.localStorage.setItem(STORAGE_KEY, serialize(state))
    } catch {
      /* not saved; fine */
    }
    setSaved(null)
  }

  const handoff = (s: PlannerState = state) =>
    openHandoff({ target: { page, placement: `planner_${s.service}`, detail: s.service === 'flights' ? s.flights.destination ?? undefined : undefined }, summary: { kind: 'trip', trip: summary(s) } })

  const sheetDateLabels = (start: string, end: string) => ({ title: copy.dates, start, end, confirm: copy.confirm, clear: copy.clearDates, nights: copy.nights, night: copy.night, close: copy.close, pick: copy.datesPick })

  const serviceIcons: Record<Service, IconName> = { flights: 'plane', hotels: 'hotel', esim: 'sim' }
  const full = variant === 'full'

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className={`w-full min-w-0 rounded-block bg-paper text-forest ${full ? 'p-5 md:p-8' : 'p-4 md:p-6'} border-2 border-forest`}>
        <div className="flex items-center justify-between gap-3">
          <h2 className={`${full ? 'text-h1' : 'text-h2'} font-bold`}>{copy.title}</h2>
          <span className="hidden text-small text-soft sm:inline">{copy.pricesInApp}</span>
        </div>

        <Segmented
          as="tabs"
          idPrefix={uid}
          className="mt-4"
          label={copy.title}
          value={state.service}
          onChange={(v) => {
            dispatch({ type: 'service', service: v })
            setCard(false)
            setTried(false)
          }}
          options={(['flights', 'hotels', 'esim'] as Service[]).map((sv) => ({ value: sv, label: copy.tabs[sv], icon: <Icon name={serviceIcons[sv]} className="size-5" /> }))}
        />

        <div role="tabpanel" id={`${uid}-panel-${state.service}`} aria-labelledby={`${uid}-tab-${state.service}`} className="mt-4 space-y-3">
          {state.service === 'flights' && (
            <>
              <Segmented
                size="sm"
                label={copy.tripType.round + ' / ' + copy.tripType.oneway}
                value={f.tripType}
                onChange={(v) => dispatch({ type: 'tripType', tripType: v })}
                options={[
                  { value: 'round', label: copy.tripType.round },
                  { value: 'oneway', label: copy.tripType.oneway },
                ]}
              />
              <div id={`${uid}-origins`} tabIndex={-1} role="group" aria-label={copy.from} className="focus:outline-none">
                <p className="mb-2 text-micro font-medium text-soft">{copy.from}</p>
                <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                  {origins.map((o) => (
                    <button key={o.id} type="button" aria-pressed={f.origin === o.id} onClick={() => dispatch({ type: 'origin', id: o.id })} className="chip shrink-0" title={o.note ? copy.originNote : undefined}>
                      <bdi dir="ltr" className="font-bold">{o.iata}</bdi>
                      <span>{o.name}</span>
                      {o.note && <span className="text-micro opacity-70" aria-label={copy.originNote}>*</span>}
                    </button>
                  ))}
                </div>
                {origin?.note && <p className="mt-1 text-micro text-soft">* {copy.originNote}</p>}
              </div>
              <Field id={`${uid}-dest`} label={copy.to} value={dest ? `${dest.name} · ${dest.country}` : null} placeholder={copy.searchPlaceholder} icon="landing" invalid={invalid('destination')} onClick={() => setSheet('dest')} missingText={copy.missing} />
              <div className={full ? 'grid gap-3 md:grid-cols-2' : 'grid gap-3'}>
                <Field id={`${uid}-dates`} label={f.tripType === 'round' ? `${copy.depart} – ${copy.ret}` : copy.depart} value={dateText(f.depart, f.tripType === 'round' ? f.ret : null)} placeholder={copy.datesPick} icon="calendar" invalid={invalid('depart') || invalid('ret')} onClick={() => setSheet('dates')} missingText={copy.missing} />
                <Field id={`${uid}-pax`} label={copy.passengers} value={`${fmt(paxTotal, locale)} ${paxTotal === 1 ? copy.passengerCountOne : copy.passengerCount}`} placeholder="" icon="person" onClick={() => setSheet('pax')} missingText={copy.missing} />
              </div>
            </>
          )}

          {state.service === 'hotels' && (
            <>
              <Field id={`${uid}-hcity`} label={copy.city} value={city ? `${city.name} · ${city.country}` : null} placeholder={copy.searchPlaceholder} icon="place" invalid={invalid('city')} onClick={() => setSheet('hotelCity')} missingText={copy.missing} />
              <div className={full ? 'grid gap-3 md:grid-cols-2' : 'grid gap-3'}>
                <Field id={`${uid}-hdates`} label={`${copy.checkIn} – ${copy.checkOut}`} value={h.checkIn ? `${dateText(h.checkIn, h.checkOut)}${nights ? ` · ${fmt(nights, locale)} ${nights === 1 ? copy.night : copy.nights}` : ''}` : null} placeholder={copy.datesPick} icon="calendar" invalid={invalid('checkIn') || invalid('checkOut')} onClick={() => setSheet('hotelDates')} missingText={copy.missing} />
                <Field id={`${uid}-guests`} label={copy.guests} value={`${fmt(h.guests.adults + h.guests.children, locale)} ${h.guests.adults + h.guests.children === 1 ? copy.guestUnitOne : copy.guestUnit} · ${fmt(h.rooms, locale)} ${h.rooms === 1 ? copy.roomUnitOne : copy.roomUnit}`} placeholder="" icon="person" onClick={() => setSheet('guests')} missingText={copy.missing} />
              </div>
            </>
          )}

          {state.service === 'esim' && (
            <>
              <Field id={`${uid}-country`} label={copy.country} value={country?.name ?? null} placeholder={copy.searchPlaceholder} icon="globe" invalid={invalid('country')} onClick={() => setSheet('country')} missingText={copy.missing} />
              <div role="group" aria-label={copy.days} className="rounded-chip border-2 border-line px-4 py-2">
                <p className="text-micro font-medium text-soft">{copy.days}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {[3, 7, 15, 30].map((d) => (
                    <button key={d} type="button" className="chip" aria-pressed={state.esim.days === d} onClick={() => dispatch({ type: 'esimDays', days: d })}>
                      {fmt(d, locale)} {copy.dayUnit}
                    </button>
                  ))}
                </div>
              </div>
              <a href={esimHref} className="flex min-h-12 items-center justify-between gap-2 rounded-chip bg-mint px-4 font-bold">
                <span className="inline-flex items-center gap-2">
                  <Icon name="smartphone" className="size-5" />
                  {copy.phoneCheck}
                </span>
                <Icon name="chevron" className="size-5" />
              </a>
            </>
          )}

          {tried && miss.length > 0 && (
            <p role="alert" className="text-small font-medium text-forest">
              <Icon name="info" className="me-1 inline size-4 align-[-3px]" />
              {copy.missing}
            </p>
          )}

          <button type="button" onClick={prepare} className="btn btn-forest btn-block text-lead font-bold">
            {copy.prepare}
            <Icon name="arrowForward" className="size-5" />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {card && (
            <motion.div
              key="card"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } }}
              exit={{ opacity: 0, transition: { duration: duration.fast } }}
              className="mt-5 space-y-3"
              aria-live="polite"
            >
              <TicketCard trip={summary()} printing />
              <div className="flex gap-2">
                <button type="button" onClick={() => setCard(false)} className="btn btn-outline">{copy.edit}</button>
                <button type="button" onClick={() => handoff()} className="btn btn-primary flex-1 font-bold">
                  {copy.cta}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {saved && !card && (
          <div className="mt-5 rounded-card bg-mint p-4">
            <p className="text-small font-bold">{copy.saved}</p>
            <div className="mt-2">
              <TicketCard trip={summary(saved)} compact />
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => { try { window.localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ } setSaved(null) }}>{copy.clear}</button>
              <button type="button" className="btn btn-forest btn-sm flex-1" onClick={() => { dispatch({ type: 'load', state: saved }); setSaved(null); setCard(true) }}>{copy.edit}</button>
              <button type="button" className="btn btn-primary btn-sm flex-1" onClick={() => handoff(saved)}>{copy.cta}</button>
            </div>
          </div>
        )}
      </div>

      <PlaceSheet open={sheet === 'dest'} onClose={() => setSheet(null)} title={copy.to} placeholder={copy.searchPlaceholder} noResults={copy.noResults} popularLabel={copy.popular} closeLabel={copy.close} places={places} selected={f.destination} onPick={(id) => { dispatch({ type: 'destination', id }); setSheet(null) }} />
      <PlaceSheet open={sheet === 'hotelCity'} onClose={() => setSheet(null)} title={copy.city} placeholder={copy.searchPlaceholder} noResults={copy.noResults} popularLabel={copy.popular} closeLabel={copy.close} places={places} selected={h.city} onPick={(id) => { dispatch({ type: 'hotelCity', id }); setSheet(null) }} />
      <PlaceSheet open={sheet === 'country'} onClose={() => setSheet(null)} title={copy.country} placeholder={copy.searchPlaceholder} noResults={copy.noResults} popularLabel={copy.popular} closeLabel={copy.close} places={countries} selected={state.esim.country} onPick={(id) => { dispatch({ type: 'esimCountry', id }); setSheet(null) }} />
      <DateSheet open={sheet === 'dates'} onClose={() => setSheet(null)} mode={f.tripType === 'round' ? 'range' : 'single'} start={f.depart} end={f.ret} locale={locale} labels={sheetDateLabels(copy.depart, copy.ret)} onConfirm={(a, b) => { dispatch({ type: 'dates', depart: a, ret: b }); setSheet(null) }} />
      <DateSheet open={sheet === 'hotelDates'} onClose={() => setSheet(null)} mode="range" start={h.checkIn} end={h.checkOut} locale={locale} labels={sheetDateLabels(copy.checkIn, copy.checkOut)} onConfirm={(a, b) => { dispatch({ type: 'hotelDates', checkIn: a, checkOut: b }); setSheet(null) }} />
      <CounterSheet
        open={sheet === 'pax'}
        onClose={() => setSheet(null)}
        title={copy.passengers}
        doneLabel={copy.done}
        closeLabel={copy.close}
        minusLabel={copy.minus}
        plusLabel={copy.plus}
        onChange={(key, delta) => dispatch({ type: 'pax', key: key as 'adults' | 'children' | 'infants', delta })}
        rows={[
          { key: 'adults', label: copy.adults, hint: copy.adultsHint, value: f.pax.adults, min: 1, max: LIMITS.seats - f.pax.children },
          { key: 'children', label: copy.children, hint: copy.childrenHint, value: f.pax.children, min: 0, max: LIMITS.seats - f.pax.adults },
          { key: 'infants', label: copy.infants, hint: copy.infantsHint, value: f.pax.infants, min: 0, max: f.pax.adults },
        ]}
      />
      <CounterSheet
        open={sheet === 'guests'}
        onClose={() => setSheet(null)}
        title={copy.guests}
        doneLabel={copy.done}
        closeLabel={copy.close}
        minusLabel={copy.minus}
        plusLabel={copy.plus}
        onChange={(key, delta) => (key === 'rooms' ? dispatch({ type: 'rooms', delta }) : dispatch({ type: 'guests', key: key as 'adults' | 'children', delta }))}
        rows={[
          { key: 'adults', label: copy.adults, hint: copy.adultsHint, value: h.guests.adults, min: Math.max(1, h.rooms), max: LIMITS.guestsPerRoom * h.rooms },
          { key: 'children', label: copy.children, hint: copy.childrenHint, value: h.guests.children, min: 0, max: LIMITS.guestsPerRoom * h.rooms - h.guests.adults },
          { key: 'rooms', label: copy.rooms, value: h.rooms, min: 1, max: LIMITS.rooms },
        ]}
      />
    </MotionConfig>
  )
}
