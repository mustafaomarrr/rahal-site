import { Globe, ReceiptText, Wallet } from "lucide-react"
import { hotels } from "@/content/pages/hotels"
import { GuidePhoto } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { Planner, pickDestination } from "@/components/site/planner"
import { ClaimList, CtaBand, Faq, MediaCard, SearchHero } from "@/components/site/sections"

/**
 * Hotels. Reference: Expedia Stays (web, Mobbin 9bcef1ce): one search card, one banner under it, then a row of
 * photo cards. The service tabs are the header's «فنادق» (current); the planner shows hotels only.
 * Five sections: search hero · what you get (Expedia's banner slot: the three live facts) · popular destinations
 * (the photo-card row) · questions · closing hand-off.
 */
const icons = {
  world: <Globe className="size-6" aria-hidden />,
  pay: <Wallet className="size-6" aria-hidden />,
  price: <ReceiptText className="size-6" aria-hidden />,
} as const

export default function Hotels() {
  return (
    <PageShell page="hotels" current="hotels">
      <SearchHero title={hotels.hero.title} lead={hotels.hero.lead}>
        <Planner page="hotels" services={["hotels"]} defaultService="hotels" />
      </SearchHero>

      <Section id="facts">
        <ClaimList items={hotels.facts.map((f) => ({ ...f, media: icons[f.id as keyof typeof icons] }))} />
      </Section>

      <Section id="destinations" title={hotels.destinations.title} tone="muted">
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

      <Section id="faq" title={hotels.faq.title}>
        <div className="max-w-3xl">
          <Faq items={hotels.faq.items} />
        </div>
      </Section>

      <CtaBand page="hotels" title={hotels.band.title} text={hotels.band.text} />
    </PageShell>
  )
}
