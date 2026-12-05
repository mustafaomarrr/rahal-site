/**
 * Shared copy for the assemble boards. Components never contain text.
 * Sources, per string or block:
 *   LIVE  = verbatim from rahal.net (docs/inventory, src/i18n with the same label)
 *   A     = wording already on the approved Direction A boards (listed for approval in QUESTIONS Q45/Q50)
 *   NEW   = new wording for this round, listed in QUESTIONS Q60
 * Latin runs inside Arabic are wrapped in {braces}; <Bidi> isolates them.
 * ✎ marks a placeholder that waits for the team.
 */

export type NavId = "flights" | "hotels" | "esim" | "payments" | "offers" | "guides" | "help"

export const site = {
  brand: { name: "رحّال", homeLabel: "رحّال، الصفحة الرئيسية" }, // A
  nav: [
    { id: "flights", label: "طيران", href: "flights.html" },
    { id: "hotels", label: "فنادق", href: "hotels.html" },
    { id: "esim", label: "{eSIM}", href: "esim.html" },
    { id: "payments", label: "الدفع والأقساط", href: "payments.html" },
    { id: "offers", label: "العروض", href: "offers.html" },
    { id: "guides", label: "دليل السفر", href: "guides.html" },
    { id: "help", label: "المساعدة", href: "help.html" },
  ] as { id: NavId; label: string; href: string }[], // A (live menu names)
  langs: [
    { label: "العربية", lang: "ar", href: "#", current: true },
    { label: "English", lang: "en", href: "#" },
    { label: "کوردی", lang: "ckb", href: "#" },
  ] as { label: string; lang: string; href: string; current?: boolean }[], // LIVE (footer languages)
  menu: { open: "فتح القائمة", title: "القائمة", nav: "القائمة الرئيسية", langs: "اللغة" }, // A
  skip: "انتقل إلى المحتوى", // NEW (skip link, Q60)
  toasts: "الإشعارات", // NEW (name of the notification area for screen readers, Q60)
  cta: {
    open: "افتح رحّال بالتطبيق", // A (hand-off button)
    book: "كمّل حجزك بالتطبيق", // A (planner button, flights and hotels)
    noApp: "ما عندك {SuperQi}؟", // A
  },
  sticky: { name: "رحّال", where: "داخل تطبيق {SuperQi}" }, // A
  /** How booking works, in three steps with a line each (UX pass). Home ("كيف يعمل الحجز") and App ("شنو يصير بعدين"). */
  bookingSteps: [
    {
      title: "افتح رحّال بـ {SuperQi}", // A (the button's words + the live campaign step «ادخل على تطبيق رحال بسوبركي»)
      text: "من التلفون يفتح مباشرة، ومن الكمبيوتر امسح الرمز بكاميرا تلفونك. وإذا ما عندك {SuperQi} يوديك للمتجر.", // NEW (Q60): what the tap does on each device (link.qi.iq; the desktop QR)
    },
    { title: "اختار رحلتك", text: "اختار وجهتك (طيران أو فندق) وحدد تواريخ السفر الك ولعائلتك." }, // LIVE (flights step title) + LIVE (campaign page step)
    { title: "كمّل وادفع", text: "بعد اختيار الرحلة المناسبة، تُكمل بياناتك وتدفع بالطريقة التي تريحك." }, // LIVE (flights step 2)
  ],
  handoff: {
    title: "كمّل برحّال داخل {SuperQi}", // A: when the visitor picked something (a trip, a code)
    titleOpen: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1): when nothing is carried
    close: "إغلاق",
    tripLabel: "اللي جهّزته", // A
    tripNote: "بالتطبيق اختار نفس الرحلة", // A (Q3: the mini-app reads no parameters)
    copyTrip: "انسخ التفاصيل", // A
    copied: "تم النسخ", // A
    copyFailed: "ما انسخ. دوس مطوّل على النص وانسخه.", // NEW (Q60): webviews often block the clipboard
    next: "شنو يصير بعدين", // A
    stepsPhone: ["يفتح {SuperQi}", "تدخل رحّال", "تكمل الحجز"], // BRIEF (src/i18n/ui.ts)
    stepsDesk: ["امسح الرمز بكاميرا تلفونك", "يفتح {SuperQi} وتدخل رحّال", "تكمل الحجز"], // A
    qrAlt: "رمز QR لفتح رحّال داخل {SuperQi}", // A
    qrTitle: "امسح الرمز بكاميرا تلفونك", // LIVE (QR line)
    qrNote: "ينفتح التطبيق أو المتجر مباشرة", // A
    codeCopied: "تم نسخ الكود", // NEW
  },
  priceNote: "الأسعار والحجز داخل تطبيق {SuperQi}", // NEW (Q60): said before the tap, where booking happens (was «الأسعار المحدثة داخل التطبيق»)
  /** The next question after "how booking works" (home, flights, hotels). */
  payLink: { label: "شلون تشتغل الأقساط", href: "payments.html" }, // A (flights)
  /** After every FAQ, a person (critique A2-F8; the eSIM page's live pattern). */
  faqHelp: { text: "إذا واجهتك أي مشكلة، فريق رحّال موجود.", contact: { label: "تواصل معنا", href: "https://wa.me/9647805022222" } }, // A (LIVE eSIM line without «بالتفعيل») + LIVE
  crumbs: { label: "مسار الصفحة", home: "الرئيسية", services: "خدماتنا", guides: "دليل السفر" }, // A
  seeAll: "عرض الكل", // NEW
  footer: {
    about: "رحّال بوابتك لتجارب سفر استثنائية من العراق إلى العالم", // LIVE (footer)
    iata: "وكيل معتمد من {IATA}", // LIVE
    superqi: "جزء من منظومة {SuperQi}", // LIVE
    columns: [
      {
        title: "خدماتنا",
        href: "services.html",
        links: [
          { label: "حجز تذاكر الطيران", href: "flights.html" },
          { label: "حجز فنادق", href: "hotels.html" },
          { label: "رحّال {eSIM}", href: "esim.html" },
          { label: "الدفع والأقساط", href: "payments.html" },
        ],
      },
      {
        title: "المساعدة",
        links: [
          { label: "الأسئلة الشائعة", href: "help.html#questions" }, // A (the help page's H2)
          { label: "متطلبات الدخول", href: "#" },
          { label: "تواصل معنا", href: "help.html#contact" },
          { label: "واتساب {+964 780 502 2222}", href: "https://wa.me/9647805022222" }, // A («واتساب · …»)
        ],
      },
      {
        title: "الشركة",
        links: [
          { label: "من نحن", href: "#" },
          { label: "مكتب رحّال", href: "#" },
          { label: "الوظائف", href: "#" },
          { label: "سياسة الخصوصية", href: "#" },
        ],
      },
    ], // LIVE (footer links)
    legal: "© 2026 رحّال للسياحة والسفر، جميع الحقوق محفوظة.", // LIVE
    langs: [
      { label: "العربية", lang: "ar", href: "#" },
      { label: "English", lang: "en", href: "#" },
      { label: "کوردی", lang: "ckb", href: "#" },
    ],
  },
  media: {
    photo: "صورة", // NEW: label on a photo placeholder
    screen: "لقطة من التطبيق", // NEW: label on an app-screen placeholder
    waiting: "بانتظار الصورة من الفريق", // NEW
    banner: "بانر", // NEW: label on a banner placeholder
  },
  /** Home promo banners (MERGE-PLAN §4). The banners' own text is each image's alt, in src/data/banners.json. */
  banners: {
    label: "عروض رحّال", // NEW (Q60): the carousel's accessible name
    slide: "{n} من {total}", // NEW (Q60): each slide's position, read by screen readers
    prev: "البانر السابق", // NEW (Q60)
    next: "البانر التالي", // NEW (Q60)
  },
} as const

