import { hotels } from "@/content/pages/hotels"
import { site } from "@/content/site"
import { AppScreen, GuidePhoto } from "@/components/site/media"
import { plain } from "@/components/site/bidi"
import { PageShell, Section } from "@/components/site/page"
import { Planner, pickDestination } from "@/components/site/planner"
import { CtaBand, Faq, MediaCard, SearchHero, Steps } from "@/components/site/sections"

/**
 * Hotels. Reference: Expedia Stays (web, Mobbin 9bcef1ce): one search card, one banner under it, then a row of
 * photo cards. The service tabs are the header's «فنادق» (current); the planner shows hotels only.
 * Five sections (UX pass): search hero · how booking works (the live steps, in Expedia's slot under the search) ·
 * popular destinations (the photo-card row; a tap fills the search) · questions · closing hand-off.
 */

export default function Hotels() {
  return (
    <PageShell page="hotels" current="hotels">
      <SearchHero title={hotels.hero.title} lead={hotels.hero.lead}>
        <Planner page="hotels" services={["hotels"]} defaultService="hotels" />
      </SearchHero>

      <Section
        id="how"
        title={hotels.how.title}
        lead={hotels.how.lead}
        tone="muted"
        layout="split"
        aside={<AppScreen crop="hotel-search" alt={plain(hotels.how.screenAlt)} />}
      >
        <Steps steps={[site.bookingSteps[0], ...hotels.how.steps]} next={site.payLink} twoUp />
      </Section>

      <Section id="destinations" title={hotels.destinations.title} lead={hotels.destinations.lead}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-6">
          {hotels.destinations.items.map((d) => (
            <MediaCard
              key={d.id}
              href={d.href}
              title={d.city}
              text={d.country}
              onSelect={() => pickDestination(d.id)}
              media={<GuidePhoto slug={d.guide} alt="" className="rounded-b-none" />}
            />
          ))}
        </div>
      </Section>

      <Section id="faq" title={hotels.faq.title} layout="split">
        <div className="max-w-3xl">
          <Faq items={hotels.faq.items} open={null} />
        </div>
      </Section>

      <CtaBand page="hotels" title={hotels.band.title} text={hotels.band.text} />
    </PageShell>
  )
}
