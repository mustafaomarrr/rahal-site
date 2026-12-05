import { site } from "@/content/site"

/**
 * Help (max 7 sections): hero with the search · topics · questions by topic · contact · app band.
 * Reference: Klarna Customer service (Mobbin 8f3d7399): the title, ONE search field, then a grid of topic tiles.
 * Questions: @engine/data/faq.json, worded as on the A board (design/boards/frames/a-help.html).
 * Sources per string: LIVE / A / NEW (see content/site.ts). ✎ = waits for the team.
 * Cut from A: the «السفر للعراقيين» visa answers (no visa service; Q57) and the second WhatsApp row (a persona leftover, Q47).
 */
export type HelpQuestion = {
  id: string
  q: string
  a: string
  /** Numbered steps under the answer. */
  steps?: readonly string[]
  /** One link under the answer. */
  link?: { label: string; href: string }
  /** Actions the answer names (a number to call, WhatsApp), as 48px buttons. */
  actions?: readonly { label: string; href: string }[]
}

export type HelpGroup = {
  id: "general" | "booking" | "esim" | "payments" | "support"
  title: string
  items: HelpQuestion[]
}

const phone = "{+964 780 502 2222}" // LIVE
/** The two actions the support answers name (critique P1). «اتصل» is new wording (Q60); the number and WhatsApp link are live. */
const call = { label: `اتصل ${phone}`, href: "tel:+9647805022222" }
const whatsapp = { label: "واتساب", href: "https://wa.me/9647805022222" }

