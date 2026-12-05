import data from "virtual:guides" // the slice of @engine/data/guides.json these boards need (vite.config.ts)
import { site } from "@/content/site"

/**
 * Guide index (max 7 sections): hero with the search · all 34 guides · app band.
 * Reference: KAYAK Explore destinations (Mobbin b9160f28): a heading, then a grid of destination cards
 * (photo, name, one line). KAYAK's filter sidebar and prices are left out.
 * Cards: @engine/data/guides.json (country and tagline are LIVE). Sources per string: LIVE / A / NEW.
 */
type GuideRow = {
  slug: string
  sort: number
  country: { ar: string; en: string }
  tagline: { ar: string }
}

/** Order (A, Q57): home's four first, then alphabetical in Arabic (critique: the CMS order couldn't be guessed; Lebanon sat after Cape Verde). */
const FIRST = ["turkiye", "united-arab-emirates", "georgia", "jordan"]

/** A's fix of one live tagline (grammar). */
const TAGLINE_FIX: Record<string, string> = {
  netherlands: "قنوات، دراجات، عيش مثل الهولنديين.", // A
}

/** More search words per guide (A): other spellings and the cities each guide mentions. Search data, never shown. */
const KEYS: Record<string, string> = {
  turkiye: "turkey تركية تركيه اسطنبول إسطنبول أنقرة بورصة طرابزون",
  "united-arab-emirates":
    "united arab emirates emirates دبي أبوظبي الشارقة رأس الخيمة",
  georgia: "تبليسي باتومي كوتايسي",
  jordan: "عمّان البتراء العقبة وادي رم البحر الميت",
  maldives: "ماليه",
  malaysia: "كوالالمبور لنكاوي بينانغ",
  iran: "طهران مشهد أصفهان شيراز تبريز قم",
  thailand: "بانكوك بوكيت شيانغ ماي",
  egypt: "القاهرة الإسكندرية شرم الشيخ الغردقة الأقصر أسوان",
  azerbaijan: "باكو شكي غابالا",
  syria: "دمشق حلب اللاذقية حمص",
  qatar: "الدوحة",
  indonesia: "بالي جاكرتا يوجياكارتا لومبوك",
  "united-kingdom": "britain england uk لندن مانشستر برمنغهام",
  france: "باريس نيس ليون مرسيليا",
  italy: "روما ميلانو فلورنسا البندقية نابولي",
  canada: "تورنتو فانكوفر مونتريال أوتاوا",
  mexico: "مكسيكو سيتي كانكون",
  netherlands: "أمستردام روتردام لاهاي",
  greece: "أثينا سانتوريني ميكونوس كريت",
  usa: "usa america نيويورك واشنطن ميشيغان ديربورن شيكاغو",
  bahrain: "المنامة المحرق",
  india: "دلهي مومباي جايبور كيرلا",
  lebanon: "بيروت بعلبك",
  sweden: "ستوكهولم غوتنبرغ مالمو",
  japan: "طوكيو كيوتو أوساكا",
  portugal: "لشبونة بورتو",
  russia: "موسكو سانت بطرسبرغ قازان",
  "cape-verde": "برايا سال مينديلو",
  "saudi-arabia": "الرياض جدة مكة العلا الدمام",
  germany: "برلين ميونخ فرانكفورت هامبورغ",
  spain: "مدريد برشلونة إشبيلية غرناطة فالنسيا",
  morocco: "مراكش الرباط الدار البيضاء فاس طنجة شفشاون",
  argentina: "بوينس آيرس",
}

/** A ends every tagline with a full stop; some live ones have none. */
const sentence = (text: string) => (/[.؟!]$/.test(text) ? text : `${text}.`)

const byName = new Intl.Collator("ar")
const order = (a: GuideRow, b: GuideRow) => {
  const fa = FIRST.indexOf(a.slug)
  const fb = FIRST.indexOf(b.slug)
  if (fa >= 0 || fb >= 0) return (fa >= 0 ? fa : FIRST.length) - (fb >= 0 ? fb : FIRST.length)
  return byName.compare(a.country.ar, b.country.ar)
}

export type GuideCard = {
  slug: string
  name: string
  line: string
  keys: string[]
}

export const guides = {
  crumbs: [
    { label: site.crumbs.home, href: "home.html" },
    { label: site.crumbs.guides },
  ], // A
  hero: {
    title: "سافر مثل أهلها", // LIVE (guide index title)
    lead: "أدلة 34 بلد، مكتوبة للمسافر العراقي.", // A
    search: "ابحث عن بلد", // A (placeholder, and the field's name)
    clear: "امسح البحث", // A
  },
  none: "ما لگينا هالبلد. جرّب اسم بلد ثاني.", // A
  reset: "امسح البحث", // A
  /** Every guide links to the one guide board (the template, filled with Türkiye). */
  href: "guide.html",
  items: [...(data as GuideRow[])]
    .sort(order)
    .map((g): GuideCard => ({
      slug: g.slug,
      name: g.country.ar, // LIVE
      line: TAGLINE_FIX[g.slug] ?? sentence(g.tagline.ar), // LIVE (A's full stops and one fix)
      keys: [g.country.ar, g.country.en, g.tagline.ar, KEYS[g.slug] ?? ""],
    })),
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1, A spelling): «حمّل…» read as a separate app to download (critique)
    text: "احجز في أقل من دقيقتين، وادفع بالدينار أو بالأقساط.", // LIVE with the hamza fixed (app showcase, as on home)
  },
}
