import * as React from "react"
import { cn } from "cn"
import { ArrowRight, Check, Info, Smartphone, X } from "lucide-react"
import devices from "@engine/data/esim-devices.json"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { esim } from "@/content/pages/esim"
import { site } from "@/content/site"
import { Bidi } from "./bidi"
import { HandoffButton } from "./handoff"

/**
 * The eSIM device check (esim.html#check; the planner's eSIM tab links here). Page-specific, built from system parts only:
 * a plain Card (card style 2, like the planner's card) holding two Fields with a Select each (brand, then model) and one
 * muted Item for the answer (as in the hand-off dialog). Data: the engine's src/data/esim-devices.json (brand → models →
 * yes / no / depends on the version, manufacturer sources, Q28), read the same way as the site's EsimChecker.
 * Before a pick, the Item says how to check any phone by hand, so a phone missing from the list still gets an answer.
 */
type Support = "yes" | "no" | "region"
type Model = { id: string; name: string; esim: Support; note: { ar: string } | null }
type Brand = { id: string; nameAr: string; models: Model[] }

const BRANDS = (devices as unknown as { brands: Brand[] }).brands
const ICON = { yes: Check, no: X, region: Info } as const

export function EsimCheck() {
  const t = esim.check
  const [brandId, setBrandId] = React.useState("")
  const [modelId, setModelId] = React.useState("")
  const brand = BRANDS.find((b) => b.id === brandId)
  const model = brand?.models.find((m) => m.id === modelId)

  const Icon = model ? ICON[model.esim] : Smartphone
  const title = model ? t.verdict[model.esim] : t.how.title
  const lines = model
    ? model.esim === "region"
      ? [model.note?.ar ?? t.regionBody, t.how.text]
      : [model.note?.ar ?? ""].filter(Boolean)
    : [t.how.text]

  // A new answer scrolls clear of the phone's sticky bar (critique: the bar covered its last lines).
  const answer = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (!model) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    answer.current?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" })
  }, [model])

  return (
    <Card className="max-w-3xl">
      <CardContent className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="esim-brand" className="text-base">
              {t.brand.label}
            </FieldLabel>
            <Select
              value={brandId}
              onValueChange={(v) => {
                setBrandId(v)
                setModelId("")
              }}
            >
              <SelectTrigger id="esim-brand" className="w-full text-base">
                <SelectValue placeholder={t.brand.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {BRANDS.map((b) => (
                  <SelectItem key={b.id} value={b.id} className="min-h-12 text-base">
                    {b.nameAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field data-disabled={!brand}>
            <FieldLabel htmlFor="esim-model" className="text-base">
              {t.model.label}
            </FieldLabel>
            <Select value={modelId} onValueChange={setModelId} disabled={!brand}>
              <SelectTrigger id="esim-model" className="w-full text-base">
                <SelectValue placeholder={t.model.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {brand?.models.map((m) => (
                  <SelectItem key={m.id} value={m.id} className="min-h-12 text-base">
                    <bdi dir="ltr">{m.name}</bdi>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <div ref={answer} aria-live="polite" className="scroll-mb-28">
          {/* V2's enter-rise (MERGE-PLAN §2): a new answer rises 12px into place (keyed, so each answer enters once). */}
          <Item key={model ? `${model.id}-${model.esim}` : "how"} variant="muted" className={cn("items-start", model && "animate-in duration-320 ease-out fade-in slide-in-from-bottom-3")}>
            <ItemMedia className="size-10">
              <Icon className="size-6" aria-hidden />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="line-clamp-none text-lg font-semibold">
                <Bidi text={title} />
              </ItemTitle>
              {lines.map((line) => (
                <ItemDescription key={line} className="line-clamp-none text-base">
                  <Bidi text={line} />
                </ItemDescription>
              ))}
              {/* The answer leads somewhere (critique): yes or depends → the page's one action; no → a person to ask. */}
              {(model?.esim === "yes" || model?.esim === "region") && (
                <HandoffButton primary page="esim" placement="device_check" className="mt-3 self-start">
                  {site.cta.open}
                  <ArrowRight className="rtl:-scale-x-100" />
                </HandoffButton>
              )}
              {model?.esim === "no" && (
                <Button variant="link" className="mt-1 self-start px-0" asChild>
                  <a href={esim.faq.contact.href}>
                    {esim.faq.contact.label}
                    <ArrowRight className="rtl:-scale-x-100" />
                  </a>
                </Button>
              )}
            </ItemContent>
          </Item>
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-base text-muted-foreground">{t.disclaimer}</p>
      </CardFooter>
    </Card>
  )
}
