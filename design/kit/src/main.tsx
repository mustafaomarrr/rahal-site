import { StrictMode, Suspense, lazy } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { DirectionProvider } from "@/components/ui/direction"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { HandoffProvider } from "@/components/site/handoff"
import { site } from "@/content/site"

/** Each board's HTML sets <html data-page="…">; the matching page loads on its own. */
const pages = {
  index: lazy(() => import("@/pages/index")),
  home: lazy(() => import("@/pages/home")),
  services: lazy(() => import("@/pages/services")),
  flights: lazy(() => import("@/pages/flights")),
  hotels: lazy(() => import("@/pages/hotels")),
  esim: lazy(() => import("@/pages/esim")),
  payments: lazy(() => import("@/pages/payments")),
  offers: lazy(() => import("@/pages/offers")),
  help: lazy(() => import("@/pages/help")),
  app: lazy(() => import("@/pages/app")),
  guides: lazy(() => import("@/pages/guides")),
  guide: lazy(() => import("@/pages/guide")),
}

const name = (document.documentElement.dataset.page ?? "index") as keyof typeof pages
const Page = pages[name] ?? pages.index

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DirectionProvider dir="rtl">
      <TooltipProvider>
        <HandoffProvider>
          <Suspense fallback={null}>
            <Page />
          </Suspense>
        </HandoffProvider>
        {/* Top on phones so a toast never covers the sticky hand-off; flat (no shadow); an Arabic name. */}
        <Toaster theme="light" position="top-center" dir="rtl" containerAriaLabel={site.toasts} toastOptions={{ classNames: { toast: "shadow-none! border-border" } }} />
      </TooltipProvider>
    </DirectionProvider>
  </StrictMode>
)
