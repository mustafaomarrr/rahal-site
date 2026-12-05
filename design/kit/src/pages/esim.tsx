import { ArrowRight, Globe, Phone } from "lucide-react"
import { esim } from "@/content/pages/esim"
import { site } from "@/content/site"
import { Bidi, plain } from "@/components/site/bidi"
import { EsimCheck } from "@/components/site/esim-check"
import { HandoffButton } from "@/components/site/handoff"
import { ScreenSlot } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, Faq, PageHero, Steps } from "@/components/site/sections"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * eSIM. Reference: Holafly «ما هي شريحة eSIM وكيف تعمل؟» (the team's reference, docs/design/refs/holafly).
 * Seven sections in the order a buyer's questions come (UX pass), without Holafly's benefits grid, mid-page promo
 * band and pastel gradients: the question hero (one product picture, one action) · how to get it (the live four
 * steps; Holafly's "how it works" slot) · the device check (#check, step 1) · SIM vs eSIM (the two-SIM point, then the
 * system Table) · install with a switch and steps (after buying) · FAQ · the closing band.
 */
const DUAL_ICON = { iraqi: Phone, esim: Globe } as const

export default function Esim() {
  return (
    <PageShell page="esim" current="esim">
      <PageHero
        title={esim.hero.title}
        lead={esim.hero.lead}
        action={
          <HandoffButton primary page="esim" placement="hero" size="lg">
            {site.cta.open}
            <ArrowRight className="rtl:-scale-x-100" />
          </HandoffButton>
        }
        // The first worry (critique): "do I lose my Iraqi number?" Answered under the action, as plain rows.
        below={<DualSims />}
        media={
          <div className="w-full max-w-md lg:mx-auto">
            <ScreenSlot slot={esim.hero.screen.slot} need={plain(esim.hero.screen.need)} ratio={4 / 3} />
          </div>
        }
      />

      <Section id="steps" title={esim.steps.title} tone="muted">
        <Steps steps={esim.steps.items} />
      </Section>

      <Section id="check" title={esim.check.title} layout="split">
        <EsimCheck />
      </Section>

      <Section id="compare" title={esim.compare.title} tone="muted" layout="split">
        <CompareTable />
      </Section>

      <Section id="install" title={esim.install.title} lead={esim.install.lead} layout="split">
        <p className="mb-6 max-w-3xl text-base text-muted-foreground">
          <Bidi text={esim.install.method} />
        </p>
        <Tabs defaultValue={esim.install.devices[0].id} className="gap-6">
          <TabsList aria-label={esim.install.label} className="w-full sm:w-fit">
            {esim.install.devices.map((d) => (
              <TabsTrigger key={d.id} value={d.id} className="px-6 text-base">
                {d.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {esim.install.devices.map((d) => (
            <TabsContent key={d.id} value={d.id} className="text-base">
              {/* Four steps: two per row on tablets, one row on desktop (Steps' own grid is three wide). */}
              <div>
                <Steps steps={d.steps} twoUp />
              </div>
            </TabsContent>
          ))}
        </Tabs>
        <p className="mt-6 text-base text-muted-foreground">{esim.install.note}</p>
      </Section>

      <Section id="faq" title={esim.faq.title} tone="muted" layout="split">
        <Faq items={esim.faq.items} help={{ text: esim.faq.help, contact: esim.faq.contact }} />
      </Section>

      <CtaBand page="esim" title={esim.band.title} text={esim.band.text} />
    </PageShell>
  )
}

/** "Your Iraqi number keeps working": two plain rows under the hero's action (critique: the first worry, answered first). */
function DualSims() {
  return (
    <div className="flex w-full flex-col gap-1 sm:w-auto">
      <p className="text-base font-semibold">
        <Bidi text={esim.dual.title} />
      </p>
      <div className="flex flex-wrap gap-x-6">
        {esim.dual.items.map((it) => {
          const Icon = DUAL_ICON[it.id as keyof typeof DUAL_ICON]
          return (
            <Item key={it.id} className="px-0 py-1">
              <ItemMedia>
                <Icon className="size-5 text-muted-foreground" aria-hidden />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="text-base font-semibold">
                  <Bidi text={it.title} />
                </ItemTitle>
                <ItemDescription className="text-base">
                  <Bidi text={it.text} />
                </ItemDescription>
              </ItemContent>
            </Item>
          )
        })}
      </div>
    </div>
  )
}

/** SIM vs eSIM (system Table) and the coverage line: the comparison's body. */
function CompareTable() {
  return (
        <div className="flex max-w-3xl flex-col gap-6">
          <Table className="text-base">
            <TableCaption className="text-start text-base">{esim.compare.note}</TableCaption>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableCell className="w-[30%]" />
                <TableHead scope="col" className="whitespace-normal text-muted-foreground">
                  <Bidi text={esim.compare.cols.sim} />
                </TableHead>
                <TableHead scope="col" className="whitespace-normal">
                  <Bidi text={esim.compare.cols.esim} />
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {esim.compare.rows.map((r) => (
                <TableRow key={r.what} className="hover:bg-transparent">
                  <TableHead scope="row" className="h-auto py-4 align-top whitespace-normal font-semibold">
                    {r.what}
                  </TableHead>
                  <TableCell className="py-4 align-top whitespace-normal text-muted-foreground">
                    <Bidi text={r.sim} />
                  </TableCell>
                  <TableCell className="py-4 align-top whitespace-normal font-semibold">
                    <Bidi text={r.esim} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Item className="px-0">
            <ItemMedia className="size-12 rounded-2xl bg-background">
              <Globe className="size-6" aria-hidden />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="line-clamp-none text-base font-semibold">
                <Bidi text={esim.compare.coverage} />
              </ItemTitle>
              <ItemDescription className="line-clamp-none text-base">{esim.compare.coverageTodo}</ItemDescription>
            </ItemContent>
          </Item>
        </div>
  )
}
