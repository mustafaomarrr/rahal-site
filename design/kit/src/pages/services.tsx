import { services } from "@/content/pages/services"
import { site } from "@/content/site"
import { plain } from "@/components/site/bidi"
import { PhotoSlot } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, MediaCard, PageHero, Steps } from "@/components/site/sections"
import { DESKTOP, useMediaQuery } from "@/lib/use-media"

/**
 * Services hub. Reference: Klarna «Use Klarna anywhere you shop» (Mobbin cf36a4b9): one heading, then equal
 * product cards, each a photo on top, a name and one link. The H1 is that heading, so the cards follow it
 * without a second title. Four sections: hero · the four services · how it works · closing hand-off.
 * Photos: Klarna's tall cards on desktop (4:5), home's 16:9 on phones so four cards stay one short scroll.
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
              media={
                <PhotoSlot
                  slot={s.slot}
                  need={s.need}
                  alt={plain(s.title)}
                  ratio={desktop ? 4 / 5 : 16 / 9}
                  className="rounded-b-none"
                />
              }
            />
          ))}
        </div>
      </Section>

      <Section id="how" title={services.how.title} tone="muted">
        <Steps steps={services.how.steps} />
      </Section>

      <CtaBand
        page="services"
        title={services.band.title}
        text={services.band.text}
      />
    </PageShell>
  )
}
