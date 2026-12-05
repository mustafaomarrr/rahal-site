import * as React from "react"
import { ArrowRight, ChevronRight, Copy } from "lucide-react"
import { cn } from "cn"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import iata from "@live/brand/iata.svg"
import { site } from "@/content/site"
import { Bidi } from "./bidi"
import { HandoffButton, useHandoff } from "./handoff"

/*
 * Section building blocks shared by every board. Each one names the free shadcnblocks block it came from
 * (docs/design/SOURCES.md). Only two card styles exist on the whole site: the media card (photo on top)
 * and the plain card (no photo). Max three content text sizes per section: H2 (text-2xl), a title size, and
 * body (text-base) or small (text-sm). Control labels (buttons, tabs, fields) use the UI size and don't count.
 */

/* ---------- Heroes ---------- */

/**
 * Search hero (home, flights, hotels). Source: shadcnblocks hero7 (centred stack), re-aligned to the start.
 * Structure: Booking.com home: the brand band carries the headline, the search card sits on it.
 */
export function SearchHero({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby="hero-title" className="dark bg-background pt-6 pb-8 text-foreground lg:pt-14 lg:pb-14">
      <div className="container flex flex-col gap-5 lg:gap-8">
        <div className="flex max-w-3xl flex-col gap-1">
          <h1 id="hero-title" className="text-4xl font-semibold">
            <Bidi text={title} />
          </h1>
          <p className="text-lg text-balance text-muted-foreground">
            <Bidi text={lead} />
          </p>
        </div>
        {children}
        {/* Proof where the decision is made (critique): a phone tap with nothing picked leaves without the sheet's
            trust line, so the live IATA / SuperQi line sits under the search. */}
        <p className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="light inline-flex rounded-md bg-background p-1">
            <img src={iata} alt="" className="h-5 w-auto" />
          </span>
          <span>
            <Bidi text={site.footer.iata} /> · <Bidi text={site.footer.superqi} />
          </span>
        </p>
      </div>
    </section>
  )
}

