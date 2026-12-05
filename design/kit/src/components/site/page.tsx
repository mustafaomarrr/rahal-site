import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { site, type NavId } from "@/content/site"
import { usePrimaryOnScreen } from "@/lib/use-media"
import { Bidi } from "./bidi"
import { SiteFooter } from "./footer"
import { HandoffButton, useHandoffOpen } from "./handoff"
import { SiteHeader } from "./header"

/** Every board: header, the page, footer, and the phone sticky hand-off. */
export function PageShell({ page, current, children }: { page: string; current?: NavId; children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-2xl bg-background px-5 py-3 font-medium focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:ring-[3px] focus:ring-ring"
      >
        {site.skip}
      </a>
      <SiteHeader current={current} page={page} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <StickyCta page={page} />
    </>
  )
}

/**
 * Phone sticky bar (Klarna eSIM's pinned "See plans", REFERENCES §3): the hand-off within thumb reach.
 * It slides away while a main button is on screen, so there's never two hand-offs at once (DF-30).
 */
function StickyCta({ page }: { page: string }) {
  const primaryOnScreen = usePrimaryOnScreen()
  const sheetOpen = useHandoffOpen() // the bar steps aside while the hand-off sheet is up
  const hidden = primaryOnScreen || sheetOpen
  return (
    <div
      data-sticky
      inert={hidden || undefined}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t bg-background transition-transform duration-300 ease-out lg:hidden",
        hidden ? "translate-y-full" : "translate-y-0"
      )}
    >
      <div className="container flex items-center justify-between gap-3 py-3">
        <p className="text-sm leading-tight">
          <span className="block font-semibold">{site.sticky.name}</span>
          <span className="text-muted-foreground">
            <Bidi text={site.sticky.where} />
          </span>
        </p>
        <HandoffButton page={page} placement="sticky">
          {site.cta.open}
          <ArrowRight className="rtl:-scale-x-100" />
        </HandoffButton>
      </div>
    </div>
  )
}

type SectionProps = {
  id: string
  title?: string
  lead?: string
  /** "see all" style link beside the heading */
  action?: { label: string; href: string }
  /** default = white; muted = quiet fill; forest = brand surface (shadcn "dark") */
  tone?: "default" | "muted" | "forest"
  className?: string
  children: React.ReactNode
}

/** One section rhythm for every board: 56px on phones, 96px on desktop; one H2, an optional lead and link. */
export function Section({ id, title, lead, action, tone = "default", className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-title` : undefined}
      className={cn(
        "py-14 lg:py-24",
        tone === "muted" && "bg-muted",
        tone === "forest" && "dark bg-background text-foreground",
        className
      )}
    >
      <div className="container">
        {title && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 lg:mb-12">
            <div className="max-w-2xl">
              <h2 id={`${id}-title`} className="text-2xl font-semibold">
                <Bidi text={title} />
              </h2>
              {lead && (
                <p className="mt-2 text-base text-muted-foreground">
                  <Bidi text={lead} />
                </p>
              )}
            </div>
            {action && (
              <Button variant="link" className="px-0" asChild>
                <a href={action.href}>
                  <Bidi text={action.label} />
                  <ArrowRight className="rtl:-scale-x-100" />
                </a>
              </Button>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
