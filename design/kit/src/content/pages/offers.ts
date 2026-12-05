/**
 * Offers (max 7 sections; this page has 3): hero · active offers · ended offers.
 * Reference: Booking.com Offers on iOS (heading and one line; each card: the value as the title, the conditions,
 * one button, the terms). No closing band: the offer buttons are the page's main action, and the phone
 * sticky bar or the desktop header button carries the hand-off everywhere else.
 * Sources per string: LIVE / A / BRIEF / NEW (see content/site.ts); offers data in src/data/offers.json.
 */
export const offers = {
  hero: {
    crumb: "العروض", // LIVE (page name)
    title: "العروض", // LIVE
    lead: "أحدث عروض وخصومات رحّال داخل تطبيق {SuperQi}", // A (Q50; LIVE «أحدث عروض وخصومات رحّال»)
  },
  active: {
    title: "العروض الفعّالة", // A (Q50)
    action: "انسخ الكود وافتح رحّال", // A (Q50): copies the code and opens the hand-off with the paste hint
    terms: "تطبق الشروط والأحكام.", // LIVE (AHLAN31 page)
    empty: "ماكو عروض فعّالة هسه", // A (Q50): shown only when no offer is active
    items: [
      {
        value: "خصم 31 ألف دينار", // LIVE
        terms: "على أول حجز طيران أو فندق دولي، للمستخدمين الجدد.", // LIVE
        codes: [{ code: "AHLAN31" }],
        hint: "أدخل الكود {AHLAN31} في خانة الرمز الترويجي", // LIVE (code page step)
        ends: "✎ ينتهي: بانتظار التاريخ", // placeholder (Q43)
      },
      {
        value: "خصم لحد 40 ألف دينار", // LIVE
        terms: "على الطيران والفنادق.", // LIVE
        codes: [
          // Each code carries its own paste hint (critique: the sheet listed both after the visitor chose one).
          { code: "PAYDAY40", who: "للمستخدمين الجدد، خصم {25%}", hint: "أدخل الكود {PAYDAY40} في خانة الرمز الترويجي" }, // A (Q50); hint A (the live AHLAN31 step)
          { code: "LOYAL40", who: "للمستخدمين الحاليين، خصم {10%}", hint: "أدخل الكود {LOYAL40} في خانة الرمز الترويجي" }, // A (Q50); hint A
        ],
        hint: "أدخل الكود المناسب لك {PAYDAY40} أو {LOYAL40} في خانة الرمز الترويجي", // A
        ends: "✎ ينتهي: بانتظار التاريخ", // placeholder (Q43)
      },
    ],
  },
  ended: {
    title: "العروض المنتهية", // A (Q50)
    /** A's four, quiet, each with its real end date; ✎ where the source has none (Q56). */
    items: [
      { title: "سحبة نوفمبر من رحّال: كل أسبوع هدية وآخرها مليون دينار", ended: "انتهى بتاريخ 30 تشرين الثاني 2026" }, // LIVE title; date A (post text)
      { title: "شريحة {eSIM} مجانية مع كل حجز دولي", ended: "✎ انتهى بتاريخ: بانتظار التاريخ" }, // A (live title, shortened); placeholder (Q56)
      { title: "خصومات لحد {40%} على الفنادق لمدة 72 ساعة", ended: "✎ انتهى بتاريخ: بانتظار التاريخ" }, // LIVE; placeholder (Q56)
      { title: "خصم 60 ألف دينار عراقي على جميع حجوزاتك", ended: "انتهى بتاريخ 7 حزيران 2026" }, // LIVE («!» dropped); date A (live post «ساري حتى 7 يونيو 2026»)
    ],
  },
}
