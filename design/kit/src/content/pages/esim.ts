/**
 * eSIM (max 7 sections). Reference: Holafly «ما هي شريحة eSIM وكيف تعمل؟» (team reference, docs/design/refs/holafly):
 * hero · how it works (the dual-SIM message) · device check (#check) · install (iPhone / Android) · SIM vs eSIM · FAQ · app band.
 * Sources per string: LIVE / A / BRIEF / EDU / NEW (see content/site.ts).
 *   EDU = educational text from manufacturer documentation (src/i18n/esim.ts, src/i18n/pages/esim-page.ts), waiting for Q20.
 * Each fact lives in one place: the Iraqi number in «dual», paying in dinar in the table, activating on landing in install step 4.
 * Calls and SMS wait for Q14, the country list for Q33.
 */
export const esim = {
  hero: {
    title: "شنو هي شريحة رحّال {eSIM}؟", // LIVE (blog/what-is-rahal-esim)
    lead: "شريحة إلكترونية مدمجة توفرلك باقات إنترنت دولية تشتغل بأي مكان بالعالم تقريباً.", // A (LIVE post, internet only until Q14)
    screen: { slot: "esim-home", need: "رحّال {eSIM} داخل {SuperQi}" }, // A (alt of the eSIM screen); a placeholder until Q34
  },
  /**
   * How to get it, straight after the hero (UX pass): the live eSIM page's "أربع خطوات قبل الإقلاع". The page explained
   * eSIM but not how to buy it in Rahal. Titles are A (short names for each live line); the lines are LIVE.
   */
  steps: {
    title: "أربع خطوات قبل الإقلاع", // LIVE
    items: [
      { title: "تأكّد من تلفونك", text: "تأكّد أن هاتفك يدعم الـ {eSIM}. معظم الهواتف الحديثة تدعمها، لكن تحقق من الإعدادات قبل الشراء." }, // A + LIVE
      { title: "ادخل على رحّال {eSIM}", text: "افتح تطبيق {SuperQi} وادخل على رحّال {eSIM}." }, // A + LIVE
      { title: "اختار باقتك", text: "اختر وجهتك والباقة التي تناسبك من حيث الحجم والمدة." }, // A + LIVE
      { title: "ادفع وفعّل", text: "أكمل الدفع مباشرة من التطبيق وستصلك تفاصيل التفعيل فورًا." }, // A + LIVE
    ],
  },
  /** Under the hero's line (critique A2-F34): "your Iraqi number keeps working" is the first worry, so it is answered first. */
  dual: {
    title: "تلفونك يشغّل الشريحتين بنفس الوقت", // A (LIVE service page, shortened)
    items: [
      { id: "iraqi", title: "رقمك العراقي", text: "للمكالمات" }, // A (LIVE service page)
      { id: "esim", title: "{eSIM}", text: "للإنترنت بالخارج" }, // A (LIVE service page)
    ],
  },
  check: {
    title: "هل تلفونك يدعم {eSIM}؟", // A (BRIEF)
    brand: { label: "شركة التلفون", placeholder: "اختار الشركة" }, // NEW
    model: { label: "الموديل", placeholder: "اختار الموديل" }, // NEW
    how: {
      title: "شلون تتأكد من تلفونك", // EDU
      text: "افتح الإعدادات ← الخلوي (آيفون) أو الاتصالات ← مدير بطاقات {SIM} (أندرويد). إذا لگيت «إضافة {eSIM}»، تلفونك يدعمها. أو اطلب {*#06#} وإذا طلع رقم {EID} فهو يدعمها.", // EDU
    },
    verdict: {
      yes: "تلفونك يدعم {eSIM}", // EDU
      no: "هالجهاز ما يدعم {eSIM}", // EDU
      region: "يعتمد على نسخة تلفونك", // EDU
    },
    regionBody: "بعض النسخ تدعم {eSIM} وبعضها لا، حسب البلد اللي انشرى منه التلفون.", // EDU
    disclaimer: "القائمة إرشادية وتعتمد على وثائق الشركات المصنّعة.", // EDU
  },
  install: {
    title: "التثبيت على تلفونك", // A
    lead: "هاي الخطوات العامة حسب نوع تلفونك.", // A (EDU)
    method: "✎ طريقة التثبيت اللي يستخدمها رحّال (تلقائي، رمز {QR} أو يدوي): بانتظار تأكيد الفريق", // placeholder, Q53 (critique P1)
    label: "نوع التلفون", // EDU (accessible name of the switch)
    devices: [
      {
        id: "ios",
        label: "آيفون", // EDU
        steps: [
          "افتح الإعدادات وادخل على «الخلوي».",
          "اضغط «إضافة {eSIM}».",
          "اختر «استخدام رمز {QR}» وامسح الرمز اللي وصلك.",
          "من توصل، شغّل البيانات على خط {eSIM}.",
        ], // A (EDU, scan method)
      },
      {
        id: "android",
        label: "أندرويد", // EDU
        steps: [
          "افتح الإعدادات وادخل على «الاتصالات» أو «الشبكة والإنترنت».",
          "ادخل على «مدير بطاقات {SIM}» واضغط «إضافة {eSIM}».",
          "اختر «مسح رمز {QR}» وامسح الرمز اللي وصلك.",
          "من توصل، فعّل خط {eSIM} للبيانات.",
        ], // A (EDU, scan method)
      },
    ],
    note: "أسماء القوائم تختلف شوية حسب نوع التلفون ونسخة النظام.", // A (EDU)
  },
  compare: {
    title: "الفرق بين الشريحة العادية و {eSIM}", // A (a no-break space keeps «و» with eSIM)
    cols: { sim: "الشريحة العادية", esim: "رحّال {eSIM}" }, // A (EDU)
    rows: [
      { what: "منين تشتريها", sim: "من محل بالمطار أو بالبلد", esim: "من {SuperQi} قبل ما تسافر" },
      { what: "التثبيت", sim: "تطلع شريحتك وتبدّلها", esim: "✎ بانتظار طريقة التثبيت (Q53)" }, // placeholder: was «تمسح رمز QR», unconfirmed
      { what: "الدفع", sim: "بعملة البلد", esim: "بالدينار العراقي" },
    ], // A (EDU)
    note: "معلومات عامة للتوضيح.", // A (EDU)
    coverage: "رحّال {eSIM} تعمل في أكثر من 190 دولة.", // A (LIVE number)
    coverageTodo: "✎ قائمة الدول: بانتظار قائمة المزوّد", // placeholder (Q33)
  },
  faq: {
    title: "أسئلة عن رحّال {eSIM}", // A
    help: "إذا واجهتك أي مشكلة بالتفعيل، فريق رحّال موجود.", // A (LIVE service page)
    contact: { label: "تواصل معنا", href: "https://wa.me/9647805022222" }, // LIVE
    items: [
      {
        q: "لازم أطلع شريحتي الأصلية حتى أستخدم {eSIM}؟", // LIVE (faq.json, esim)
        a: "لا. الشريحة الإلكترونية تشتغل ويّا شريحتك الحالية، وشريحتك الأصلية تبقى بمكانها.", // A (LIVE answer)
      },
      {
        q: "الباقات بيها مكالمات لو إنترنت بس؟", // LIVE (faq.json, esim)
        a: "✎ الجواب بانتظار تأكيد الفريق", // placeholder (Q14)
      },
    ], // A (the other live eSIM questions repeat the page, Q53)
  },
  band: {
    title: "السفر يبدأ بخطوة. الاتصال لا يجب أن يكون العقبة الأولى", // LIVE (service page closing)
    text: "رحّال {eSIM}. متصل من اللحظة الأولى", // LIVE (service page closing)
  },
}
