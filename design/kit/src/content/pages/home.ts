/**
 * Home (max 6 sections, brief §4): hero with search · services · how it works · offers · trust · app band.
 * Sources per string: LIVE / A / BRIEF / NEW (see content/site.ts).
 */
export const home = {
  hero: {
    title: "احجز طيران، فنادق و {eSIM}", // A (approved home H1)
    lead: "داخل تطبيق {SuperQi}، وادفع بالدينار أو بالأقساط.", // A
  },
  services: {
    title: "كل اللي تحتاجه لسفرتك", // A
    items: [
      { id: "flights", title: "حجز تذاكر الطيران", text: "من بغداد، أربيل، البصرة، والنجف إلى أكثر من 200 وجهة حول العالم", href: "flights.html", slot: "flights", need: "طيارة أو مطار" }, // LIVE
      { id: "hotels", title: "حجز فنادق", text: "فنادق حول العالم، والأسعار الكاملة قبل الدفع", href: "hotels.html", slot: "hotels", need: "فندق أو غرفة" }, // LIVE
      { id: "esim", title: "رحّال {eSIM}", text: "تعمل في أكثر من 190 دولة، بدون شريحة مادية", href: "esim.html", slot: "esim", need: "مسافر يستخدم تلفونه" }, // LIVE
    ],
  },
  // Straight after the banners (UX pass): the answer to "what happens when I tap?" sits next to the tap.
  how: {
    title: "كيف يعمل الحجز", // LIVE (flights and hotels pages)
  },
  // The promo banners replace the offer cards here (Mustafa's note 3); their text is in src/data/banners.json.
  offers: {
    title: "أهم العروض", // LIVE («اهم العروض»)
    all: "كل العروض", // LIVE
  },
  trust: {
    title: "ليش تثق برحّال", // A
    items: [
      { id: "iata", title: "وكيل معتمد من {IATA}", text: "الاتحاد الدولي للنقل الجوي" }, // LIVE + A
      { id: "superqi", title: "جزء من منظومة {SuperQi}", text: "خدمة السفر الأونلاين داخل {SuperQi}" }, // LIVE
      { id: "support", title: "تواصل معنا", text: "واتساب · {+964 780 502 2222}", href: "https://wa.me/9647805022222" }, // LIVE
    ],
    partners: "شبكة واسعة من الشركاء", // LIVE
    logos: [
      { file: "iraqi-airways", alt: "الخطوط الجوية العراقية" },
      { file: "emirates", alt: "طيران الإمارات" },
      { file: "qatar-airways", alt: "الخطوط الجوية القطرية" },
      { file: "turkish-airlines", alt: "الخطوط الجوية التركية" },
      { file: "flydubai", alt: "فلاي دبي" },
      { file: "royal-jordanian", alt: "الملكية الأردنية" },
      { file: "fly-baghdad", alt: "فلاي بغداد" },
      { file: "pegasus", alt: "بيغاسوس" },
    ], // A (8 airline logos at most, KEEP-OR-CUT)
  },
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1, A spelling): «حمّل…» read as a separate app to download (critique)
    text: "احجز في أقل من دقيقتين، وادفع بالدينار أو بالأقساط.", // LIVE with the hamza fixed (app showcase)
  },
}
