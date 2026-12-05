import * as React from "react"
import { ArrowRight, Copy, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import iata from "@live/brand/iata.svg"
import { site } from "@/content/site"
import { superQiLink } from "@/lib/engine"
import { DESKTOP, useMediaQuery } from "@/lib/use-media"
import { Bidi, plain } from "./bidi"

/**
 * The one hand-off style (brief §4): shadcn's responsive dialog pattern.
 * - Desktop (≥1024px) always gets the Dialog with the QR, because a computer can't open the mini-app.
 * - Phones get the Drawer only when it carries something (the planner's picks or an offer code); otherwise the
 *   button is a plain link straight into SuperQi: one tap, not two (critique round, AS-15). link.qi.iq already
 *   falls back to the store when SuperQi is missing.
 * Focus moves in, Tab stays inside, Esc and the backdrop close it, focus returns to the button that opened it.
 */
type Request = {
  page: string
  placement: string
  /** Summary of what the visitor picked in a planner, with Latin runs in {braces}. Empty = nothing picked. */
  trip?: string
  /** An offer code copied on the way in. */
  code?: string
  /** The page's line about where to paste the code. */
  hint?: string
  /** Different "what happens next" steps for this hand-off (e.g. support inside the app). */
  steps?: readonly string[]
  /** The exact link to open, when it isn't the page's own (a banner's campaign link). The QR encodes it too. */
  href?: string
  /** What the visitor tapped, shown first (a banner's own text), so the QR has a subject. */
  note?: string
}

const linkOf = (r: Pick<Request, "page" | "placement" | "href">) => r.href ?? superQiLink({ page: r.page, placement: r.placement, locale: "ar" })

/**
 * The QR of the exact link (V2's hand-off does the same with uqr, loaded on demand). Drawn in the text colour on a
 * clear ground, so it takes the theme's forest on white without a colour in code.
 */
function QrCode({ value, label }: { value: string; label: string }) {
  const [svg, setSvg] = React.useState("")
  React.useEffect(() => {
    let live = true
    import("uqr").then(({ renderSVG }) => live && setSvg(renderSVG(value, { border: 1, whiteColor: "transparent", blackColor: "currentColor" })))
    return () => {
      live = false
    }
  }, [value])
  return (
    <div
      role="img"
      aria-label={label}
      className="size-46 rounded-xl border bg-background p-2 text-foreground [&>svg]:size-full"
      // uqr's own SVG markup, built from our link
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

type HandoffApi = {
  open: (r: Request) => void
  /** A plain copy button: the next hand-off shows the code and where to paste it. */
  rememberCode: (code: string, hint?: string) => void
  /** True once a code was copied on this page, so phones still get the sheet that shows it. */
  hasCode: () => boolean
}

/**
 * The hand-off rule for any element that isn't a Button (a banner): on a phone with nothing to carry, let the link
 * open SuperQi (one tap); on desktop, open the dialog with the QR of that exact link.
 */
export function useHandoffLink(r: Pick<Request, "page" | "placement" | "href" | "note">) {
  const { open, hasCode } = useHandoff()
  const desktop = useMediaQuery(DESKTOP)
  return {
    href: linkOf(r),
    onClick: (e: React.MouseEvent) => {
      if (!desktop && !hasCode()) return
      e.preventDefault()
      open(r)
    },
  }
}

const HandoffContext = React.createContext<HandoffApi | null>(null)
const HandoffOpenContext = React.createContext(false)

export function useHandoff() {
  const api = React.useContext(HandoffContext)
  if (!api) throw new Error("useHandoff outside HandoffProvider")
  return api
}

/** True while the sheet or dialog is open (the phone bar steps aside). */
export const useHandoffOpen = () => React.useContext(HandoffOpenContext)

/** Resolves to whether the copy really happened (webviews often have no clipboard). */
const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

const noAppHref = () => (document.documentElement.dataset.page === "app" ? "#no-superqi" : "app.html#no-superqi")

export function HandoffProvider({ children }: { children: React.ReactNode }) {
  const desktop = useMediaQuery(DESKTOP)
  const [open, setOpen] = React.useState(false)
  const [request, setRequest] = React.useState<Request | null>(null)
  const [copied, setCopied] = React.useState(false)
  const saved = React.useRef<{ code: string; hint?: string } | null>(null)
  // Opened from code, not from a Radix trigger, so the button that opened it is remembered here.
  const opener = React.useRef<HTMLElement | null>(null)
  const returnFocus = (e: Event) => {
    e.preventDefault()
    opener.current?.focus()
  }

  const api = React.useMemo<HandoffApi>(
    () => ({
      open: (r) => {
        opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
        const code = r.code ?? saved.current?.code
        const hint = r.code ? r.hint : saved.current?.hint
        setCopied(Boolean(!r.code && saved.current))
        if (r.code) {
          saved.current = { code: r.code, hint: r.hint }
          copy(r.code).then(setCopied)
        }
        setRequest({ ...r, code, hint })
        setOpen(true)
      },
      rememberCode: (code, hint) => {
        saved.current = { code, hint }
        copy(code).then((ok) => {
          if (ok) toast(site.handoff.codeCopied, { description: <bdi dir="ltr">{code}</bdi> })
        })
      },
      hasCode: () => Boolean(saved.current),
    }),
    []
  )

  const carries = Boolean(request?.trip || request?.code)
  const title = <Bidi text={carries ? site.handoff.title : site.handoff.titleOpen} />
  const body = request ? <HandoffBody request={request} desktop={desktop} copied={copied} onNoApp={() => setOpen(false)} /> : null

  return (
    <HandoffContext.Provider value={api}>
      <HandoffOpenContext.Provider value={open}>
        {children}
        {desktop ? (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent showCloseButton={false} className="sm:max-w-2xl" onCloseAutoFocus={returnFocus}>
              <DialogHeader className="flex-row items-start justify-between gap-4">
                <DialogTitle className="text-2xl font-semibold">{title}</DialogTitle>
                <DialogClose asChild>
                  <Button variant="ghost" size="icon" aria-label={site.handoff.close}>
                    <X />
                  </Button>
                </DialogClose>
              </DialogHeader>
              <DialogDescription className="sr-only">{plain(site.handoff.qrNote)}</DialogDescription>
              {body}
            </DialogContent>
          </Dialog>
        ) : (
          <Drawer open={open} onOpenChange={setOpen} autoFocus>
            <DrawerContent onCloseAutoFocus={returnFocus}>
              <DrawerHeader className="flex-row items-center justify-between gap-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-start">
                <DrawerTitle className="text-xl font-semibold">{title}</DrawerTitle>
                <DrawerClose asChild>
                  <Button variant="ghost" size="icon" aria-label={site.handoff.close}>
                    <X />
                  </Button>
                </DrawerClose>
              </DrawerHeader>
              <DrawerDescription className="sr-only">{plain(carries ? site.handoff.title : site.handoff.titleOpen)}</DrawerDescription>
              <div className="overflow-y-auto px-4">{body}</div>
              {request && (
                <DrawerFooter>
                  <Trust />
                  <Button size="lg" className="w-full" asChild>
                    <a href={linkOf(request)}>
                      {site.cta.open}
                      <ArrowRight className="rtl:-scale-x-100" />
                    </a>
                  </Button>
                  <Button variant="ghost" asChild>
                    <a href={noAppHref()} onClick={() => setOpen(false)}>
                      <Bidi text={site.cta.noApp} />
                    </a>
                  </Button>
                </DrawerFooter>
              )}
            </DrawerContent>
          </Drawer>
        )}
      </HandoffOpenContext.Provider>
    </HandoffContext.Provider>
  )
}

/** Trust at the moment of leaving (critique): the live IATA and SuperQi lines from the footer. */
function Trust() {
  return (
    <p className="flex items-center gap-3 text-sm text-muted-foreground">
      <img src={iata} alt="" className="h-6 w-auto" />
      <span>
        <Bidi text={site.footer.iata} /> · <Bidi text={site.footer.superqi} />
      </span>
    </p>
  )
}

function HandoffBody({ request, desktop, copied, onNoApp }: { request: Request; desktop: boolean; copied: boolean; onNoApp: () => void }) {
  const steps = request.steps ?? (desktop ? site.handoff.stepsDesk : site.handoff.stepsPhone)
  return (
    <div className={desktop ? "grid grid-cols-[1fr_auto] gap-8" : "flex flex-col gap-4 pb-2"}>
      <div className="flex flex-col gap-4">
        {request.note && (
          <Item variant="muted">
            <ItemContent>
              <ItemDescription className="line-clamp-3">
                <Bidi text={request.note} />
              </ItemDescription>
            </ItemContent>
          </Item>
        )}
        {request.trip && (
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent>
              <ItemDescription>{site.handoff.tripLabel}</ItemDescription>
              <ItemTitle className="text-base select-all">
                <Bidi text={request.trip} />
              </ItemTitle>
              <ItemDescription>{site.handoff.tripNote}</ItemDescription>
            </ItemContent>
            {!desktop && (
              <Button
                variant="outline"
                className="self-start"
                onClick={() => copy(plain(request.trip ?? "")).then((ok) => toast(ok ? site.handoff.copied : site.handoff.copyFailed))}
              >
                <Copy />
                {site.handoff.copyTrip}
              </Button>
            )}
          </Item>
        )}
        {request.code && (
          <Item variant="muted">
            <ItemContent>
              <ItemTitle className="text-lg">
                <bdi dir="ltr" className="select-all">
                  {request.code}
                </bdi>
                {copied && !desktop && <span className="text-sm font-normal text-muted-foreground">· {site.handoff.copied}</span>}
              </ItemTitle>
              {request.hint && (
                <ItemDescription>
                  <Bidi text={request.hint} />
                </ItemDescription>
              )}
            </ItemContent>
          </Item>
        )}
        <div>
          <h3 className="mb-2 text-base font-semibold">{site.handoff.next}</h3>
          <ol className="flex list-inside list-decimal flex-col gap-1 text-base text-muted-foreground marker:text-foreground">
            {steps.map((s, i) => (
              // V2's hand-off stagger (MERGE-PLAN §2): "what happens next" reads in order, 8px up, 40ms apart
              <li key={s} style={{ animationDelay: `${120 + i * 40}ms` }} className="animate-in duration-320 ease-out fill-mode-both fade-in slide-in-from-bottom-2">
                <Bidi text={s} />
              </li>
            ))}
          </ol>
        </div>
        {/* On phones the trust line sits in the sheet's footer instead (never cut by the scroll area). */}
        {desktop && <Trust />}
        {desktop && (
          <Button variant="link" className="self-start px-0" asChild>
            <a href={noAppHref()} onClick={onNoApp}>
              <Bidi text={site.cta.noApp} />
            </a>
          </Button>
        )}
      </div>
      {desktop && (
        <figure className="flex w-56 flex-col items-center gap-2 text-center">
          <QrCode value={linkOf(request)} label={plain(site.handoff.qrAlt)} />
          <figcaption className="text-sm text-muted-foreground">{site.handoff.qrNote}</figcaption>
        </figure>
      )}
    </div>
  )
}

/**
 * Any hand-off button: a real link into SuperQi. `primary` marks the page's main action ([data-cta]): while one is
 * on screen, the phone sticky bar and the desktop header button stay hidden (one hand-off at a time).
 * On phones, with nothing to carry, the link just opens SuperQi; otherwise the sheet opens first.
 */
export function HandoffButton({
  page,
  placement,
  trip,
  code,
  hint,
  steps,
  href,
  primary = false,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "asChild" | "onClick"> & {
  page: string
  placement: string
  trip?: () => string
  code?: string
  hint?: string
  steps?: readonly string[]
  /** A link other than the page's own (see Request.href). */
  href?: string
  primary?: boolean
}) {
  const { open, hasCode } = useHandoff()
  const desktop = useMediaQuery(DESKTOP)
  return (
    <Button {...props} asChild>
      <a
        href={linkOf({ page, placement, href })}
        data-cta={primary ? "" : undefined}
        onClick={(e) => {
          const summary = trip?.() ?? ""
          if (!desktop && !summary && !code && !hasCode() && !steps) return // nothing to carry: go straight in
          e.preventDefault()
          open({ page, placement, trip: summary || undefined, code, hint, steps, href })
        }}
      >
        {children}
      </a>
    </Button>
  )
}
