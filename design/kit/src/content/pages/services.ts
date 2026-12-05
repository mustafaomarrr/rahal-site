/**
 * Services hub (max 7 sections; this page has 3): hero · the four services · closing hand-off (UX pass: no steps here).
 * Reference: Klarna «Use Klarna anywhere you shop» (one heading, then equal product cards: photo, name, one link).
 * Sources per string: LIVE / A / BRIEF / NEW (see content/site.ts).
 */
export const services = {
  hero: {
    title: "خدماتنا", // LIVE (page name) + A (H1)
    lead: "احجز طيران، فنادق و {eSIM} داخل تطبيق {SuperQi}، وادفع بالدينار أو بالأقساط.", // A
  },
  /** One line per card: the factual live lines home uses (critique: the services page's slogans said less than home). */
  items: [
    { id: "flights", title: "حجز تذاكر الطيران", text: "من بغداد، أربيل، البصرة، والنجف إلى أكثر من 200 وجهة حول العالم", href: "flights.html", slot: "flights", need: "طيارة أو مطار" }, // LIVE (need: A)
    { id: "hotels", title: "حجز فنادق", text: "فنادق حول العالم، والأسعار الكاملة قبل الدفع", href: "hotels.html", slot: "hotels", need: "فندق أو غرفة" }, // LIVE (need: A)
    { id: "esim", title: "رحّال {eSIM}", text: "تعمل في أكثر من 190 دولة، بدون شريحة مادية", href: "esim.html", slot: "esim", need: "مسافر يستخدم تلفونه" }, // LIVE (need: A)
    { id: "payments", title: "الدفع والأقساط", text: "دفع آمن بالدينار العراقي", href: "payments.html", slot: "payments", need: "دفع من التلفون" }, // title A, text LIVE (home app showcase), need NEW
  ],
  band: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1): an «open» line, not «continue» (critique)
    text: "راح نفتحلك رحّال، كمّل من هناك", // A (services hero note; Q50 «repo text reused»)
  },
}
