import { flights } from "@/content/pages/flights"
import { site } from "@/content/site"
import { AppScreen, GuidePhoto } from "@/components/site/media"
import { plain } from "@/components/site/bidi"
import { PageShell, Section } from "@/components/site/page"
import { Planner, pickDestination } from "@/components/site/planner"
import { CtaBand, Faq, MediaCard, SearchHero, Steps } from "@/components/site/sections"

/**
 * Flights. Reference: KAYAK flights landing (web, Mobbin 41289ff6): a headline, the trip-type row and ONE search bar,
 * then simple content rows. The service switch is the header's «طيران» (current); the planner shows flights only.
 * Five sections, in the order a customer's questions come (UX pass): search hero · how booking works (what the
 * button does, straight under it) · popular destinations (KAYAK's card row; a tap fills the search) · questions ·
 * closing hand-off. The departures board, route map and airport tiles are cut.
 */
export default function Flights() {
  return (
    <PageShell page="flights" current="flights">
      <SearchHero title={flights.hero.title} lead={flights.hero.lead}>
        <Planner page="flights" services={["flights"]} />
      </SearchHero>

      {/* Desktop: the steps beside the real in-app search, so the visitor sees where they end up (critique). */}
      <Section
        id="how"
        title={flights.how.title}
        tone="muted"
        layout="split"
        aside={<AppScreen crop="flight-search" alt={plain(flights.how.screenAlt)} />}
      >
        {/* Step 1 is home's "what the button does", so the visitor reads that results come in SuperQi (critique). */}
        <Steps steps={[site.bookingSteps[0], ...flights.how.steps]} next={site.payLink} twoUp />
      </Section>

      <Section id="destinations" title={flights.destinations.title} lead={flights.destinations.lead}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-6">
          {flights.destinations.items.map((d) => (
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

      <Section id="faq" title={flights.faq.title} layout="split">
        <div className="max-w-3xl">
          <Faq items={flights.faq.items} open={null} />
        </div>
      </Section>

      <CtaBand page="flights" title={flights.band.title} text={flights.band.text} />
    </PageShell>
  )
}
