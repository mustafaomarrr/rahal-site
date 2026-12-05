import * as React from "react"
import { ArrowRight, ChevronRight, Copy } from "lucide-react"
import { cn } from "cn"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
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
  media,
}: {
  crumbs?: { label: string; href?: string }[]
  title: string
  lead: string
  action?: React.ReactNode
  secondary?: React.ReactNode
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
  /** h2 when the cards sit straight under the page's H1 (no section heading between). */
  level?: "h2" | "h3"
  className?: string
}) {
  const Heading = level
  return (
    <a
      href={href}
      onClick={
        onSelect
          ? (e) => {
              e.preventDefault()
              onSelect()
            }
          : undefined
      }
      className={cn("group block rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50", className)}
    >
      <Card className="h-full gap-0 py-0 transition-colors group-hover:bg-muted/60">
        <div aria-hidden>{media}</div>
        <CardHeader className={cn("gap-1", compact ? "px-3 py-3 lg:px-6 lg:py-4" : "py-4")}>
          <CardTitle className="flex items-center justify-between gap-2 text-lg font-semibold">
            <Heading>
              <Bidi text={title} />
            </Heading>
            <ChevronRight className="size-5 shrink-0 text-muted-foreground rtl:-scale-x-100" aria-hidden />
          </CardTitle>
          {text && (
            <CardDescription className={cn("text-base", compact && "line-clamp-2 lg:line-clamp-none")}>
              <Bidi text={text} />
            </CardDescription>
          )}
        </CardHeader>
      </Card>
    </a>
  )
}

export type Offer = {
  value: string
  terms: string
  codes: { code: string; who?: string }[]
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
            <div className="flex flex-col items-start">
              <bdi dir="ltr" className="w-fit text-base font-semibold">
                {c.code}
              </bdi>
              {c.who && (
                <span className="text-base text-muted-foreground">
                  <Bidi text={c.who} />
                </span>
              )}
            </div>
            {mode === "copy" ? (
              <Button variant="outline" onClick={() => rememberCode(c.code, offer.hint)}>
                <Copy />
                {copyLabel}
              </Button>
            ) : (
              <HandoffButton primary page={page} placement="offer_card" code={c.code} hint={offer.hint}>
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
export function Steps({ steps }: { steps: readonly (string | { title: string; text?: string })[] }) {
  return (
    <ol className={cn("grid gap-0 md:gap-8", steps.length === 2 && "md:grid-cols-2", steps.length === 3 && "md:grid-cols-3", steps.length >= 4 && "md:grid-cols-2 lg:grid-cols-4")}>
      {steps.map((s, i) => {
        const step = typeof s === "string" ? { title: s } : s
        return (
          <li key={step.title} className="flex items-baseline gap-4 border-t py-5 md:flex-col md:gap-2 md:py-6">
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
  )
}

/** Trust claims as system Items (a mark, a title, one line). Pattern: Wise "Protecting you" (REFERENCES §8). */
export function ClaimList({ items }: { items: { id: string; title: string; text: string; href?: string; media: React.ReactNode }[] }) {
  return (
    <div className={cn("grid gap-x-8 gap-y-2", items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3")}>
      {items.map((it) => {
        const inner = (
          <>
            <ItemMedia className="size-10">{it.media}</ItemMedia>
            <ItemContent>
              <ItemTitle className="text-base font-semibold">
                <Bidi text={it.title} />
              </ItemTitle>
              <ItemDescription className="line-clamp-none text-sm">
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
          <li key={l.src} className="flex h-10 items-center justify-center">
            <img src={l.src} alt={l.alt} className="size-9 object-contain" loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** FAQ. Source: shadcnblocks faq3 (heading, then a single-open accordion). Pattern: Booking/Airbnb FAQ (REFERENCES §10). */
export function Faq({ items, open = 0 }: { items: readonly { q: string; a: string }[]; open?: number | null }) {
  return (
    <Accordion type="single" collapsible defaultValue={open === null ? undefined : `q${open}`} className="w-full max-w-3xl">
      {items.map((it, i) => (
        <AccordionItem key={it.q} value={`q${i}`}>
          <AccordionTrigger className="text-base font-semibold hover:no-underline">
            <Bidi text={it.q} />
          </AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">
            <Bidi text={it.a} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

/* ---------- Closing band ---------- */

/**
 * The closing hand-off. Source: shadcnblocks cta10 (contained band: heading and text, actions inline on desktop).
 * On the forest surface, so the main button is the one volt fill on the page (DF-10). Revolut/Tabby pattern:
 * one button that names the destination app, the fallback stays secondary (REFERENCES §11).
 */
export function CtaBand({ page, title, text, label, noAppHref = "app.html" }: { page: string; title: string; text: string; label?: string; noAppHref?: string }) {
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
