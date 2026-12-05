import * as React from "react"
import { ArrowRight, Copy, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { site } from "@/content/site"
import { superQiLink } from "@/lib/engine"
import { DESKTOP, useMediaQuery } from "@/lib/use-media"
import qrSuperQi from "@boards/assets/qr-superqi.svg"
import { Bidi, plain } from "./bidi"

/**
 * The one hand-off style (brief §4): shadcn's responsive dialog pattern.
 * Phones get a Drawer whose button opens Rahal in SuperQi; desktop (≥1024px) gets a Dialog with the QR,
 * because a computer can't open the mini-app. Focus moves in, Tab stays inside, Esc and the backdrop close it,
 * focus returns to the button (Radix). It carries the planner's picks or an offer code (DF-33, DF-36).
 */
type Request = {
  page: string
  placement: string
  /** Plain summary of what the visitor picked in a planner. */
  trip?: string
  /** An offer code copied on the way in. */
  code?: string
  /** The page's line about where to paste the code. */
  hint?: string
}

type HandoffApi = {
  open: (r: Request) => void
  /** A plain copy button: the next hand-off shows the code and where to paste it. */
  rememberCode: (code: string, hint?: string) => void
}

const HandoffContext = React.createContext<HandoffApi | null>(null)

export function useHandoff() {
  const api = React.useContext(HandoffContext)
  if (!api) throw new Error("useHandoff outside HandoffProvider")
  return api
}

const copy = (text: string) => navigator.clipboard?.writeText(text).catch(() => {})

export function HandoffProvider({ children }: { children: React.ReactNode }) {
  const desktop = useMediaQuery(DESKTOP)
  const [open, setOpen] = React.useState(false)
  const [request, setRequest] = React.useState<Request | null>(null)
  const saved = React.useRef<{ code: string; hint?: string } | null>(null)

  const api = React.useMemo<HandoffApi>(
    () => ({
      open: (r) => {
        if (r.code) copy(r.code)
        const code = r.code ?? saved.current?.code
        const hint = r.code ? r.hint : saved.current?.hint
        setRequest({ ...r, code, hint })
        setOpen(true)
      },
      rememberCode: (code, hint) => {
        copy(code)
        saved.current = { code, hint }
        toast(site.handoff.codeCopied, { description: <bdi dir="ltr">{code}</bdi> })
      },
    }),
    []
  )

  const title = <Bidi text={site.handoff.title} />
  const body = request ? <HandoffBody request={request} desktop={desktop} /> : null

  return (
    <HandoffContext.Provider value={api}>
      {children}
      {desktop ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent showCloseButton={false} className="sm:max-w-2xl">
            <DialogHeader className="flex-row items-start justify-between gap-4">
              <DialogTitle className="text-2xl font-semibold">{title}</DialogTitle>
              <DialogClose asChild>
                <Button variant="ghost" size="icon" aria-label={site.handoff.close}>
                  <X />
                </Button>
              </DialogClose>
            </DialogHeader>
            <DialogDescription className="sr-only">{plain(site.handoff.stepsDesk.join("، "))}</DialogDescription>
            {body}
          </DialogContent>
        </Dialog>
      ) : (
        <Drawer open={open} onOpenChange={setOpen} autoFocus>
          <DrawerContent>
            <DrawerHeader className="text-start">
              <DrawerTitle className="text-xl font-semibold">{title}</DrawerTitle>
              <DrawerDescription className="sr-only">{plain(site.handoff.stepsPhone.join("، "))}</DrawerDescription>
            </DrawerHeader>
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
                  <a href="app.html">
                    <Bidi text={site.cta.noApp} />
                  </a>
                </Button>
              </DrawerFooter>
            )}
          </DrawerContent>
        </Drawer>
      )}
    </HandoffContext.Provider>
  )
}

function HandoffBody({ request, desktop }: { request: Request; desktop: boolean }) {
  const steps = desktop ? site.handoff.stepsDesk : site.handoff.stepsPhone
  return (
    <div className={desktop ? "grid grid-cols-[1fr_auto] gap-8" : "flex flex-col gap-4 pb-2"}>
      <div className="flex flex-col gap-4">
        {request.trip && (
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent>
              <ItemDescription>{site.handoff.tripLabel}</ItemDescription>
              <ItemTitle className="text-base">{request.trip}</ItemTitle>
              <ItemDescription>{site.handoff.tripNote}</ItemDescription>
            </ItemContent>
            <Button
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() => {
                copy(request.trip ?? "")
                toast(site.handoff.copied)
              }}
            >
              <Copy />
              {site.handoff.copyTrip}
            </Button>
          </Item>
        )}
        {request.code && (
          <Item variant="muted">
            <ItemContent>
              <ItemTitle className="text-lg">
                <bdi dir="ltr">{request.code}</bdi>
                <span className="text-sm font-normal text-muted-foreground">· {site.handoff.copied}</span>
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
        {desktop && (
          <Button variant="link" className="self-start px-0" asChild>
            <a href="app.html">
              <Bidi text={site.cta.noApp} />
            </a>
          </Button>
        )}
      </div>
      {desktop && (
        <figure className="flex w-56 flex-col items-center gap-2 text-center">
          <img src={qrSuperQi} alt={plain(site.handoff.qrAlt)} width={184} height={184} className="size-46 rounded-xl border p-2" />
          <figcaption className="text-sm">
            <span className="block font-semibold">{site.handoff.qrTitle}</span>
            <span className="text-muted-foreground">{site.handoff.qrNote}</span>
          </figcaption>
        </figure>
      )}
    </div>
  )
}

/**
 * Any hand-off button. `primary` marks the page's main action ([data-cta]): while one is on screen,
 * the phone sticky bar and the desktop header button stay hidden (one hand-off at a time).
 */
export function HandoffButton({
  page,
  placement,
  trip,
  code,
  hint,
  primary = false,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "asChild" | "onClick"> & {
  page: string
  placement: string
  trip?: () => string
  code?: string
  hint?: string
  primary?: boolean
}) {
  const { open } = useHandoff()
  return (
    <Button {...props} asChild>
      <a
        href={superQiLink({ page, placement, locale: "ar" })}
        data-cta={primary ? "" : undefined}
        onClick={(e) => {
          e.preventDefault()
          open({ page, placement, trip: trip?.(), code, hint })
        }}
      >
        {children}
      </a>
    </Button>
  )
}
