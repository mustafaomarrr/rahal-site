import * as React from "react"
import { ArrowRight } from "lucide-react"
import type { GuideBlock } from "@/content/pages/guide"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import { Bidi } from "./bidi"

/*
 * Guide board parts. Built only from system components; no copy here.
 * Three text sizes per section: H2 (text-2xl), titles (text-xl / text-lg), body (text-base).
 */

/**
 * Before you go. Structure: Tripadvisor's "Know before you go" (short facts under one heading), as system Items:
 * what it is, the short answer, one line from the guide.
 */
export function GuideFacts({
  items,
}: {
  items: readonly { id: string; label: string; value: string; text: string }[]
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      {items.map((f) => (
        <li key={f.id} className="flex">
          <Item variant="outline" className="items-start bg-background">
            <ItemContent className="gap-1">
              <ItemDescription className="line-clamp-none text-base">
                <Bidi text={f.label} />
              </ItemDescription>
              <ItemTitle className="line-clamp-none w-auto text-lg font-semibold">
                <Bidi text={f.value} />
              </ItemTitle>
              <ItemDescription className="line-clamp-none text-base">
                <Bidi text={f.text} />
              </ItemDescription>
            </ItemContent>
          </Item>
        </li>
      ))}
    </ul>
  )
}

type Qa = Extract<GuideBlock, { t: "qa" }>

/**
 * The guide as plain headed text. Source: shadcnblocks resource1 (the article, with a sidebar card beside it on
 * desktop), without its download and share boxes: the sidebar is the guide's own contents, and it stays in view.
 * On phones the contents card is left out; the sections follow one another.
 */
export function GuideArticle({
  title,
  toc,
  intro,
  sections,
  faq,
  sources,
}: {
  title: string
  toc: string
  intro: GuideBlock[]
  sections: { id: string; title: string; blocks: GuideBlock[] }[]
  faq: { id: string; title: string; items: Qa[] }
  sources: string
}) {
  const contents = [...sections, faq]
  // The section being read: the last heading to cross a line 25% down the screen (scroll-spy, critique).
  const [reading, setReading] = React.useState<string>()
  React.useEffect(() => {
    const heads = contents.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setReading(e.target.id)
      },
      { rootMargin: "-20% 0px -75% 0px" }
    )
    heads.forEach((h) => io.observe(h))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <aside className="hidden lg:col-span-3 lg:block">
        <Card size="sm" className="sticky top-28 gap-2">
          <CardHeader>
            <CardTitle id="toc-title" className="text-base font-semibold">
              {toc}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-2">
            <nav aria-labelledby="toc-title">
              <ul className="flex flex-col">
                {contents.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={reading === s.id ? "location" : undefined}
                      className="flex min-h-12 items-center rounded-xl px-2 text-base text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=location]:bg-muted aria-[current=location]:font-semibold aria-[current=location]:text-foreground"
                    >
                      <Bidi text={s.title} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </CardContent>
        </Card>
      </aside>

      {/* About 75 characters a line on desktop (the detector counted 90–100 at 42rem). */}
      <article
        aria-labelledby="guide-title"
        className="max-w-2xl text-base lg:col-span-7 lg:col-start-5 lg:max-w-[33rem]"
      >
        <h2 id="guide-title" className="text-2xl font-semibold">
          <Bidi text={title} />
        </h2>
        {/* Phones: the same contents, folded, under the article's title (an 8-screen text needs a way to jump; inside the
            article, its heading sits under the title in the outline, critique). */}
        <Accordion type="single" collapsible className="mt-4 lg:hidden">
          <AccordionItem value="toc">
            <AccordionTrigger className="text-base font-semibold hover:no-underline">{toc}</AccordionTrigger>
            <AccordionContent>
              <nav aria-label={toc}>
                <ul className="flex flex-col">
                  {contents.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="flex min-h-12 items-center text-base text-muted-foreground hover:text-foreground">
                        <Bidi text={s.title} />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        {intro.map((b, i) => (
          <Block key={i} block={b} />
        ))}
        {sections.map((s) => (
          <div key={s.id}>
            <h3
              id={s.id}
              className="mt-12 scroll-mt-20 text-xl font-semibold lg:scroll-mt-28"
            >
              <Bidi text={s.title} />
            </h3>
            {s.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        ))}
        <h3
          id={faq.id}
          className="mt-12 mb-4 scroll-mt-20 text-xl font-semibold lg:scroll-mt-28"
        >
          <Bidi text={faq.title} />
        </h3>
        <Accordion type="single" collapsible>
          {faq.items.map((qa) => (
            <AccordionItem key={qa.q} value={qa.q}>
              <AccordionTrigger className="text-base font-semibold hover:no-underline">
                <Bidi text={qa.q} />
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                <Bidi text={qa.a} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-10 text-base text-muted-foreground">
          <Bidi text={sources} />
        </p>
      </article>
    </div>
  )
}

/** One piece of the live guide's text. */
function Block({ block: b }: { block: GuideBlock }) {
  switch (b.t) {
    case "p":
      return (
        <p className="mt-4">
          <Bidi text={b.text} />
        </p>
      )
    case "h3":
      return (
        <p className="mt-6 font-semibold">
          <Bidi text={b.text} />
        </p>
      )
    case "list":
      return (
        <ul className="mt-4 flex list-disc flex-col gap-2 ps-5 marker:text-muted-foreground">
          {b.items.map((it) => (
            <li key={it}>
              <Bidi text={it} />
            </li>
          ))}
        </ul>
      )
    case "kv":
      return (
        <div className="mt-4">
          <p>
            <span className="font-semibold">
              <Bidi text={b.label} />:
            </span>{" "}
            <Bidi text={b.text} />
          </p>
          {b.link && (
            <Button variant="link" className="px-0" asChild>
              <a href={b.link.href}>
                <Bidi text={b.link.label} />
                <ArrowRight className="rtl:-scale-x-100" />
              </a>
            </Button>
          )}
        </div>
      )
    case "tip":
      return (
        // A note, not a quotation, and a tint instead of a bar down one side (craft floor).
        <aside role="note" className="mt-6 rounded-2xl bg-muted p-4">
          <p className="font-semibold">
            <Bidi text={b.title} />
          </p>
          <p className="mt-1 text-muted-foreground">
            <Bidi text={b.text} />
          </p>
        </aside>
      )
    case "qa":
      return null
  }
}
