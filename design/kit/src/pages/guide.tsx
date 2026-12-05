import { ArrowRight } from "lucide-react"
import { guide } from "@/content/pages/guide"
import { GuideArticle, GuideFacts } from "@/components/site/guide"
import { HandoffButton } from "@/components/site/handoff"
import { site } from "@/content/site"
import { GuidePhoto } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, MediaCard, PageHero } from "@/components/site/sections"
import { plain } from "@/components/site/bidi"

/**
 * The guide template, filled with Türkiye. Reference: Tripadvisor's Rome guide (web): breadcrumb, the photo beside
 * the H1 with one line; "Know before you go" as short facts; the guide as plain headed text; more.
 * The one action sits at the end of "before you travel" (UX pass): a reader comes to read, and once the flight time
 * and the visa are known, booking is the next step. Before a word of the guide it was an ask without a reason.
 * Five sections: hero (PageHero, hero1) · before you go (Items) · the guide (resource1: article + contents card)
 * · three more guides (media cards, feature72) · app band (cta10).
 */
export default function Guide() {
  return (
    <PageShell page="guide" current="guides">
      <PageHero
        crumbs={guide.crumbs}
        title={guide.hero.title}
        lead={guide.hero.lead}
        media={
          <GuidePhoto
            slug={guide.slug}
            alt={plain(guide.hero.photoAlt)}
            ratio={16 / 9}
          />
        }
      />

      <Section
        id="facts"
        title={guide.facts.title}
        lead={guide.facts.lead}
        tone="muted"
      >
        <GuideFacts items={guide.facts.items} />
        <HandoffButton primary page="guide" placement="guide_facts" size="lg" className="mt-8 w-full sm:w-auto">
          {/* One name for the one action (critique): «خطّط رحلتك…» promised a planner the sheet doesn't have. */}
          {site.cta.open}
          <ArrowRight className="rtl:-scale-x-100" />
        </HandoffButton>
      </Section>

      <Section id="guide">
        <GuideArticle {...guide.article} />
      </Section>

      <Section
        id="more"
        title={guide.more.title}
        action={{ label: guide.more.all, href: "guides.html" }}
        tone="muted"
      >
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {guide.more.items.map((g) => (
            <li key={g.slug} className="flex">
              <MediaCard
                className="w-full"
                href="guide.html"
                title={g.name}
                text={g.line}
                layout="row"
                media={
                  // GuidePhoto scales a few photos inside its clipped box; the check would count the scaled <img> as overflow.
                  <div data-overflow-ok>
                    <GuidePhoto
                      slug={g.slug}
                      alt=""
                      need={g.name}
                      ratio={16 / 9}
                      className="md:rounded-b-none"
                    />
                  </div>
                }
              />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand page="guide" title={guide.band.title} text={guide.band.text} />
    </PageShell>
  )
}
