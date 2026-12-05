import * as React from "react"
import { guides } from "@/content/pages/guides"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { SearchField } from "@/components/site/help"
import { GuidePhoto } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, MediaCard, PageHero } from "@/components/site/sections"
import { fold, score } from "@/lib/engine"

/**
 * Guide index. Reference: KAYAK Explore destinations (Mobbin b9160f28): a heading, then a grid of
 * destination cards, each a photo, the name and one line. Three sections: hero with the search
 * (PageHero, hero1) · all 34 guides as media cards (feature72; grid from blog7) · app band (cta10).
 * The search filters the cards as you type (engine folding: names, other spellings, cities, taglines).
 */
export default function Guides() {
  const [query, setQuery] = React.useState("")
  const q = fold(query)
  const shown = q
    ? guides.items
        .map((g) => ({ g, s: score(q, g.keys) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)
        .map((r) => r.g)
    : guides.items

  return (
    <PageShell page="guides" current="guides">
      <PageHero
        crumbs={guides.crumbs}
        title={guides.hero.title}
        lead={guides.hero.lead}
        action={
          // The search is this page's main action: the "open" bar waits until it scrolls away (one action per screen).
          <div data-cta="" className="w-full sm:w-xl">
            <SearchField
              value={query}
              onChange={setQuery}
              label={guides.hero.search}
              clearLabel={guides.hero.clear}
              className="w-full"
            />
          </div>
        }
      />

      <Section id="guides" className="pt-4 lg:pt-0">
        {shown.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {shown.map((g) => (
              <li key={g.slug} className="flex">
                <MediaCard
                  level="h2"
                  compact
                  className="w-full"
                  href={guides.href}
                  title={g.name}
                  text={g.line}
                  media={
                    // GuidePhoto scales five photos inside its clipped box; the check would count the scaled <img> as overflow.
                    <div data-overflow-ok>
                      <GuidePhoto
                        slug={g.slug}
                        alt=""
                        need={g.name}
                        ratio={4 / 3}
                        className="rounded-b-none"
                      />
                    </div>
                  }
                />
              </li>
            ))}
          </ul>
        )}
        {/* Only the "nothing found" message is announced, not every keystroke's grid. */}
        <div aria-live="polite">
          {shown.length === 0 && (
            <Empty className="rounded-2xl bg-muted p-8">
              <EmptyHeader>
                <EmptyTitle className="text-lg font-semibold">
                  {guides.none}
                </EmptyTitle>
              </EmptyHeader>
              <EmptyContent>
                <Button variant="outline" onClick={() => setQuery("")}>
                  {guides.reset}
                </Button>
              </EmptyContent>
            </Empty>
          )}
        </div>
      </Section>

      <CtaBand
        page="guides"
        title={guides.band.title}
        text={guides.band.text}
      />
    </PageShell>
  )
}
