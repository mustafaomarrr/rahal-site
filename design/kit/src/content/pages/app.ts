/**
 * App (no nav item). Reference: Revolut «Get the Revolut app» (web): a headline, one line, the QR on desktop,
 * one alternative. Sections: hero · what happens next (straight after the action, UX pass) · no SuperQi (the stores) · FAQ.
 * The hand-off steps and the QR lines are shared copy (site.handoff). Sources per string: LIVE / A / NEW.
 * No closing band: it would repeat the hero, and its «ما عندك SuperQi؟» link points back to this page.
 */
export const app = {
  hero: {
    title: "احصل على رحّال داخل تطبيق {SuperQi}", // LIVE (/app H1) with A spelling
    lead: "احجز الطيران والفنادق وشريحة {eSIM}، كلها في مكان واحد.", // A (from the live /app description)
    screenAlt: "بحث الطيران في رحّال: ذهاب فقط، من بغداد، التاريخ والمسافرين", // A
  },
  stores: {
    title: "ما عندك {SuperQi}؟", // A
    lead: "نزّل تطبيق {SuperQi} من المتجر، وبعدها ادخل على رحّال.", // A
    /** After installing (critique: the path stopped at the store). */
    after: "بعد ما تنزّل {SuperQi}، ارجع لهنا ودوس «افتح رحّال بالتطبيق».", // NEW (Q60)
    items: [
      { id: "appstore", platform: "آيفون", label: "التحميل من {App Store}" }, // EDU (platform name, src/i18n/esim.ts) · A (Apple's Arabic store wording)
      { id: "playstore", platform: "أندرويد", label: "احصل عليه من {Google Play}" }, // EDU · A (Google's Arabic store wording)
    ],
  },
  faq: {
    title: "أسئلة عن رحّال", // A
    // In the order a new SuperQi user asks (critique): free? → registration → where is Rahal → the card → safety → why Rahal.
    items: [
      { q: "تطبيق {SuperQi} مجاني؟", a: "✎ الجواب بانتظار تأكيد الفريق" }, // NEW question, placeholder answer (Q52)
      { q: "التسجيل بتطبيق {SuperQi} يحتاج كي كارد أو هوية؟", a: "✎ الجواب بانتظار تأكيد الفريق" }, // NEW question, placeholder answer (Q52)
      { q: "وين ألگى رحّال داخل {SuperQi}؟", a: "✎ الجواب بانتظار تأكيد الفريق" }, // NEW question, placeholder answer (Q52)
      { q: "لازم يكون عندي كي كارد حتى أستخدم رحّال؟", a: "✎ الجواب بانتظار تأكيد الفريق" }, // NEW question, placeholder answer (Q52, Q38)
      {
        q: "هل معلوماتي المالية آمنة؟", // LIVE (faq.json)
        a: "نعم. نستخدم بروتوكولات تشفير عالية المستوى وبوابات دفع معتمدة.", // LIVE
      },
      {
        q: "ما الذي يميز رحّال؟", // LIVE (faq.json)
        a: "رحّال مصمم خصيصاً للمسافر العراقي، يدعم المدفوعات المحلية ويتكامل مع {SuperQi}.", // A (LIVE answer)
      },
    ],
  },
}