/** The planner (hero search). Field names and values are A wording; airports and places come from the engine. */
export const planner = {
  label: "خطّط سفرتك", // NEW (accessible name of the planner card)
  tabs: [
    { id: "flights", label: "طيران" },
    { id: "hotels", label: "فنادق" },
    { id: "esim", label: "{eSIM}" },
  ],
  trip: { label: "نوع الرحلة", round: "ذهاب وعودة", oneway: "ذهاب فقط" }, // A
  from: { label: "من وين", pick: "من وين تسافر؟", short: "من" }, // A; short: the origin line under «لوين» on home
  to: { label: "لوين", placeholder: "ابحث عن مدينة أو بلد", empty: "ما لگينا هالمدينة", popular: "وجهات مختارة" }, // A + NEW
  city: { label: "المدينة" }, // A
  country: { label: "البلد" }, // A
  dates: { label: "التواريخ", placeholder: "اختار التاريخ", done: "تم" }, // A
  days: { label: "مدة السفرة", unit: ["يوم", "يومين", "أيام", "يوم"] }, // A
  pax: {
    label: "المسافرين", // A
    adults: "بالغين",
    one: "مسافر واحد", // A
    many: "مسافرين",
  },
  guests: { label: "النزلاء", forms: ["نزيل واحد", "نزيلان", "نزلاء", "نزيل"], room: "غرفة واحدة" }, // A («نزيلان، غرفة واحدة»); other counts NEW
  esimCheck: "هل تلفونك يدعم {eSIM}؟", // A
  details: { flights: "تفاصيل حجز الطيران", hotels: "تفاصيل حجز الفنادق", esim: "كل شي عن {eSIM}" }, // A
  cta: { flights: "كمّل حجزك بالتطبيق", hotels: "كمّل حجزك بالتطبيق", esim: "افتح رحّال بالتطبيق" }, // A (DF-35)
  minus: "أقل",
  plus: "أكثر",
} as const
