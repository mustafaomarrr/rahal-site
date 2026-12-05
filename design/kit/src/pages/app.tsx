import { ArrowRight } from "lucide-react"
import qrSuperQi from "@boards/assets/qr-superqi.svg"
import { app } from "@/content/pages/app"
import { site } from "@/content/site"
import { Bidi, plain } from "@/components/site/bidi"
import { HandoffButton } from "@/components/site/handoff"
import { AppScreen } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { Faq, PageHero, Steps } from "@/components/site/sections"
import { Button } from "@/components/ui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { storeLink } from "@/lib/engine"

/**
 * App. Reference: Revolut «Get the Revolut app» (web) and its deep-link page: one headline, one line, the QR on desktop,
 * one alternative. Phones get the hand-off button; desktop gets the real QR in its place (a computer can't open the
 * mini-app). The alternative is the next section: the two real store links (shadcnblocks download1: one card per platform).
 * Then the three hand-off steps and the FAQ. No closing band: it would repeat the hero, and its «ما عندك SuperQi؟» link
 * points back to this page.
 */
export default function AppPage() {
  return (
    <PageShell page="app">
      <PageHero
        title={app.hero.title}
        lead={app.hero.lead}
        action={
          <>
            <HandoffButton primary page="app" placement="hero" size="lg" className="lg:hidden">
              {site.cta.open}
              <ArrowRight className="rtl:-scale-x-100" />
            </HandoffButton>
            {/* Desktop: the QR is the hand-off, so it is marked like a main button ([data-cta]) and the header button stays hidden while it's on screen. */}
            <figure data-cta className="hidden items-center gap-6 lg:flex">
              <img src={qrSuperQi} alt={plain(site.handoff.qrAlt)} width={184} height={184} className="size-46 rounded-xl border p-2" />
              <figcaption className="flex max-w-56 flex-col gap-1 text-base">
                <span className="font-semibold">{site.handoff.qrTitle}</span>
                <span className="text-muted-foreground">{site.handoff.qrNote}</span>
              </figcaption>
            </figure>
          </>
        }
        media={
          // A picture of the app, framed on the muted surface and cut above its own search button, so it can't be
          // mistaken for a working form (critique P1).
          <div className="w-full max-w-md rounded-3xl bg-muted p-6 lg:mx-auto lg:p-10">
            <AppScreen crop="flight-search" alt={plain(app.hero.screenAlt)} />
          </div>
        }
      />

      {/* Straight after the hero (UX pass, Revolut's order): the main path first, then the fork for those without SuperQi. */}
      <Section id="next" title={site.handoff.next} tone="muted">
        <Steps steps={site.bookingSteps} />
      </Section>

      <Section id="no-superqi" title={app.stores.title} lead={app.stores.lead}>
        {/* For a visitor without SuperQi these two are the action: the "open" bar stays away while they're on screen. */}
        <div className="grid max-w-3xl gap-4 md:grid-cols-2">
          {app.stores.items.map((s) => (
            <Card key={s.id}>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">{s.platform}</CardTitle>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" size="lg" className="w-full" asChild>
                  <a data-cta-quiet="" href={storeLink(s.id as "appstore" | "playstore", { page: "app", placement: "no_superqi", locale: "ar" })}>
                    <Bidi text={s.label} />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        {/* The path doesn't stop at the store (critique): after installing, the same button opens Rahal. */}
        <p className="mt-6 max-w-3xl text-base text-muted-foreground">
          <Bidi text={app.stores.after} />
        </p>
      </Section>

      <Section id="faq" title={app.faq.title} tone="muted" layout="split">
        <div className="max-w-3xl">
          <Faq items={app.faq.items} open={null} />
        </div>
      </Section>
    </PageShell>
  )
}
