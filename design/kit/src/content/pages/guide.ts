import data from "virtual:guides" // the slice of @engine/data/guides.json these boards need (vite.config.ts)
import { site } from "@/content/site"

/**
 * The guide template, filled with Türkiye (max 7 sections): hero · before you go · the guide · more guides · app band.
 * Reference: Tripadvisor's Rome guide (Mobbin f8c4618f, e68efbc7, ee4017ed): breadcrumb, the photo beside the H1,
 * one line and ONE action; then "Know before you go" as short headed facts; then the guide as plain headed text.
 * The guide text is the live guide (@engine/data/guides.json, Iraqi dialect, LIVE), with the edits listed below.
 * Sources per string: LIVE / A / NEW (see content/site.ts).
 */
export type GuideBlock =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "list"; items: string[] }
  | {
      t: "kv"
      label: string
      text: string
      link?: { label: string; href: string }
    }
  | { t: "tip"; title: string; text: string }
  | { t: "qa"; q: string; a: string }

type LiveSection = {
  id: string
  kind: string
  title: string
  items: GuideBlock[]
}
type LiveGuide = {
  slug: string
  country: { ar: string }
  tagline: { ar: string }
  body: {
    ar: {
      title: string
      intro: GuideBlock[]
      sections: LiveSection[]
      sources: string
    }
  }
}

const all = data as unknown as LiveGuide[]
const byslug = (slug: string) => all.find((g) => g.slug === slug)!
const live = byslug("turkiye")

/**
 * Copy rules for live text: Latin runs go in {braces} (rendered isolated by <Bidi>), "…" quotes become «…» (A).
 * A run is Latin words (dots only inside a word, so a sentence's full stop stays outside) and the numbers between them.
 */
const LATIN_RUN =
  /[A-Za-z][\w'’-]*(?:\.\w+)*(?:\s+(?:[A-Za-z][\w'’-]*(?:\.\w+)*|\d+))*/g
const isolate = (text: string) =>
  text.replace(/"([^"]+)"/g, "«$1»").replace(LATIN_RUN, (run) => `{${run}}`)
const clean = (b: GuideBlock): GuideBlock => {
  switch (b.t) {
    case "p":
    case "h3":
      return { ...b, text: isolate(b.text) }
    case "list":
      return { ...b, items: b.items.map(isolate) }
    case "kv":
      return { ...b, label: isolate(b.label), text: isolate(b.text) }
    case "tip":
      return { ...b, title: isolate(b.title), text: isolate(b.text) }
    case "qa":
      return { ...b, q: isolate(b.q), a: isolate(b.a) }
  }
}

/**
 * Edits to the live guide (each logged in the report):
 * - Shown in the live order; «اسمع البلد قبل ما توصلها» needs the music player (no tracks in the data) and
 *   «قبل ما تسافر إلى تركيا» is empty on the live page (its title heads the facts section instead).
 * - «للمسافر العراقي»: the visa summary, its list and the link to the visa guide are cut (Rahal offers no visas; the
 *   entry rule itself stays in the facts, as the guide says it). The internet line keeps its first sentence and links
 *   to Rahal eSIM instead of the ended free-eSIM offer (Q57), as on A.
 * - FAQ: «هل تركيا تحتاج فيزا للعراقيين؟» is cut (it points to the visa guide; the facts carry the entry rule).
 */
const SHOWN = [
  "people",
  "cost",
  "transport",
  "food",
  "places",
  "rules",
  "housing",
  "iraqi",
  "opinion",
]
const VISA_FAQ = "هل تركيا تحتاج فيزا للعراقيين؟"
const INTERNET = {
  t: "kv",
  label: "الإنترنت", // LIVE
  text: "الشريحة التركية المحلية صارت غالية على الزوار وتحتاج تسجيل.", // LIVE (first sentence only, A)
  link: { label: "تفاصيل رحّال {eSIM}", href: "esim.html" }, // A
} as const satisfies GuideBlock

const iraqiBlocks = (items: GuideBlock[]) =>
  items
    .filter((b) => b.t === "kv" || b.t === "tip")
    .map((b) =>
      b.t === "kv" && b.label === INTERNET.label ? INTERNET : clean(b)
    )

const sections = live.body.ar.sections
const faq = sections.find((s) => s.kind === "faq")!

export const guide = {
  slug: live.slug,
  crumbs: [
    { label: site.crumbs.home, href: "home.html" },
    { label: site.crumbs.guides, href: "guides.html" },
    { label: live.country.ar }, // LIVE
  ], // A
  hero: {
    title: "دليل تركيا", // A
    lead: live.tagline.ar, // LIVE
    action: "خطّط رحلتك لتركيا", // A (the guide board's planner heading; Tripadvisor's one "Plan your trip")
    photoAlt: "غروب الشمس خلف مسجد في إسطنبول", // A (Q60): the live alt described a ferry the photo doesn't show (critique)
  },
  facts: {
    title: "قبل ما تسافر إلى تركيا", // LIVE (the guide's own section title)
    lead: "آخر تحديث: حزيران 2026", // LIVE (the guide's sources line)
    items: [
      {
        id: "flights",
        label: "الطيران",
        value: "ساعتين ونص إلى ثلاث ساعات",
        text: "رحلات مباشرة يومية من بغداد وأربيل والنجف والبصرة والسليمانية",
      }, // A (from the guide)
      // A (the guide's own entry rule; no visa service). The word joiner (U+2060) keeps «15–49» on one line: a break inside the LTR run reorders it.
      {
        id: "entry",
        label: "الفيزا للجواز العراقي",
        value: "تحتاج فيزا مسبقة ({15–\u206049} سنة)",
        text: "تحت 15 سنة، أو 50 وفوق: ما تحتاج فيزا.",
      },
      {
        id: "money",
        label: "الفلوس",
        value: "الليرة التركية",
        text: "البطاقات العراقية الدولية تشتغل بأغلب المحلات والمطاعم",
      }, // A (from the guide)
      {
        id: "language",
        label: "اللغة",
        value: "التركية",
        text: "أغلب الأتراك ما يحچون غير التركية",
      }, // A (from the guide)
    ],
  },
  article: {
    title: isolate(live.body.ar.title), // LIVE («سافر مثل أهل تركيا»)
    toc: "بهذا الدليل", // A
    intro: live.body.ar.intro.map(clean), // LIVE
    sections: SHOWN.map((id) => sections.find((s) => s.id === id)!).map(
      (s) => ({
        id: s.id,
        title: isolate(s.title), // LIVE
        blocks: s.kind === "iraqi" ? iraqiBlocks(s.items) : s.items.map(clean), // LIVE (edits above)
      })
    ),
    faq: {
      id: "faq",
      title: faq.title, // LIVE
      items: faq.items
        .filter(
          (b): b is Extract<GuideBlock, { t: "qa" }> =>
            b.t === "qa" && b.q !== VISA_FAQ
        )
        .map((b) => clean(b) as Extract<GuideBlock, { t: "qa" }>), // LIVE
    },
    sources: isolate(live.body.ar.sources), // LIVE
  },
  more: {
    title: "جيران تركيا", // A
    all: "كل الأدلة", // A
    items: ["georgia", "iran", "azerbaijan"].map((slug) => ({
      slug,
      name: byslug(slug).country.ar,
      line: byslug(slug).tagline.ar,
    })), // A (the first three of A's four), LIVE names and taglines
  },
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1, A spelling): «حمّل…» read as a separate app to download (critique)
    text: "احجز في أقل من دقيقتين، وادفع بالدينار أو بالأقساط.", // LIVE with the hamza fixed (app showcase, as on home)
  },
}
