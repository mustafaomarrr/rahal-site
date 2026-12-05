import * as React from "react"
import type { DateRange } from "react-day-picker"
import { ar } from "react-day-picker/locale"
import { ArrowRight, BedDouble, CalendarDays, Info, MapPin, Minus, PlaneLanding, PlaneTakeoff, Plus, Smartphone, Users, X } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Card } from "@/components/ui/card"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { planner as t, site } from "@/content/site"
import { dateRange, IRAQI_AIRPORTS, PLACES, score, shortDate, toISO, type Place } from "@/lib/engine"
import { flash } from "@/lib/motion"
import { DESKTOP, useMediaQuery } from "@/lib/use-media"
import { Bidi, plain } from "./bidi"
import { HandoffButton } from "./handoff"

/**
 * The planner (hero search). Structure: Booking.com's home on phones (service tabs in the brand band, then the
 * search card: one field per row, one full-width button), KAYAK/Expedia's single bar on desktop. Every part is a
 * system component; pickers follow shadcn's responsive pattern (Popover on desktop, Drawer on phones).
 * The mini-app reads no parameters (Q3), so the button says what it does, «افتح رحّال بالتطبيق», and the sheet
 * carries the picks as text. `compact` (home) keeps three fields on the card: the origin and the trip type move
 * into the pickers they belong to (critique round, AS-15).
 */
type Service = "flights" | "hotels" | "esim"

const iraqMonth = new Intl.DateTimeFormat("ar-IQ-u-nu-latn-ca-gregory", { month: "long", year: "numeric" })
const iraqWeekday = new Intl.DateTimeFormat("ar-IQ-u-nu-latn-ca-gregory", { weekday: "narrow" })

/** Iraqi cities as hotel destinations (the engine's airports; the hotels H1 names Najaf). */
const IRAQI_CITIES: Place[] = IRAQI_AIRPORTS.map((a) => ({ id: `iq-${a.id.toLowerCase()}`, iata: a.iata, name: { ...a.name }, cc: "IQ" }))
const ALL_PLACES = [...IRAQI_CITIES, ...PLACES]

/** Cards elsewhere on the page can fill the destination: pickDestination("istanbul"). */
const PICK = "rahal:destination"
export const pickDestination = (id: string) => window.dispatchEvent(new CustomEvent(PICK, { detail: id }))

function arabicCount(n: number, forms: readonly string[]) {
  // forms: [one, two, few (3–10), many (11+)]
  if (n === 1) return forms[0]
  if (n === 2) return forms[1]
  return `${n} ${n <= 10 ? forms[2] : forms[3]}`
}

/** A field that opens a picker: Popover on desktop, Drawer on phones (shadcn responsive pattern). */
function PickerField({
  icon: Icon,
  label,
  value,
  hint,
  placeholder,
  title,
  children,
  open,
  onOpenChange,
  dest = false,
  className,
}: {
  icon: typeof MapPin
  label: string
  value?: string
  /** A quiet second line under the value (home: the origin, once a destination is set). */
  hint?: string
  placeholder?: string
  title: string
  children: React.ReactNode
  open: boolean
  onOpenChange: (v: boolean) => void
  /** The destination field: a destination card fills it, and it shows the change once (MERGE-PLAN §2). */
  dest?: boolean
  className?: string
}) {
  const desktop = useMediaQuery(DESKTOP)
  const ref = React.useRef<HTMLButtonElement>(null)
  // Desktop pickers open below the field: make room first, so a calendar never opens above the screen.
  const change = (v: boolean) => {
    if (v && desktop && ref.current) {
      const room = window.innerHeight - ref.current.getBoundingClientRect().bottom
      if (room < 480) window.scrollBy({ top: 480 - room, behavior: "instant" as ScrollBehavior })
    }
    onOpenChange(v)
  }
  const trigger = (
    <Button
      ref={ref}
      variant="outline"
      data-dest={dest || undefined}
      className={cn("h-auto min-h-16 w-full justify-start gap-3 rounded-3xl px-4 py-2 text-start font-normal", className)}
      aria-label={`${plain(label)}: ${plain(value ?? placeholder ?? "")}${hint ? `، ${plain(hint)}` : ""}`}
    >
      <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
      <span className="flex min-w-0 flex-col">
        <span className="text-sm text-muted-foreground">
          <Bidi text={label} />
        </span>
        <span className={cn("line-clamp-2 text-base text-balance", !value && "text-muted-foreground")}>
          <Bidi text={value ?? placeholder ?? ""} />
        </span>
        {hint && (
          <span className="text-sm text-muted-foreground">
            <Bidi text={hint} />
          </span>
        )}
      </span>
    </Button>
  )
  if (desktop) {
    return (
      <Popover open={open} onOpenChange={change}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent align="start" side="bottom" collisionPadding={16} className="w-auto min-w-80 p-2">
          {children}
        </PopoverContent>
      </Popover>
    )
  }
  return (
    <Drawer open={open} onOpenChange={change} autoFocus>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="flex-row items-center justify-between gap-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-start">
          <DrawerTitle className="text-xl font-semibold">
            <Bidi text={title} />
          </DrawerTitle>
          <DrawerClose asChild>
            <Button variant="ghost" size="icon" aria-label={site.handoff.close}>
              <X />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="overflow-y-auto px-4 pb-4">{children}</div>
      </DrawerContent>
    </Drawer>
  )
}

