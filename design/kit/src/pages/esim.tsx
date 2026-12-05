import { ArrowRight, Globe, Phone } from "lucide-react"
import { esim } from "@/content/pages/esim"
import { site } from "@/content/site"
import { Bidi, plain } from "@/components/site/bidi"
import { EsimCheck } from "@/components/site/esim-check"
import { HandoffButton } from "@/components/site/handoff"
import { ScreenSlot } from "@/components/site/media"
import { PageShell, Section } from "@/components/site/page"
import { CtaBand, Faq, PageHero, Steps } from "@/components/site/sections"
import { Button } from "@/components/ui/button"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * eSIM. Reference: Holafly «ما هي شريحة eSIM وكيف تعمل؟» (the team's reference, docs/design/refs/holafly).
 * Seven sections in Holafly's order, without its benefits grid, its mid-page promo band and its pastel gradients:
 * the question hero (one product picture, one action) · how it works (Holafly: «nothing changes, your number stays»)
 * · the device check (#check) · install with a switch and steps (Holafly's method switch, merged with its iOS / Android
 * section) · SIM vs eSIM (system Table) · FAQ · the closing band.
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
        media={
          <div className="w-full max-w-md lg:mx-auto">
            <ScreenSlot slot={esim.hero.screen.slot} need={plain(esim.hero.screen.need)} ratio={4 / 3} />
          </div>
        }
      />

      <Section id="dual" title={esim.dual.title}>
        <div className="grid max-w-3xl gap-3 md:grid-cols-2">
          {esim.dual.items.map((it) => {
            const Icon = DUAL_ICON[it.id as keyof typeof DUAL_ICON]
            return (
              <Item key={it.id} variant="outline">
                <ItemMedia className="size-12 rounded-2xl bg-muted">
                  <Icon className="size-6" aria-hidden />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="text-lg font-semibold">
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
      </Section>

      <Section id="check" title={esim.check.title} tone="muted">
        <EsimCheck />
      </Section>

      <Section id="install" title={esim.install.title} lead={esim.install.lead}>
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
                <Steps steps={d.steps} />
              </div>
            </TabsContent>
          ))}
        </Tabs>
        <p className="mt-6 max-w-3xl text-base text-muted-foreground">
          <Bidi text={esim.install.method} />
        </p>
        <p className="mt-6 text-base text-muted-foreground">{esim.install.note}</p>
      </Section>

      <Section id="compare" title={esim.compare.title} tone="muted">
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
      </Section>

      <Section id="faq" title={esim.faq.title}>
        <div className="flex max-w-3xl flex-col gap-4">
          <Faq items={esim.faq.items} />
          {/* Answers first, then the human contact (A). */}
          <div className="flex flex-wrap items-center gap-x-3">
            <p className="text-base text-muted-foreground">{esim.faq.help}</p>
            <Button variant="link" className="px-0" asChild>
              <a href={esim.faq.contact.href}>
                {esim.faq.contact.label}
                <ArrowRight className="rtl:-scale-x-100" />
              </a>
            </Button>
          </div>
        </div>
      </Section>

      <CtaBand page="esim" title={esim.band.title} text={esim.band.text} />
    </PageShell>
  )
}
