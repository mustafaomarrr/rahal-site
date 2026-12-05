import { flights } from "@/content/pages/flights"
import { GuidePhoto } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { Planner, pickDestination } from "@/components/site/planner"
import { CtaBand, Faq, MediaCard, SearchHero, Steps } from "@/components/site/sections"

/**
 * Flights. Reference: KAYAK flights landing (web, Mobbin 41289ff6): a headline, the trip-type row and ONE search bar,
 * then simple content rows. The service switch is the header's «طيران» (current); the planner shows flights only.
 * Five sections: search hero · popular destinations (KAYAK's card row under the search) · how booking works ·
 * questions · closing hand-off. The departures board, route map and airport tiles are cut this round.
 */
export default function Flights() {
  return (
    <PageShell page="flights" current="flights">
      <SearchHero title={flights.hero.title} lead={flights.hero.lead}>
        <Planner page="flights" services={["flights"]} />
      </SearchHero>

      <Section id="destinations" title={flights.destinations.title}>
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

      <Section id="how" title={flights.how.title} tone="muted" action={flights.how.pay}>
        <Steps steps={flights.how.steps} />
      </Section>

      <Section id="faq" title={flights.faq.title}>
        <div className="max-w-3xl">
          <Faq items={flights.faq.items} />
        </div>
      </Section>

      <CtaBand page="flights" title={flights.band.title} text={flights.band.text} />
    </PageShell>
  )
}