/** Inner-page breadcrumb (system Breadcrumb; the separator flips in RTL). */
export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <Breadcrumb aria-label={site.crumbs.label}>
      <BreadcrumbList>
        {items.map((it, i) => (
          <React.Fragment key={it.label}>
            {i > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {it.href ? (
                <BreadcrumbLink href={it.href}>
                  <Bidi text={it.label} />
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>
                  <Bidi text={it.label} />
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

/**
 * Inner-page hero. Source: shadcnblocks hero1 (two columns: text, then media), with no badge and one action.
 * Busy test (brief §6): one headline, one supporting line, one main action, at most one secondary element.
 */
export function PageHero({
  crumbs,
  title,
  lead,
  action,
  secondary,
  below,
  media,
}: {
  crumbs?: { label: string; href?: string }[]
  title: string
  lead: string
  action?: React.ReactNode
  secondary?: React.ReactNode
  /** A short answer under the action (eSIM: "your Iraqi number keeps working"). */
  below?: React.ReactNode
  media?: React.ReactNode
}) {
  return (
    <section aria-labelledby="hero-title" className="pt-2 pb-4 lg:pt-6 lg:pb-8">
      <div className="container">
        {crumbs && <Crumbs items={crumbs} />}
        <div className={cn("mt-4 grid items-center gap-8 lg:mt-8 lg:gap-16", media && "lg:grid-cols-2")}>
          <div className="flex flex-col items-start gap-5">
            <div className="flex flex-col gap-2">
              <h1 id="hero-title" className="text-4xl font-semibold">
                <Bidi text={title} />
              </h1>
              <p className="max-w-xl text-lg text-balance text-muted-foreground">
                <Bidi text={lead} />
              </p>
            </div>
            {(action || secondary) && (
              <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center">
                {action}
                {secondary}
              </div>
            )}
            {below}
          </div>
          {media}
        </div>
      </div>
    </section>
  )
}

/* ---------- Cards (the two styles) ---------- */

/**
 * Card style 1, the media card. Source: shadcnblocks feature72 (photo on top, title, muted text, whole card links).
 * Pattern: Booking/Klarna destination and product cards (REFERENCES §2, §6).
 */
export function MediaCard({
  href,
  media,
  title,
  text,
  onSelect,
  compact = false,
  layout = "stack",
  level = "h3",
  className,
}: {
  href: string
  media: React.ReactNode
  title: string
  text?: string
  /** In-page action instead of navigation (e.g. a destination card filling the planner). */
  onSelect?: () => void
  /** Two cards per row on phones: the line is clamped to two lines. */
  compact?: boolean
  /**
   * "row" (UX pass): on phones the photo sits beside the text as a square thumbnail, so a short list of services
   * fits on one screen; from 768px it is the normal card. "stack" is the card at every size.
   */
  layout?: "stack" | "row"
  /** h2 when the cards sit straight under the page's H1 (no section heading between). */
  level?: "h2" | "h3"
  className?: string
}) {
  const Heading = level
  const row = layout === "row"
  // press feedback (V2's press.card 0.98, MERGE-PLAN §2)
  const frame = cn(
    "group block w-full rounded-2xl text-start outline-none transition-transform duration-120 ease-out focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98]",
    className
  )
  const card = (
      <Card className={cn("h-full gap-0 py-0 transition-colors group-hover:bg-muted/60", row && "max-md:flex-row max-md:items-center")}>
        <div
          aria-hidden
          className={cn(row && "max-md:m-3 max-md:size-24 max-md:shrink-0 max-md:overflow-hidden max-md:rounded-xl max-md:[&>div]:h-full max-md:[&>div]:pb-0!")}
        >
          {media}
        </div>
        <CardHeader className={cn("gap-1", compact ? "px-3 py-3 lg:px-6 lg:py-4" : "py-4", row && "max-md:flex-1 max-md:py-3 max-md:ps-1 max-md:pe-4")}>
          <CardTitle className="flex items-center justify-between gap-2 text-lg font-semibold">
            <Heading>
              <Bidi text={title} />
            </Heading>
            {!onSelect && <ChevronRight className="size-5 shrink-0 text-muted-foreground rtl:-scale-x-100" aria-hidden />}
          </CardTitle>
          {text && (
            <CardDescription className={cn("text-base", compact && "line-clamp-3 lg:line-clamp-none")}>
              <Bidi text={text} />
            </CardDescription>
          )}
        </CardHeader>
      </Card>
  )
  // An in-page action (a destination card filling the search) is a button: no link to announce, nothing to open in a
  // new tab, no navigation chevron (critique).
  return onSelect ? (
    <button type="button" onClick={onSelect} className={frame}>
      {card}
    </button>
  ) : (
    <a href={href} className={frame}>
      {card}
    </a>
  )
}

export type Offer = {
  value: string
  terms: string
  codes: { code: string; who?: string; hint?: string }[]
  hint: string
  ends: string
}

/**
 * Card style 2, the plain card, as an offer. Source: shadcnblocks feature3 (shadcn Card grid), without the image.
 * Structure: Booking.com "Offers" card: the value first, the conditions, the action, the terms (REFERENCES §7).
 * mode "copy" = a utility (home, DF-36); mode "handoff" = copies the code and opens the hand-off (offers page).
 * In "handoff" mode the buttons are the page's main action (a list of parallel ones), so they hide the sticky bar.
 */
export function OfferCard({ offer, mode, page, copyLabel, handoffLabel }: { offer: Offer; mode: "copy" | "handoff"; page: string; copyLabel: string; handoffLabel?: string }) {
  const { rememberCode } = useHandoff()
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">
          <h3>{offer.value}</h3>
        </CardTitle>
        <CardDescription className="text-base">{offer.terms}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col divide-y">
        {offer.codes.map((c) => (
          <div key={c.code} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0">
            {/* Who the code is for leads; the code follows (critique: the deciding fact was the weakest text). */}
            <div className="flex flex-col items-start">
              {c.who && (
                <span className="text-base font-semibold">
                  <Bidi text={c.who} />
                </span>
              )}
              <bdi dir="ltr" className={cn("w-fit text-base", c.who ? "text-muted-foreground" : "font-semibold")}>
                {c.code}
              </bdi>
            </div>
            {mode === "copy" ? (
              <Button variant="outline" onClick={() => rememberCode(c.code, c.hint ?? offer.hint)}>
                <Copy />
                {copyLabel}
              </Button>
            ) : (
              <HandoffButton primary page={page} placement="offer_card" code={c.code} hint={c.hint ?? offer.hint}>
                <Copy />
                {handoffLabel}
              </HandoffButton>
            )}
          </div>
        ))}
      </CardContent>
      <CardFooter className="mt-auto text-base text-muted-foreground">{offer.ends}</CardFooter>
    </Card>
  )
}

/* ---------- Lists ---------- */

/**
 * Numbered steps. Source: shadcnblocks process1 (numbered rows with a top border), without the
 * sticky heading, the asterisk and the orange. Steps run right to left in RTL.
 */
export function Steps({ steps, next, twoUp = false }: { steps: readonly (string | { title: string; text?: string })[]; next?: { label: string; href: string }; twoUp?: boolean }) {
  return (
    <>
    <ol className={cn("grid gap-0 md:gap-8", steps.length === 2 && "md:grid-cols-2", steps.length === 3 && "md:grid-cols-3", steps.length >= 4 && (twoUp ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-4"))}>
      {steps.map((s, i) => {
        const step = typeof s === "string" ? { title: s } : s
        return (
          <li key={step.title} className="flex items-baseline gap-4 border-t py-5 md:flex-col md:items-start md:gap-2 md:py-6">
            <span className="w-6 shrink-0 text-xl font-semibold" aria-hidden>
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              {step.text ? (
                <h3 className="text-xl font-semibold">
                  <Bidi text={step.title} />
                </h3>
              ) : (
                <p className="text-xl font-medium">
                  <Bidi text={step.title} />
                </p>
              )}
              {step.text && (
                <p className="text-base text-muted-foreground">
                  <Bidi text={step.text} />
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
    {/* The customer's next question after the steps (UX pass: "what should they see next"), under the answer. */}
    {next && (
      <Button variant="link" className="mt-2 px-0" asChild>
        <a href={next.href}>
          <Bidi text={next.label} />
          <ArrowRight className="rtl:-scale-x-100" />
        </a>
      </Button>
    )}
    </>
  )
}

/** Trust claims as system Items (a mark, a title, one line). Pattern: Wise "Protecting you" (REFERENCES §8). */
export function ClaimList({ items }: { items: { id: string; title: string; text: string; href?: string; media: React.ReactNode }[] }) {
  return (
    <div className={cn("grid gap-x-8 gap-y-2", items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3")}>
      {items.map((it) => {
        const inner = (
          <>
            <ItemMedia className="size-12">{it.media}</ItemMedia>
            <ItemContent>
              <ItemTitle className="text-lg font-semibold">
                <Bidi text={it.title} />
              </ItemTitle>
              <ItemDescription className="line-clamp-none text-base">
                <Bidi text={it.text} />
              </ItemDescription>
            </ItemContent>
            {it.href && <ChevronRight className="size-5 shrink-0 text-muted-foreground rtl:-scale-x-100" aria-hidden />}
          </>
        )
        return it.href ? (
          <Item key={it.id} className="px-0" asChild>
            <a href={it.href}>{inner}</a>
          </Item>
        ) : (
          <Item key={it.id} className="px-0">
            {inner}
          </Item>
        )
      })}
    </div>
  )
}

/** Partner logos. Source: shadcnblocks logos8 (a heading over one wrapping row). Real logos only. */
export function LogoRow({ title, logos }: { title: string; logos: { src: string; alt: string }[] }) {
  return (
    <div className="mt-10 flex flex-col items-center gap-6 text-center">
      <h3 className="text-base font-semibold text-muted-foreground">{title}</h3>
      <ul className="grid w-full max-w-md grid-cols-4 items-center gap-x-4 gap-y-5 lg:flex lg:max-w-none lg:justify-center lg:gap-x-10">
        {logos.map((l) => (
          <li key={l.src} className="flex h-12 items-center justify-center">
            <img src={l.src} alt={l.alt} className="size-12 object-contain" loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  )
}

type FaqItem = { q: string; a: string; id?: string; links?: readonly { label: string; href: string }[] }
type FaqHelp = { text: string; contact: { label: string; href: string } }

/**
 * FAQ. Source: shadcnblocks faq3 (heading, then an accordion). Pattern: Booking/Airbnb FAQ (REFERENCES §10).
 * - An answer can end in real actions (a number to call, WhatsApp) as 48px buttons, not text to copy (critique).
 * - `multiple`: related answers can stay open together (payments: cancellation and fees).
 * - After the answers, a person (critique; the eSIM page's live pattern). `help={false}` where contact follows anyway.
 */
export function Faq({
  items,
  open = 0,
  multiple = false,
  help = site.faqHelp,
}: {
  items: readonly FaqItem[]
  open?: number | null
  multiple?: boolean
  help?: FaqHelp | false
}) {
  const first = open === null ? undefined : `q${open}`
  const list = items.map((it, i) => (
    <AccordionItem key={it.q} value={`q${i}`} id={it.id} className="scroll-mt-20">
      <AccordionTrigger className="text-base font-semibold hover:no-underline">
        <Bidi text={it.q} />
      </AccordionTrigger>
      <AccordionContent className="text-base text-muted-foreground">
        <Bidi text={it.a} />
        {it.links && (
          <span className="mt-3 flex flex-wrap gap-2">
            {it.links.map((l) => (
              <Button key={l.href} variant="outline" asChild>
                <a href={l.href}>
                  <Bidi text={l.label} />
                </a>
              </Button>
            ))}
          </span>
        )}
      </AccordionContent>
    </AccordionItem>
  ))
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      {multiple ? (
        <Accordion type="multiple" defaultValue={first ? [first] : []} className="w-full">
          {list}
        </Accordion>
      ) : (
        <Accordion type="single" collapsible defaultValue={first} className="w-full">
          {list}
        </Accordion>
      )}
      {help && (
        <div className="flex flex-wrap items-center gap-x-3">
          <p className="text-base text-muted-foreground">
            <Bidi text={help.text} />
          </p>
          <Button variant="link" className="px-0" asChild>
            <a href={help.contact.href}>
              <Bidi text={help.contact.label} />
              <ArrowRight className="rtl:-scale-x-100" />
            </a>
          </Button>
        </div>
      )}
    </div>
  )
}

/* ---------- Closing band ---------- */

/**
 * The closing hand-off. Source: shadcnblocks cta10 (contained band: heading and text, actions inline on desktop).
 * On the forest surface, so the main button is the one volt fill on the page (DF-10). Revolut/Tabby pattern:
 * one button that names the destination app, the fallback stays secondary (REFERENCES §11).
 */
export function CtaBand({ page, title, text, label, noAppHref = "app.html#no-superqi" }: { page: string; title: string; text: string; label?: string; noAppHref?: string }) {
  return (
    <section aria-labelledby="band-title" className="py-14 lg:py-24">
      <div className="container">
        <div className="dark flex flex-col gap-8 rounded-3xl bg-background p-6 text-foreground md:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 id="band-title" className="text-2xl font-semibold">
              <Bidi text={title} />
            </h2>
            <p className="text-base text-muted-foreground">
              <Bidi text={text} />
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <HandoffButton primary page={page} placement="app_band" size="lg">
              {label ?? site.cta.open}
              <ArrowRight className="rtl:-scale-x-100" />
            </HandoffButton>
            <Button variant="ghost" size="lg" asChild>
              <a href={noAppHref}>
                <Bidi text={site.cta.noApp} />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
