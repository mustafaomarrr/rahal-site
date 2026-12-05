/**
 * Flights (max 7 sections, brief §4). Reference: KAYAK flights landing (web, Mobbin 41289ff6): a headline,
 * the trip-type row and one search bar, then simple content rows.
 * Five sections: search hero · how booking works · popular destinations · questions · closing hand-off (UX pass).
 * Sources per string: LIVE / A / BRIEF / NEW (see content/site.ts). ENGINE = src/data (places.ts, guides.json).
 * The live Baghdad departures board, the route map and the airport tiles are cut this round.
 */
export const flights = {
  hero: {
    title: "تذكرة طيران بجواز عراقي، من البحث حتى الوصول", // LIVE (H1) = A
    lead: "احجزها داخل {SuperQi}، وادفع بالدينار أو بالأقساط.", // A
  },
  destinations: {
    title: "وجهات مشهورة", // A
    lead: "اختار وجهة وتنعبى بالبحث.", // NEW (Q60): says what a tap does (it fills the search, no new page)
    /**
     * A's list (places.ts «popular»), except Beirut and Cairo: their guide photos crop to plain sky (Cairo reads as an
     * orange blur), so Tbilisi and Bali take their places; both are named top destinations for Iraqis in live Rahal
     * posts (cheapest destinations 2026, budget travel, best destinations in May). City = ENGINE (places.ts),
     * country = ENGINE (guides.json country.ar). Bali and Baku sit 4th and 8th: their photos are scaled (GuidePhoto
     * TITLE_AT_EDGE), and those slots never touch the screen edge at 390 or 768.
     * Each card opens the destination's travel guide: Türkiye has a board (guide.html), the rest open the guide index.
     */
    items: [
      { id: "istanbul", city: "إسطنبول", country: "تركيا", guide: "turkiye", href: "guide.html" },
      { id: "dubai", city: "دبي", country: "الإمارات", guide: "united-arab-emirates", href: "guides.html" },
      { id: "amman", city: "عمّان", country: "الأردن", guide: "jordan", href: "guides.html" },
      { id: "bali", city: "بالي", country: "إندونيسيا", guide: "indonesia", href: "guides.html" },
      { id: "tbilisi", city: "تبليسي", country: "جورجيا", guide: "georgia", href: "guides.html" },
      { id: "doha", city: "الدوحة", country: "قطر", guide: "qatar", href: "guides.html" },
      { id: "kuala-lumpur", city: "كوالالمبور", country: "ماليزيا", guide: "malaysia", href: "guides.html" },
      { id: "baku", city: "باكو", country: "أذربيجان", guide: "azerbaijan", href: "guides.html" },
    ],
  },
  how: {
    title: "كيف يعمل الحجز", // A (LIVE section name)
    screenAlt: "بحث الطيران في رحّال: ذهاب فقط، من بغداد، التاريخ والمسافرين", // A (as on the app page)
    steps: [
      { title: "اختار رحلتك", text: "ستظهر لك الخيارات المتاحة من شركات طيران متعددة، مع أسعار واضحة لا تفاجئك في آخر الخطوة." }, // A (title) + LIVE (text)
      { title: "كمّل وادفع", text: "بعد اختيار الرحلة المناسبة، تُكمل بياناتك وتدفع بالطريقة التي تريحك." }, // A = LIVE
      { title: "توصلك التذكرة", text: "تصلك التذكرة، وتلقاها ضمن حجوزاتك بالتطبيق." }, // A
    ],
  },
  faq: {
    title: "أسئلة عن الحجز والسفر", // A
    items: [
      {
        q: "كيف أحجز تذكرة؟", // LIVE
        a: "من داخل رحّال بـ {SuperQi}، ومن خانة الطيران، اختر وجهتك وتاريخ السفر. قارن الأسعار وأتمّ الدفع مباشرة من داخل التطبيق. تذكرتك ستصل مباشرة في خانة «حجوزاتي».", // LIVE (typos fixed on A)
      },
      {
        q: "هل يمكنني تعديل حجزي؟", // LIVE
        a: "نعم، وفقاً لسياسة شركة الطيران. التفاصيل متاحة مع كل حجز قبل الدفع.", // A (LIVE «الناقل» → «شركة الطيران»)
      },
      {
        q: "ما هي طرق الدفع المتاحة؟", // LIVE
        a: "دفع مباشر عن طريق البطاقة أو المحفظة في {SuperQi}، أو الدفع بالأقساط للموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين.", // A (help board; LIVE cleaned)
      },
      {
        q: "ما هي المستندات المطلوبة؟", // LIVE
        a: "تختلف حسب الوجهة. فريق رحّال يرشدك بشأن المستندات الضرورية.", // LIVE
      },
      {
        q: "ماذا أفعل في حالات الطوارئ؟", // LIVE
        a: "تواصل فوراً مع خط طوارئ رحّال. اتصل على {+964 780 502 2222}. ✎ ساعات الخط: بانتظار التأكيد", // LIVE + A (the 24-hour claim waits for Q12)
      },
    ],
  },
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1): an «open» line, not «continue» (critique)
    text: "رحّال ليس مجرد محرّك بحث عن رحلات. نعرف من أين تنطلق، وما الذي يعني أن تسافر من العراق.", // LIVE (closing, shortened as in src/i18n)
  },
}
