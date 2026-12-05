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
import qrSuperQi from "@boards/assets/qr-superqi.svg"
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
}

type HandoffApi = {
  open: (r: Request) => void
  /** A plain copy button: the next hand-off shows the code and where to paste it. */
  rememberCode: (code: string, hint?: string) => void
  /** True once a code was copied on this page, so phones still get the sheet that shows it. */
  hasCode: () => boolean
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

const noAppHref = () => (document.documentElement.dataset.page === "app" ? "#no-superqi" : "app.html")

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
        if (r.code) copy(r.code).then(setCopied)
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

  const title = <Bidi text={site.handoff.title} />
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
              <DrawerDescription className="sr-only">{plain(site.handoff.title)}</DrawerDescription>
              <div className="overflow-y-auto px-4">{body}</div>
              {request && (
                <DrawerFooter>
                  <Button size="lg" className="w-full" asChild>
                    <a href={superQiLink({ page: request.page, placement: request.placement, locale: "ar" })}>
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

function HandoffBody({ request, desktop, copied, onNoApp }: { request: Request; desktop: boolean; copied: boolean; onNoApp: () => void }) {
  const steps = request.steps ?? (desktop ? site.handoff.stepsDesk : site.handoff.stepsPhone)
  return (
    <div className={desktop ? "grid grid-cols-[1fr_auto] gap-8" : "flex flex-col gap-4 pb-2"}>
      <div className="flex flex-col gap-4">
        {request.trip && (
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent>
              <ItemDescription>{site.handoff.tripLabel}</ItemDescription>
              <ItemTitle className="text-base">
                <Bidi text={request.trip} />
              </ItemTitle>
              <ItemDescription>{site.handoff.tripNote}</ItemDescription>
            </ItemContent>
            {!desktop && (
              <Button
                variant="outline"
                size="sm"
                className="self-start"
                onClick={() => copy(plain(request.trip ?? "")).then((ok) => ok && toast(site.handoff.copied))}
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
            {steps.map((s) => (
              <li key={s}>
                <Bidi text={s} />
              </li>
            ))}
          </ol>
        </div>
        {/* Trust at the moment of leaving (critique): the live IATA and SuperQi lines from the footer. */}
        <p className="flex items-center gap-3 text-sm text-muted-foreground">
          <img src={iata} alt="" className="h-6 w-auto" />
          <span>
            <Bidi text={site.footer.iata} /> · <Bidi text={site.footer.superqi} />
          </span>
        </p>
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
          <img src={qrSuperQi} alt={plain(site.handoff.qrAlt)} width={184} height={184} className="size-46 rounded-xl border p-2" />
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
  primary?: boolean
}) {
  const { open, hasCode } = useHandoff()
  const desktop = useMediaQuery(DESKTOP)
  return (
    <Button {...props} asChild>
      <a
        href={superQiLink({ page, placement, locale: "ar" })}
        data-cta={primary ? "" : undefined}
        onClick={(e) => {
          const summary = trip?.() ?? ""
          if (!desktop && !summary && !code && !hasCode() && !steps) return // nothing to carry: go straight in
          e.preventDefault()
          open({ page, placement, trip: summary || undefined, code, hint, steps })
        }}
      >
        {children}
      </a>
    </Button>
  )
}
