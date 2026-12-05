import { services } from "@/content/pages/services"
import { site } from "@/content/site"
import { plain } from "@/components/site/bidi"
import { PhotoSlot } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, MediaCard, PageHero } from "@/components/site/sections"
import { DESKTOP, useMediaQuery } from "@/lib/use-media"

/**
 * Services hub. Reference: Klarna «Use Klarna anywhere you shop» (Mobbin cf36a4b9): one heading, then equal
 * product cards, each a photo on top, a name and one link. The H1 is that heading, so the cards follow it
 * without a second title. Three sections: hero · the four services · closing hand-off. No steps of its own (UX
 * pass): the hub has no action to explain; each service page explains its path straight after its search.
 * Photos: Klarna's tall cards on desktop (4:5); on phones each service is a row (photo beside the text), so all
 * four fit on about one screen.
 */
export default function Services() {
  const desktop = useMediaQuery(DESKTOP)
  return (
    <PageShell page="services">
      <PageHero
        crumbs={[
          { label: site.crumbs.home, href: "home.html" },
          { label: site.crumbs.services },
        ]}
        title={services.hero.title}
        lead={services.hero.lead}
      />

      <Section id="services" className="pt-0 lg:pt-0">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {services.items.map((s) => (
            <MediaCard
              level="h2"
              key={s.id}
              href={s.href}
              title={s.title}
              text={s.text}
              layout="row"
              media={
                <PhotoSlot
                  slot={s.slot}
                  need={s.need}
                  alt={plain(s.title)}
                  ratio={desktop ? 4 / 5 : 16 / 9}
                  className="md:rounded-b-none"
                />
              }
            />
          ))}
        </div>
      </Section>

      <CtaBand
        page="services"
        title={services.band.title}
        text={services.band.text}
      />
    </PageShell>
  )
}
