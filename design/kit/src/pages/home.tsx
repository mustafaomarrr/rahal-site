import { MessageCircle, Smartphone } from "lucide-react"
import iata from "@live/brand/iata.svg"
import { home } from "@/content/pages/home"
import { site } from "@/content/site"
import banners from "@/data/banners.json"
import { activeBanners, type Banner } from "@/lib/banners"
import { BannerCarousel } from "@/components/site/banners"
import { PhotoSlot } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { Planner } from "@/components/site/planner"
import { ClaimList, CtaBand, LogoRow, MediaCard, SearchHero, Steps } from "@/components/site/sections"
import { plain } from "@/components/site/bidi"

/**
 * Home. Reference: Booking.com home on iOS (Mobbin 0671272e): service tabs and the search card first, then offers.
 * Six sections, in the order a customer's questions come (docs/design/UX-PASS.md):
 * search · this week's banners (tap → the app) · how booking works (what the tap does) · services · trust · app band.
 */
const logos = import.meta.glob("@live/partners/airlines/*.webp", { eager: true, import: "default" }) as Record<string, string>
const logo = (file: string) => Object.entries(logos).find(([p]) => p.endsWith(`/${file}.webp`))?.[1] ?? ""

export default function Home() {
  const live = activeBanners(banners as Banner[], { locale: "ar" })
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

      {/* Directly under the search (Mustafa's note 3); the section disappears when no banner is in its dates. */}
      {live.length > 0 && (
        <Section id="offers" title={home.offers.title} action={{ label: home.offers.all, href: "offers.html" }} className="pt-10 lg:pt-16">
          <BannerCarousel page="home" banners={live} />
        </Section>
      )}

      <Section id="how" title={home.how.title} tone="muted">
        {/* The next question after "how" is "how do I pay?": installments, which the hero names but home never explained (critique). */}
        <Steps steps={site.bookingSteps} next={site.payLink} />
      </Section>

      <Section id="services" title={home.services.title}>
        <div className="grid gap-3 md:grid-cols-3 lg:gap-6">
          {home.services.items.map((s) => (
            <MediaCard
              key={s.id}
              href={s.href}
              title={s.title}
              text={s.text}
              layout="row"
              media={<PhotoSlot slot={s.slot} need={s.need} alt={plain(s.title)} ratio={16 / 9} className="md:rounded-b-none" />}
            />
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
