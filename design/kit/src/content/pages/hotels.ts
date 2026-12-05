/**
 * Hotels (max 7 sections, brief §4). Reference: Expedia Stays (web, Mobbin 9bcef1ce): one search card,
 * one banner under it, then a row of photo cards.
 * Five sections: search hero · what you get (the banner slot) · popular destinations · questions · closing hand-off.
 * Sources per string: LIVE / A / BRIEF / NEW (see content/site.ts). ENGINE = src/data (places.ts, guides.json).
 */
export const hotels = {
  hero: {
    // A (LIVE «حجز فنادق» + «من النجف إلى طوكيو»). A no-break space keeps «من النجف» together, so phones break after
    // the comma as A did («حجز فنادق، / من النجف إلى طوكيو») instead of stranding «من» at a line end.
    title: "حجز فنادق، من النجف إلى طوكيو",
    lead: "داخل تطبيق {SuperQi}، وادفع بالدينار أو بالأقساط.", // A
  },
  /**
   * Straight under the search (UX pass): the live hotels page's own "how booking works", its line and its paragraph
   * split into three steps. The three facts it replaces are inside it (full prices; flexible payment).
   */
  how: {
    title: "كيف يعمل الحجز", // LIVE (hotels page section)
    lead: "بحث، مقارنة، حجز، بدون تعقيد", // LIVE
    screenAlt: "بحث الفنادق في رحّال: المدينة، التواريخ والنزلاء", // A (Q60)
    steps: [
      { title: "بحث", text: "حدّد وجهتك، أدخل تاريخ الوصول والمغادرة، واختر عدد النزلاء." }, // LIVE (title from the line above)
      { title: "مقارنة", text: "ستظهر لك الفنادق المتاحة مع أسعارها الكاملة، لا رسوم تظهر في آخر الخطوة." }, // LIVE
      { title: "حجز", text: "بعد اختيار الفندق المناسب، تُكمل بياناتك وتدفع بالطريقة التي تريحك." }, // A: the live flights line with «الفندق» (critique: «البطاقات الدولية» and «أقساطي» appear nowhere else; payments is linked under the steps)
    ],
  },
  destinations: {
    title: "وجهات مشهورة", // A («الوجهات» › «وجهات مشهورة»)
    lead: "اختار وجهة وتنعبى بالبحث.", // NEW (Q60), as on flights
    /**
     * A's list, except Beirut and Cairo: their guide photos crop to plain sky (Cairo reads as an orange blur), so Doha
     * and Amsterdam take their places, both from the live hotels destinations list. Every city is on that list.
     * City = ENGINE (places.ts), country = ENGINE (guides.json country.ar).
     * The Iraqi cities wait for Q54 (does Rahal sell hotels there?) and their photos (Q48).
     * Each card opens the destination's travel guide: Türkiye has a board (guide.html), the rest open the guide index.
     */
    items: [
      { id: "dubai", city: "دبي", country: "الإمارات", guide: "united-arab-emirates", href: "guides.html" },
      { id: "istanbul", city: "إسطنبول", country: "تركيا", guide: "turkiye", href: "guide.html" },
      { id: "amman", city: "عمّان", country: "الأردن", guide: "jordan", href: "guides.html" },
      { id: "doha", city: "الدوحة", country: "قطر", guide: "qatar", href: "guides.html" },
      { id: "kuala-lumpur", city: "كوالالمبور", country: "ماليزيا", guide: "malaysia", href: "guides.html" },
      { id: "london", city: "لندن", country: "بريطانيا", guide: "united-kingdom", href: "guides.html" },
      { id: "amsterdam", city: "أمستردام", country: "هولندا", guide: "netherlands", href: "guides.html" },
      { id: "tokyo", city: "طوكيو", country: "اليابان", guide: "japan", href: "guides.html" },
    ],
  },
  faq: {
    title: "أسئلة عن الحجز والدفع", // A
    items: [
      {
        q: "هل يمكنني تعديل حجزي؟", // LIVE
        a: "نعم، وفقاً لسياسة الفندق. التفاصيل متاحة مع كل حجز قبل الدفع.", // A (LIVE «الناقل» → «الفندق»)
      },
      {
        q: "كيف ألغي حجز الفندق؟", // NEW
        a: "الفنادق ممكن تطبق غرامات إلغاء خاصة بيها، حسب سياسة الإلغاء مال كل مورد. ✎ طريقة طلب الإلغاء لحجوزات الفنادق: بانتظار التأكيد", // A (from the live installments article) + placeholder (Q54)
      },
      {
        q: "كيف تتم عمليات الاسترداد؟", // LIVE
        a: "تتم معالجة الاسترداد في مدة من 5 إلى 10 أيام عمل وفقاً لسياسة الإلغاء المحددة.", // A (LIVE «خلال 5-10 أيام عمل»)
      },
      {
        q: "هل معلوماتي المالية آمنة؟", // LIVE
        a: "نعم. نستخدم بروتوكولات تشفير عالية المستوى وبوابات دفع معتمدة.", // LIVE
      },
      {
        q: "ما هي المستندات المطلوبة؟", // LIVE
        a: "تختلف حسب الوجهة. فريق رحّال يرشدك بشأن المستندات الضرورية.", // LIVE
      },
    ],
  },
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1): an «open» line, not «continue» (critique)
    text: "الفندق الصح لا يصنع رحلة ممتازة وحده، لكنه يبدأها بالطريقة الصحيحة.", // LIVE (closing line)
  },
}
