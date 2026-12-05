import * as React from "react"
import {
  ArrowRight,
  CardSim,
  CircleHelp,
  Headset,
  Mail,
  MessageCircle,
  PlaneTakeoff,
  Smartphone,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import { help, type HelpGroup, type HelpQuestion } from "@/content/pages/help"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { Bidi } from "@/components/site/bidi"
import { ContactList, SearchField, TopicGrid } from "@/components/site/help"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, PageHero } from "@/components/site/sections"
import { fold, score } from "@/lib/engine"

/**
 * Help. Reference: Klarna Customer service (Mobbin 8f3d7399): the title, ONE search field, a grid of topic tiles.
 * Five sections: hero with the search (PageHero, hero1) · topic tiles (plain Cards) · questions by topic
 * (an Accordion per topic, faq3) · contact (Items, contact7) · app band (cta10).
 * The search filters the questions as you type (Arabic folding from the engine, from two letters, with A's synonyms).
 */
const TOPIC_ICONS: Record<HelpGroup["id"], LucideIcon> = {
  general: CircleHelp,
  booking: PlaneTakeoff,
  esim: CardSim,
  payments: Wallet,
  support: Headset,
}
const CONTACT_ICONS: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
  email: Mail,
  app: Smartphone,
}

const SYNONYMS = help.questions.synonyms.map((group) => group.map(fold))

/** The folded query and its synonym variants; empty below two letters. */
function variants(query: string) {
  const q = fold(query)
  if (q.length < 2) return []
  const out = new Set([q])
  for (const group of SYNONYMS)
    for (const word of group)
      if (q.includes(word))
        for (const alt of group) out.add(q.replace(word, alt))
  return [...out]
}

const matches = (item: HelpQuestion, keys: string[]) =>
  keys.some((k) => score(k, [item.q, item.a, ...(item.steps ?? [])]) > 0)

export default function Help() {
  const [query, setQuery] = React.useState("")
  const keys = React.useMemo(() => variants(query), [query])
  const searching = keys.length > 0
  const groups = help.groups
    .map((g) => ({
      ...g,
      items: searching ? g.items.filter((it) => matches(it, keys)) : g.items,
    }))
    .filter((g) => g.items.length > 0)

  const topics = [
    ...help.groups.map((g) => ({
      id: g.id,
      title: g.title,
      href: `#topic-${g.id}`,
      icon: TOPIC_ICONS[g.id],
    })),
    {
      id: "contact",
      title: help.topics.contact,
      href: "#contact",
      icon: MessageCircle,
    },
  ]

  return (
    <PageShell page="help" current="help">
      <PageHero
        title={help.hero.title}
        lead={help.hero.lead}
        action={
          // The search is this page's main action: the "open" bar waits until it scrolls away (one action per screen).
          <div data-cta="" className="w-full sm:w-xl">
            <SearchField
              value={query}
              onChange={setQuery}
              label={help.hero.search}
              clearLabel={help.hero.clear}
              className="w-full"
            />
          </div>
        }
      />

      {!searching && (
        <Section id="topics" className="pt-4 lg:pt-0">
          <TopicGrid label={help.topics.label} items={topics} />
        </Section>
      )}

      <Section id="questions" title={help.questions.title} tone="muted">
        {groups.length > 0 && (
          <div className="flex flex-col gap-10 lg:gap-14">
            {groups.map((g) => (
              <div
                key={g.id}
                id={`topic-${g.id}`}
                className="grid scroll-mt-20 gap-4 lg:scroll-mt-28 lg:grid-cols-3 lg:gap-12"
              >
                <h3 className="text-xl font-semibold">
                  <Bidi text={g.title} />
                </h3>
                <Accordion
                  type="single"
                  collapsible
                  defaultValue={
                    g.items.some((it) => it.id === help.questions.open)
                      ? help.questions.open
                      : undefined
                  }
                  className="bg-background lg:col-span-2"
                >
                  {g.items.map((it) => (
                    <AccordionItem key={it.id} value={it.id}>
                      <AccordionTrigger className="text-base font-semibold hover:no-underline">
                        <Bidi text={it.q} />
                      </AccordionTrigger>
                      <AccordionContent className="text-base text-muted-foreground">
                        <p>
                          <Bidi text={it.a} />
                        </p>
                        {it.steps && (
                          <ol className="mt-2 flex list-inside list-decimal flex-col gap-1 marker:text-foreground">
                            {it.steps.map((s) => (
                              <li key={s}>
                                <Bidi text={s} />
                              </li>
                            ))}
                          </ol>
                        )}
                        {it.actions && (
                          <span className="mt-3 flex flex-wrap gap-2">
                            {it.actions.map((a) => (
                              <Button key={a.href} variant="outline" asChild>
                                <a href={a.href}>
                                  <Bidi text={a.label} />
                                </a>
                              </Button>
                            ))}
                          </span>
                        )}
                        {it.link && (
                          <Button
                            variant="link"
                            className="mt-1 px-0 no-underline hover:underline"
                            asChild
                          >
                            <a href={it.link.href}>
                              <Bidi text={it.link.label} />
                              <ArrowRight className="rtl:-scale-x-100" />
                            </a>
                          </Button>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        )}
        {/* Only the "nothing found" message is announced, not every keystroke's list. */}
        <div aria-live="polite">
          {groups.length === 0 && (
            <Empty className="rounded-2xl bg-background p-8">
              <EmptyHeader>
                <EmptyTitle className="text-xl font-semibold">
                  {help.questions.none}
                </EmptyTitle>
              </EmptyHeader>
              <EmptyContent className="flex-row flex-wrap justify-center gap-2">
                <Button variant="outline" onClick={() => setQuery("")}>
                  {help.questions.reset}
                </Button>
                <Button variant="ghost" asChild>
                  <a href="#contact">{help.questions.ask}</a>
                </Button>
                {/* Visa and entry questions live in the guides (Rahal issues no visas): the live label says why. */}
                <Button variant="ghost" asChild>
                  <a href="guides.html">{help.questions.entry}</a>
                </Button>
              </EmptyContent>
            </Empty>
          )}
        </div>
      </Section>

      <Section id="contact" title={help.contact.title} lead={help.contact.lead}>
        <ContactList
          page="help"
          items={help.contact.items.map((c) => ({
            ...c,
            icon: CONTACT_ICONS[c.id],
          }))}
        />
      </Section>

      <CtaBand page="help" title={help.band.title} text={help.band.text} />
    </PageShell>
  )
}
