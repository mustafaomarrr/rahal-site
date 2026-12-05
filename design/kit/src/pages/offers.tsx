import * as React from "react"
import { TicketPercent } from "lucide-react"
import { offers } from "@/content/pages/offers"
import { site } from "@/content/site"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Bidi } from "@/components/site/bidi"
import { PageShell, Section } from "@/components/site/page"
import { OfferCard, PageHero } from "@/components/site/sections"
import { BannerCarousel } from "@/components/site/banners"
import banners from "@/data/banners.json"
import { activeBanners, type Banner } from "@/lib/banners"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

/**
 * Offers. Reference: Booking.com Offers on iOS (Mobbin eb37f402): a heading and one line, then the offer
 * cards: the value as the title, the conditions, one button, the terms. Three sections: hero (no button,
 * the offer buttons are the main action) · active offers (OfferCard, hand-off mode) · ended offers as quiet
 * divided rows (shadcnblocks list2, system Items) with their real end dates.
 * The week's banners open the active offers too (critique: home's «أهم العروض» links here, so "all offers" must
 * include them). Same file, same carousel; hidden when none is in its dates.
 */
export default function Offers() {
  const { hero, active, ended } = offers
  const live = activeBanners(banners as Banner[], { locale: "ar" })
  return (
    <PageShell page="offers" current="offers">
      <PageHero
        crumbs={[
          { label: site.crumbs.home, href: "home.html" },
          { label: hero.crumb },
        ]}
        title={hero.title}
        lead={hero.lead}
      />

      {/* Booking puts the cards right under the page heading, so this section continues the hero (no top padding). */}
      <Section id="active" title={active.title} hideTitle className="pt-0 lg:pt-0">
        {live.length > 0 && (
          <div className="mb-8 lg:mb-12">
            <BannerCarousel page="offers" banners={live} />
          </div>
        )}
        {active.items.length ? (
          // One list of parallel actions (one per code): the one-hand-off rule counts it once (DF-33).
          <div data-cta-group className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {active.items.map((o) => (
              <OfferCard
                key={o.value}
                offer={o}
                mode="handoff"
                page="offers"
                copyLabel={active.action}
                handoffLabel={active.action}
              />
            ))}
          </div>
        ) : (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <TicketPercent aria-hidden />
              </EmptyMedia>
              <EmptyTitle>{active.empty}</EmptyTitle>
            </EmptyHeader>
          </Empty>
        )}
        <p className="mt-6 text-base text-muted-foreground">{active.terms}</p>
      </Section>

      {/* Ended offers stay findable but folded: the page no longer ends on deals the visitor missed (critique). */}
      <Section id="ended" className="pt-0 lg:pt-0">
        <Accordion type="single" collapsible className="max-w-3xl">
          <AccordionItem value="ended">
            <AccordionTrigger className="text-base font-semibold hover:no-underline">
              <Bidi text={ended.title} />
            </AccordionTrigger>
            <AccordionContent>
              <ItemGroup className="max-w-3xl gap-0">
                {ended.items.map((e, i) => (
                  <React.Fragment key={e.title}>
                    {i > 0 && <ItemSeparator className="my-0" />}
                    <Item role="listitem" className="px-0 py-5">
                      <ItemContent>
                        <ItemTitle className="line-clamp-none text-base font-semibold">
                          <Bidi text={e.title} />
                        </ItemTitle>
                        <ItemDescription className="text-base">
                          {e.ended}
                        </ItemDescription>
                      </ItemContent>
                    </Item>
                  </React.Fragment>
                ))}
              </ItemGroup>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>
    </PageShell>
  )
}
