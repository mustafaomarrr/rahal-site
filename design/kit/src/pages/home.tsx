import { MessageCircle, Smartphone } from "lucide-react"
import iata from "@live/brand/iata.svg"
import { home } from "@/content/pages/home"
import { PhotoSlot } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { Planner } from "@/components/site/planner"
import { ClaimList, CtaBand, LogoRow, MediaCard, OfferCard, SearchHero, Steps } from "@/components/site/sections"
import { plain } from "@/components/site/bidi"

/**
 * Home. Reference: Booking.com home on iOS (Mobbin 0671272e): service tabs and the search card first, then offers.
 * Six sections, the brief's order: hero with search · services · how it works · offers · trust · app band.
 */
const logos = import.meta.glob("@live/partners/airlines/*.webp", { eager: true, import: "default" }) as Record<string, string>
const logo = (file: string) => Object.entries(logos).find(([p]) => p.endsWith(`/${file}.webp`))?.[1] ?? ""

export default function Home() {
  const media = {
    iata: <img src={iata} alt="" className="size-8 object-contain" />,
    superqi: <Smartphone className="size-6" aria-hidden />,
    support: <MessageCircle className="size-6" aria-hidden />,
  } as const
  return (
    <PageShell page="home">
      <SearchHero title={home.hero.title} lead={home.hero.lead}>
        <Planner page="home" compact />
      </SearchHero>

      <Section id="services" title={home.services.title}>
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {home.services.items.map((s) => (
            <MediaCard
              key={s.id}
              href={s.href}
              title={s.title}
              text={s.text}
              media={<PhotoSlot slot={s.slot} need={s.need} alt={plain(s.title)} ratio={16 / 9} className="rounded-b-none" />}
            />
          ))}
        </div>
      </Section>

      <Section id="how" title={home.how.title} tone="muted">
        <Steps steps={home.how.steps} />
      </Section>

      <Section id="offers" title={home.offers.title} action={{ label: home.offers.all, href: "offers.html" }}>
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {home.offers.items.map((o) => (
            <OfferCard key={o.value} offer={o} mode="copy" page="home" copyLabel={home.offers.copy} />
          ))}
        </div>
      </Section>

      <Section id="trust" title={home.trust.title} tone="muted">
        <ClaimList items={home.trust.items.map((it) => ({ ...it, media: media[it.id as keyof typeof media] }))} />
        <LogoRow title={home.trust.partners} logos={home.trust.logos.map((l) => ({ src: logo(l.file), alt: l.alt }))} />
      </Section>

      <CtaBand page="home" title={home.band.title} text={home.band.text} />
    </PageShell>
  )
}