export const help = {
  hero: {
    title: "لديك سؤال؟", // LIVE (home FAQ block)
    lead: "اختار التصنيف وتلگى جوابك بسرعة.", // A (live: «اختر التصنيف واعثر على اجابتك بسرعة.»)
    search: "ابحث بالأسئلة", // A (placeholder, and the field's name)
    clear: "امسح البحث", // A
  },
  topics: {
    label: "تصنيفات الأسئلة", // A (name of the tile list)
    contact: "تواصل معنا", // LIVE (the last tile jumps to the contact rows)
  },
  questions: {
    title: "الأسئلة الشائعة", // LIVE
    none: "ما لگينا سؤال بهالكلمة.", // A
    reset: "امسح البحث", // A
    ask: "تواصل معنا", // A
    entry: "متطلبات الدخول", // LIVE (footer): says why the guides are offered when a visa search finds nothing (critique)
    /** Open on arrival: the hand-off question (A). */
    open: "start",
    /** Words that find each other in the search (A). Search data, never shown. */
    synonyms: [
      ["اقساط", "تقسيط", "قسط", "يقسط"],
      ["استرجاع", "استرداد", "الغاء"],
      ["رقم", "تلفون", "هاتف", "واتساب", "تواصل"], // critique: «رقم» found nothing
      ["ساعات", "دوام", "متى"],
      ["دينار", "دولار", "عملة", "فلوس"], // «دفع» dropped: it pulled in most answers (critique)
    ],
  },
  groups: [
    {
      id: "general",
      title: "عام", // LIVE
      items: [
        {
          id: "what",
          q: "ما هو رحّال؟", // LIVE
          a: "منصّة سفر إلكترونية داخل تطبيق {SuperQi}، توفر خدمات حجز الطيران والفنادق لجميع دول العالم، إضافة إلى شرائح الإنترنت والمكالمات الإلكترونية ({eSIM})، مع خدمة دعم متوفرة ✎ على مدار 24 ساعة لضمان تجربة حجز آمنة وسهلة.", // LIVE as edited on A (tour packages cut, Q6; hours ✎, Q12)
        },
        {
          id: "start",
          q: "شلون أفتح رحّال؟", // A
          a: "دوس «افتح رحّال بالتطبيق»، وبعدها:", // A
          steps: site.handoff.stepsPhone, // BRIEF
          link: { label: site.cta.noApp, href: "app.html" }, // A
        },
        {
          id: "why",
          q: "ما الذي يميز رحّال؟", // LIVE
          a: "رحّال مصمم خصيصاً للمسافر العراقي، يدعم المدفوعات المحلية ويتكامل مع {SuperQi}.", // LIVE (dash as a comma, A)
        },
      ],
    },
    {
      id: "booking",
      title: "الحجز والطيران", // A (live: «الحجز»)
      items: [
        {
          id: "book",
          q: "كيف أحجز تذكرة؟", // LIVE
          a: "من داخل رحّال في {SuperQi}، ومن خانة الطيران، اختر وجهتك وتاريخ السفر. قارن الأسعار وأتمّ الدفع مباشرة من داخل التطبيق. تذكرتك ستصل مباشرة في خانة «حجوزاتي».", // LIVE (spelling fixed on A)
        },
        {
          id: "change",
          q: "هل يمكنني تعديل حجزي؟",
          a: "نعم، وفقاً لسياسة الناقل. التفاصيل متاحة مع كل حجز قبل الدفع.",
        }, // LIVE
        {
          id: "docs",
          q: "ما هي المستندات المطلوبة؟",
          a: "تختلف حسب الوجهة. فريق رحّال يرشدك بشأن المستندات الضرورية.",
        }, // LIVE
      ],
    },
    {
      id: "esim",
      title: "{eSIM}", // A
      items: [
        {
          id: "sim",
          q: "لازم أطلع شريحتي الأصلية حتى أستخدم {eSIM}؟",
          a: "لا. الشريحة الإلكترونية تشتغل جنباً إلى جنب مع شريحتك الحالية، وتبقى شريحتك الأصلية بمكانها.",
        }, // LIVE
        {
          id: "buy",
          q: "شلون أشتري شريحة رحّال {eSIM}؟",
          a: "من داخل تطبيق {SuperQi} بضغطة زر. تختار الباقة المناسبة لوجهتك وتدفع بالدينار العراقي.",
        }, // LIVE («سوبر كي» as SuperQi, A)
        {
          id: "activate",
          q: "شوكت أقدر أفعّل الشريحة؟",
          a: "أول ما تهبط طيارتك وتوصل المطار، تقدر تفعّلها وتنربط بالإنترنت فوراً.",
        }, // LIVE
        {
          id: "calls",
          q: "الباقات بيها مكالمات لو إنترنت بس؟",
          a: "✎ الجواب بانتظار تأكيد الفريق",
        }, // LIVE question; answer ✎ as on the A eSIM board (Q14)
      ],
    },
    {
      id: "payments",
      title: "الدفع والأقساط", // A (live: «المدفوعات»)
      items: [
        {
          id: "methods",
          q: "ما هي طرق الدفع المتاحة؟", // LIVE
          a: "دفع مباشر عن طريق البطاقة أو المحفظة في {SuperQi}، أو الدفع بالأقساط للموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين.", // A (live answer, retirees added from the payments page)
        },
        {
          id: "who",
          q: "منو يكدر يقسّط حجزه؟", // A
          a: "الموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين، وعندهم بطاقة كي كارد ({Qi Card}) مفعلة بيها خدمة الدفع بالتقسيط. تقسّط المبلغ على 3، 5، أو 10 أشهر بدون فوائد حسب شروط الحملة، وتختار «الأقساط» كطريقة دفع من تخلص الطلب.", // A
          link: { label: "شلون تشتغل الأقساط", href: "payments.html" }, // A
        },
        {
          id: "refund",
          q: "كيف تتم عمليات الاسترداد؟",
          a: "تتم معالجة الاسترداد خلال {5-10} أيام عمل وفقاً لسياسة الإلغاء المحددة.",
        }, // LIVE
        {
          id: "safe",
          q: "هل معلوماتي المالية آمنة؟",
          a: "نعم. نستخدم بروتوكولات تشفير عالية المستوى وبوابات دفع معتمدة.",
        }, // LIVE
      ],
    },
    {
      id: "support",
      title: "الدعم", // LIVE
      items: [
        {
          id: "reach",
          q: "كيف أتواصل مع الدعم؟",
          a: `فريقنا متاح ✎ {24/7} عبر واتساب والتطبيق وأيضاً عبر البريد الإلكتروني. اتصل أو راسلنا على ${phone}.`,
          actions: [call, whatsapp],
        }, // LIVE (hours ✎, Q12)
        {
          id: "emergency",
          q: "ماذا أفعل في حالات الطوارئ؟",
          a: `تواصل فوراً مع خط طوارئ رحّال المتاح ✎ 24 ساعة. اتصل على ${phone}.`,
          actions: [call, whatsapp],
        }, // LIVE (hours ✎, Q12)
      ],
    },
  ] as HelpGroup[],
  contact: {
    title: "تواصل معنا", // LIVE
    lead: "✎ ساعات الدعم: بانتظار التأكيد (Q12)", // placeholder
    items: [
      {
        id: "whatsapp",
        title: "واتساب", // A (the channel's name, like the other rows; the question form read as a heading)
        text: phone,
        href: "https://wa.me/9647805022222",
      }, // A
      {
        id: "email",
        title: "البريد الإلكتروني",
        text: "{hello@rahal.net}",
        href: "mailto:hello@rahal.net",
      }, // A (LIVE address, footer)
      {
        id: "app",
        title: "فريق الدعم داخل التطبيق",
        text: "رحّال داخل تطبيق {SuperQi}",
      }, // A (opens the hand-off)
    ],
  },
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1, A spelling): «حمّل…» read as a separate app to download (critique)
    text: "احجز في أقل من دقيقتين، وادفع بالدينار أو بالأقساط.", // LIVE with the hamza fixed (app showcase, as on home)
  },
}