function PlaceList({ onPick, pool = PLACES, countriesOnly = false, before }: { onPick: (p: Place) => void; pool?: Place[]; countriesOnly?: boolean; before?: React.ReactNode }) {
  const [query, setQuery] = React.useState("")
  const country = (p: Place) => new Intl.DisplayNames(["ar"], { type: "region" }).of(p.cc) ?? p.cc
  const list = countriesOnly ? pool.filter((p, i, all) => all.findIndex((q) => q.cc === p.cc) === i) : pool
  const label = (p: Place) => (countriesOnly ? country(p) : p.name.ar)
  const results = query
    ? list
        .map((p) => ({ p, s: score(query, [p.name.ar, p.name.en, p.iata, country(p)]) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, 8)
        .map((r) => r.p)
    : list.filter((p) => p.popular).slice(0, 8)
  return (
    <div className="flex flex-col gap-3">
      {before}
      <Command shouldFilter={false} className="bg-transparent">
        <CommandInput value={query} onValueChange={setQuery} placeholder={t.to.placeholder} />
        {/* A fixed height: the box doesn't jump under the thumb while results filter. */}
        <CommandList className="h-80 max-h-80">
          <CommandEmpty>{t.to.empty}</CommandEmpty>
          <CommandGroup heading={query ? undefined : t.to.popular}>
            {results.map((p) => (
              <CommandItem key={p.id} value={p.id} onSelect={() => onPick(p)} className="min-h-12">
                <MapPin className="text-muted-foreground" aria-hidden />
                <span className="flex-1">{label(p)}</span>
                {!countriesOnly && (
                  <span className="text-xs text-muted-foreground" dir="ltr">
                    {p.iata}
                  </span>
                )}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  )
}

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-6 p-2">
      <span className="text-base">{label}</span>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label={t.minus} disabled={value <= min} onClick={() => onChange(value - 1)}>
          <Minus />
        </Button>
        <span className="flex min-w-12 items-center justify-center border-y text-base" aria-live="polite">
          {value}
        </span>
        <Button variant="outline" size="icon" aria-label={t.plus} disabled={value >= max} onClick={() => onChange(value + 1)}>
          <Plus />
        </Button>
      </ButtonGroup>
    </div>
  )
}

function DatePicker({ round, range, onRange, date, onDate }: { round: boolean; range?: DateRange; onRange: (r?: DateRange) => void; date?: Date; onDate: (d?: Date) => void }) {
  const common = {
    dir: "rtl" as const,
    locale: ar, // Arabic labels for screen readers; the captions use Iraqi month names
    numerals: "latn" as const,
    weekStartsOn: 6 as const,
    numberOfMonths: 1,
    disabled: { before: new Date() },
    formatters: { formatCaption: (d: Date) => iraqMonth.format(d), formatWeekdayName: (d: Date) => iraqWeekday.format(d) },
    className: "mx-auto",
  }
  return round ? <Calendar mode="range" selected={range} onSelect={onRange} {...common} /> : <Calendar mode="single" selected={date} onSelect={onDate} {...common} />
}

export function Planner({
  page,
  defaultService = "flights",
  services = ["flights", "hotels", "esim"],
  compact = false,
}: {
  page: string
  defaultService?: Service
  services?: Service[]
  /** Home: three fields on the card; the origin and the trip type sit inside the pickers. */
  compact?: boolean
}) {
  const [service, setService] = React.useState<Service>(defaultService)
  const [round, setRound] = React.useState(true)
  const [origin, setOrigin] = React.useState<string>("BGW")
  const [dest, setDest] = React.useState<Place | null>(null)
  const [range, setRange] = React.useState<DateRange | undefined>()
  const [date, setDate] = React.useState<Date | undefined>()
  const [pax, setPax] = React.useState(1)
  const [guests, setGuests] = React.useState(2)
  const [days, setDays] = React.useState(7)
  const [openField, setOpenField] = React.useState<string | null>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const field = (id: string) => ({ open: openField === id, onOpenChange: (v: boolean) => setOpenField(v ? id : null) })

  // A destination card on the page fills «لوين» / «المدينة», then brings the planner and its button into view.
  React.useEffect(() => {
    const onPick = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      const place = ALL_PLACES.find((p) => p.id === id)
      if (!place) return
      setDest(place)
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      root.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" })
      root.current?.querySelector<HTMLElement>("[data-cta]")?.focus({ preventScroll: true })
      // Orientation (UX pass): the page jumped up, so the field that changed says so once.
      flash(root.current?.querySelector<HTMLElement>("[data-dest]") ?? null)
    }
    window.addEventListener(PICK, onPick)
    return () => window.removeEventListener(PICK, onPick)
  }, [])

  // V2's sliding pill (Segmented.tsx, MERGE-PLAN §2): one indicator moves to the chosen service. The tabs are equal
  // width, so only its position animates (transform, 320ms, ease-in-out: it moves between two places).
  const list = React.useRef<HTMLDivElement>(null)
  const [pill, setPill] = React.useState<{ x: number; w: number; ready: boolean } | null>(null)
  React.useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    const place = () => {
      const on = el.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
      if (on) setPill((p) => ({ x: on.offsetLeft, w: on.offsetWidth, ready: p !== null }))
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(el)
    return () => ro.disconnect()
  }, [service])
  // The panel fades in only after a switch, never on page load (the first screen doesn't wait).
  const [switched, setSwitched] = React.useState(false)
  const fade = switched ? "animate-in fade-in duration-200 ease-out" : undefined

  const airport = IRAQI_AIRPORTS.find((a) => a.id === origin) ?? IRAQI_AIRPORTS[0]
  const iso = (d?: Date) => (d ? toISO(d) : "")
  const ranged = round || service === "hotels"
  const datesValue = ranged
    ? range?.from && range?.to
      ? dateRange(iso(range.from), iso(range.to), "ar")
      : undefined
    : date
      ? shortDate(iso(date), "ar")
      : undefined
  const paxValue = pax === 1 ? t.pax.one : `${pax} ${t.pax.many}`
  const guestsValue = arabicCount(guests, t.guests.forms)
  const daysValue = arabicCount(days, t.days.unit)
  const countryName = (p: Place) => new Intl.DisplayNames(["ar"], { type: "region" }).of(p.cc) ?? p.cc

  /** What the sheet shows. Empty until the visitor picked a place or dates: defaults aren't "what you prepared". */
  const summary = () => {
    if (!dest && !datesValue) return ""
    const parts: string[] = []
    if (service === "flights") {
      parts.push(round ? t.trip.round : t.trip.oneway, `${airport.name.ar} {${airport.iata}}`)
      if (dest) parts.push(`${dest.name.ar} {${dest.iata}}`)
      if (datesValue) parts.push(datesValue)
      parts.push(paxValue)
    } else if (service === "hotels") {
      if (dest) parts.push(dest.name.ar)
      if (datesValue) parts.push(datesValue)
      parts.push(guestsValue)
    } else {
      if (dest) parts.push(countryName(dest))
      parts.push(daysValue)
    }
    return parts.join(" · ")
  }

  // Switching one-way ↔ return keeps the date the visitor already chose.
  const setTrip = (v: string) => {
    if (!v) return
    if (v === "oneway") setDate(range?.from ?? date)
    else if (!range?.from && date) setRange({ from: date, to: undefined })
    setRound(v === "round")
  }
  const tripToggle = (
    <ToggleGroup type="single" variant="outline" value={round ? "round" : "oneway"} onValueChange={setTrip} aria-label={t.trip.label} className="self-start">
      <ToggleGroupItem value="round">{t.trip.round}</ToggleGroupItem>
      <ToggleGroupItem value="oneway">{t.trip.oneway}</ToggleGroupItem>
    </ToggleGroup>
  )
  const originToggle = (
    <div className="flex flex-col gap-2">
      <span className="text-sm text-muted-foreground">{t.from.label}</span>
      <ToggleGroup type="single" variant="outline" value={origin} onValueChange={(v) => v && setOrigin(v)} aria-label={t.from.label} className="flex-wrap justify-start" spacing={2}>
        {IRAQI_AIRPORTS.map((a) => (
          <ToggleGroupItem key={a.id} value={a.id}>
            {a.name.ar}
            <span className="text-xs text-muted-foreground" dir="ltr">
              {a.iata}
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )

  const done = (
    <Button className="mt-2 w-full" onClick={() => setOpenField(null)}>
      {t.dates.done}
    </Button>
  )
  const datesField = (
    <PickerField icon={CalendarDays} label={t.dates.label} value={datesValue} placeholder={t.dates.placeholder} title={t.dates.label} {...field("dates")}>
      {compact && service === "flights" && <div className="mb-2 flex justify-center">{tripToggle}</div>}
      <DatePicker round={ranged} range={range} onRange={setRange} date={date} onDate={setDate} />
      {done}
    </PickerField>
  )
  const panelTab = services.length > 1 ? undefined : -1 // one service: no tab list, so the panel isn't a tab stop

  return (
    <Tabs
      ref={root}
      value={service}
      onValueChange={(v) => (setService(v as Service), setSwitched(true))}
      className="gap-3 lg:gap-4"
      aria-label={t.label}
      role="region"
    >
      {services.length > 1 && (
        <TabsList
          ref={list}
          onPointerDown={() => list.current?.setAttribute("data-pointer", "")}
          onKeyDown={() => list.current?.removeAttribute("data-pointer")}
          className="relative grid w-full grid-cols-3 lg:w-[24rem]"
        >
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-[3px] rounded-xl border border-input bg-input/30",
              pill?.ready && "transition-transform duration-320 ease-in-out"
            )}
            style={pill ? { left: 0, width: pill.w, transform: `translateX(${pill.x}px)` } : { opacity: 0 }}
          />
          {t.tabs
            .filter((tab) => services.includes(tab.id as Service))
            .map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="z-10 text-base focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground group-data-pointer/tabs-list:focus-visible:outline-none dark:data-active:border-transparent dark:data-active:bg-transparent"
              >
                {tab.id === "flights" ? <PlaneTakeoff /> : tab.id === "hotels" ? <BedDouble /> : <Smartphone />}
                <Bidi text={tab.label} />
              </TabsTrigger>
            ))}
        </TabsList>
      )}
      <Card className="light gap-4 p-4 ring-0 lg:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-2">
          <div className="lg:min-w-0 lg:flex-1">
            <TabsContent value="flights" tabIndex={panelTab} className={cn("flex flex-col gap-3", fade)}>
              {!compact && tripToggle}
              <div className={cn("grid grid-cols-2 gap-2", compact ? "lg:grid-cols-[1.4fr_1.1fr_0.9fr]" : "lg:grid-cols-[1fr_1fr_1.1fr_0.9fr]")}>
                {!compact && (
                  <PickerField icon={PlaneTakeoff} label={t.from.label} value={`${airport.name.ar} {${airport.iata}}`} title={t.from.pick} className="col-span-2 lg:col-span-1" {...field("from")}>
                    <Command className="bg-transparent">
                      <CommandList>
                        <CommandGroup>
                          {IRAQI_AIRPORTS.map((a) => (
                            <CommandItem key={a.id} value={a.id} onSelect={() => (setOrigin(a.id), setOpenField(null))} className="min-h-12" data-checked={a.id === origin || undefined}>
                              <PlaneTakeoff className="text-muted-foreground" aria-hidden />
                              <span className="flex-1">{a.name.ar}</span>
                              <span className="text-xs text-muted-foreground" dir="ltr">
                                {a.iata}
                              </span>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PickerField>
                )}
                <PickerField
                  icon={PlaneLanding}
                  label={t.to.label}
                  value={dest ? `${dest.name.ar} {${dest.iata}}` : undefined}
                  hint={compact ? `${t.from.short} ${airport.name.ar} {${airport.iata}}` : undefined}
                  placeholder={t.to.placeholder}
                  title={t.to.label}
                  dest
                  className="col-span-2 lg:col-span-1"
                  {...field("to")}
                >
                  <PlaceList before={compact ? originToggle : undefined} onPick={(p) => (setDest(p), setOpenField(null))} />
                </PickerField>
                {datesField}
                <PickerField icon={Users} label={t.pax.label} value={paxValue} title={t.pax.label} {...field("pax")}>
                  <Stepper label={t.pax.adults} value={pax} min={1} max={9} onChange={setPax} />
                  {done}
                </PickerField>
              </div>
            </TabsContent>

            <TabsContent value="hotels" tabIndex={panelTab} className={cn("grid grid-cols-2 gap-2 lg:grid-cols-[1.4fr_1fr_1fr]", fade)}>
              <PickerField icon={MapPin} label={t.city.label} value={dest?.name.ar} placeholder={t.to.placeholder} title={t.city.label} className="col-span-2 lg:col-span-1" dest {...field("city")}>
                <PlaceList pool={ALL_PLACES} onPick={(p) => (setDest(p), setOpenField(null))} />
              </PickerField>
              {datesField}
              <PickerField icon={Users} label={t.guests.label} value={guestsValue} title={t.guests.label} {...field("guests")}>
                <Stepper label={t.guests.label} value={guests} min={1} max={9} onChange={setGuests} />
                {done}
              </PickerField>
            </TabsContent>

            <TabsContent value="esim" tabIndex={panelTab} className={fade}>
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-[2fr_1fr]">
                <PickerField icon={MapPin} label={t.country.label} value={dest ? countryName(dest) : undefined} placeholder={t.to.placeholder} title={t.country.label} className="col-span-2 lg:col-span-1" dest {...field("country")}>
                  <PlaceList countriesOnly onPick={(p) => (setDest(p), setOpenField(null))} />
                </PickerField>
                <PickerField icon={CalendarDays} label={t.days.label} value={daysValue} title={t.days.label} className="col-span-2 lg:col-span-1" {...field("days")}>
                  <Stepper label={t.days.label} value={days} min={1} max={30} onChange={setDays} />
                  {done}
                </PickerField>
              </div>
            </TabsContent>
          </div>
          <HandoffButton primary page={page} placement="planner" trip={summary} size="lg" className="w-full lg:h-16 lg:w-64">
            {site.cta.open}
            <ArrowRight className="rtl:-scale-x-100" />
          </HandoffButton>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Info className="size-4" aria-hidden />
            <Bidi text={site.priceNote} />
          </p>
          {service === "esim" && (
            <Button variant="link" className="px-0" asChild>
              <a href="esim.html#check">
                <Bidi text={t.esimCheck} />
              </a>
            </Button>
          )}
        </div>
      </Card>
    </Tabs>
  )
}
