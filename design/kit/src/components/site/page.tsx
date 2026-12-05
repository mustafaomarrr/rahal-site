import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { site, type NavId } from "@/content/site"
import { useReveal } from "@/lib/motion"
import { usePrimaryOnScreen } from "@/lib/use-media"
import { Bidi } from "./bidi"
import { SiteFooter } from "./footer"
import { HandoffButton, useHandoffOpen } from "./handoff"
import { SiteHeader } from "./header"

/** Every board: header, the page, footer, and the phone sticky hand-off. */
export function PageShell({ page, current, children }: { page: string; current?: NavId; children: React.ReactNode }) {
  // The board renders after the browser's own jump to #section, so a link like help.html#contact landed at the top
  // (critique). Once the page is on screen, go to the named section. (The site renders on the server: no gap there.)
  React.useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }))
    return () => cancelAnimationFrame(frame)
  }, [])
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
        "fixed inset-x-0 bottom-0 z-30 border-t bg-background transition-transform ease-out lg:hidden",
        // exits run faster than entries (MERGE-PLAN §1): 200ms away, 320ms back
        hidden ? "translate-y-full duration-200" : "translate-y-0 duration-320"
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
  /** Keep the heading for screen readers and the outline, but not on screen (it would repeat the H1 just above). */
  hideTitle?: boolean
  /**
   * "split" (desktop only, critique): the heading block on one side, the content on the other, as Klarna's FAQ does,
   * so a narrow column doesn't leave half the page empty. Phones stack as usual.
   */
  layout?: "stack" | "split"
  /** Desktop only, under the heading in a split section: a picture of where the visitor ends up (a real app screen). */
  aside?: React.ReactNode
  className?: string
  children: React.ReactNode
}

/**
 * One section rhythm for every board: 56px on phones, 96px on desktop; one H2, an optional lead and link.
 * Its content rises into place the first time it scrolls into view (reveal, MERGE-PLAN §2).
 */
export function Section({ id, title, lead, action, tone = "default", hideTitle = false, layout = "stack", aside, className, children }: SectionProps) {
  const reveal = useReveal<HTMLDivElement>()
  const split = layout === "split"
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-title` : undefined}
      className={cn(
        "scroll-mt-16 py-14 lg:scroll-mt-20 lg:py-24",
        tone === "muted" && "bg-muted",
        tone === "forest" && "dark bg-background text-foreground",
        className
      )}
    >
      <div ref={reveal} className={cn("container", split && "lg:grid lg:grid-cols-12 lg:gap-x-12")}>
        {title && (
          <div className={cn("mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 lg:mb-12", split && "lg:col-span-4 lg:mb-0 lg:flex-col lg:items-start lg:justify-start lg:gap-6", hideTitle && "sr-only")}>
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
            {split && aside && <div className="hidden w-full max-w-xs lg:block">{aside}</div>}
          </div>
        )}
        {split ? <div className="lg:col-span-8">{children}</div> : children}
      </div>
    </section>
  )
}
