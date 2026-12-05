import { ArrowRight } from "lucide-react"
import { payments } from "@/content/pages/payments"
import { site } from "@/content/site"
import { Bidi } from "@/components/site/bidi"
import { HandoffButton } from "@/components/site/handoff"
import { PhotoSlot } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, Faq, PageHero, Steps } from "@/components/site/sections"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

/**
 * Payments and installments. Reference: Klarna Pay in 4 (Mobbin 48c459e9 hero, b6f0369a how it works,
 * 04ff8bfb why, e499453d FAQ): an outcome headline with one action and a photo beside it, the options,
 * three steps, then the questions. Five sections: hero · two ways to pay · who qualifies and how · FAQ · closing hand-off.
 * The 0% campaign is kept apart from the product: one line with a ✎ end date (Q31, Q51).
 */
export default function Payments() {
  const { hero, ways, how, faq, band } = payments
  const { direct, installments } = ways
  return (
    <PageShell page="payments" current="payments">
      <PageHero
        crumbs={[{ label: site.crumbs.home, href: "home.html" }, { label: site.crumbs.services, href: "services.html" }, { label: hero.crumb }]}
        title={hero.title}
        lead={hero.lead}
        action={
          <HandoffButton primary page="payments" placement="hero" size="lg">
            {site.cta.open}
            <ArrowRight className="rtl:-scale-x-100" />
          </HandoffButton>
        }
        media={
          // Klarna's hero photo; on phones the first screen stays headline, line, action.
          <div className="hidden lg:block">
            <PhotoSlot slot={hero.photo.slot} need={hero.photo.need} alt="" ratio={4 / 3} />
          </div>
        }
      />

      {/* The two options as plain Cards of one shape: name and what it is, then its terms on a rule.
          Each card spans two rows of a subgrid, so side by side the rules and the bold lines align. */}
      <Section id="ways" title={ways.title}>
        <div className="grid gap-4 md:grid-cols-2 lg:gap-x-6">
          <Card className="row-span-2 grid grid-rows-subgrid">
            <CardHeader className="content-start">
              <CardTitle className="text-xl font-semibold">
                <Bidi text={direct.title} />
              </CardTitle>
              <CardDescription className="text-base">
                <Bidi text={direct.text} />
              </CardDescription>
            </CardHeader>
            <CardFooter className="items-start border-t text-base font-semibold">
              <Bidi text={direct.note} />
            </CardFooter>
          </Card>
          <Card className="row-span-2 grid grid-rows-subgrid">
            <CardHeader className="content-start">
              <CardTitle className="text-xl font-semibold">
                <Bidi text={installments.title} />
              </CardTitle>
              <CardDescription className="flex flex-col gap-1 text-base">
                <span>
                  <Bidi text={installments.text} />
                </span>
                <span>
                  <Bidi text={installments.who} />
                </span>
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex-col items-start border-t text-base">
              <span className="font-semibold">
                <Bidi text={installments.campaign} />
              </span>
              {/* What 0% excludes is one tap away, and that answer opens with the page (critique). */}
              <Button variant="link" className="h-12 px-0" asChild>
                <a href={installments.terms.href}>
                  <Bidi text={installments.terms.label} />
                  <ArrowRight className="rtl:-scale-x-100" />
                </a>
              </Button>
              <span className="text-muted-foreground">{installments.ends}</span>
            </CardFooter>
          </Card>
        </div>
      </Section>

      <Section id="how" title={how.title} lead={how.lead} tone="muted">
        <Steps steps={how.steps} />
      </Section>

      <Section id="faq" title={faq.title} layout="split">
        {/* The terms open first, and the cancellation and fee answers can stay open together (critique). */}
        <Faq items={faq.items} open={faq.items.findIndex((it) => "id" in it && it.id === "terms")} multiple />
      </Section>

      <CtaBand page="payments" title={band.title} text={band.text} />
    </PageShell>
  )
}
