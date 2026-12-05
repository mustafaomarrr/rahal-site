/**
 * Services hub (max 7 sections; this page has 4): hero · the four services · how it works · closing hand-off.
 * Reference: Klarna «Use Klarna anywhere you shop» (one heading, then equal product cards: photo, name, one link).
 * Sources per string: LIVE / A / BRIEF / NEW (see content/site.ts).
 */
export const services = {
  hero: {
    title: "خدماتنا", // LIVE (page name) + A (H1)
    lead: "احجز طيران، فنادق و {eSIM} داخل تطبيق {SuperQi}، وادفع بالدينار أو بالأقساط.", // A
  },
  /** One line per card: the live services page's own line for each service (rahal.net/services, home service links). */
  items: [
    { id: "flights", title: "حجز تذاكر الطيران", text: "تذكرة طيران بجواز عراقي، من البحث حتى الوصول", href: "flights.html", slot: "flights", need: "طيارة أو مطار" }, // LIVE (need: A)
    { id: "hotels", title: "حجز فنادق", text: "الفندق المناسب، في الوجهة الصحيحة، بالسعر الواضح", href: "hotels.html", slot: "hotels", need: "فندق أو غرفة" }, // LIVE (need: A)
    { id: "esim", title: "رحّال {eSIM}", text: "إنترنت يسبقك إلى وجهتك", href: "esim.html", slot: "esim", need: "مسافر يستخدم تلفونه" }, // LIVE (need: A)
    { id: "payments", title: "الدفع والأقساط", text: "دفع آمن بالدينار العراقي", href: "payments.html", slot: "payments", need: "دفع من التلفون" }, // title A, text LIVE (home app showcase), need NEW
  ],
  how: {
    title: "شنو يصير بعدين", // A (the sheet's heading): the steps are the hand-off, not "how to book" (critique)
    steps: ["يفتح {SuperQi}", "تدخل رحّال", "تكمل الحجز"], // BRIEF (the hand-off steps)
  },
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1): an «open» line, not «continue» (critique)
    text: "راح نفتحلك رحّال، كمّل من هناك", // A (services hero note; Q50 «repo text reused»)
  },
}
