/**
 * Payments and installments (max 7 sections; this page has 5): hero · two ways to pay · who qualifies and how · FAQ · closing hand-off.
 * Reference: Klarna Pay in 4 (outcome headline and one action; how it works; why; FAQ).
 * Sources per string: LIVE / A / BRIEF / NEW (see content/site.ts).
 *   LIVE-ART = rahal.net/blog/installments-with-zero-fees (updated 2026-11-11), the only source for installment terms.
 *   LIVE-FAQ = the live /api/faqs payments answers (src/data/faq.json).
 * Spelling edits to live text follow QUESTIONS Q50 («سوبركي» → SuperQi, hamzas, «!» → «.»).
 */
export const payments = {
  hero: {
    crumb: "الدفع والأقساط", // A (crumbs, footer link)
    title: "ادفع بالدينار، أو قسّطها", // A
    lead: "ادفع بصورة مباشرة من داخل تطبيق {SuperQi} بكل سهولة. أو اختار ميزة الدفع بالأقساط.", // LIVE (home app showcase, Q50 edits)
    photo: { slot: "payments", need: "دفع من التلفون" }, // NEW (photo brief; same slot as the services card)
  },
  ways: {
    title: "طرق الدفع", // NEW (src/i18n/pages/payments.ts, unapproved microcopy)
    direct: {
      title: "الدفع المباشر بالدينار", // A
      text: "من داخل {SuperQi}، بالمحفظة أو البطاقة.", // A (from LIVE-FAQ)
      note: "دفع آمن بالدينار العراقي", // LIVE (home app showcase)
    },
    installments: {
      title: "الدفع بالأقساط", // A
      text: "أقساط على 3، 5، أو 10 أشهر", // A (LIVE-ART facts)
      who: "للموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين.", // LIVE-FAQ (the eligibility line, Q38)
      campaign: "بدون فوائد ({0%})", // A (Q50)
      terms: { label: "حسب شروط الحملة", href: "#terms" }, // A (Q50): now a link to the terms in the FAQ
      ends: "✎ تنتهي الحملة: بانتظار التاريخ", // placeholder (Q31, Q51)
    },
  },
  how: {
    title: "منو المشمولين وشلون تستفاد؟", // LIVE-ART (shortened, as on A)
    lead: "موظف واحد بالبيت يكفي لسفر العائلة كلها.", // LIVE-ART
    steps: [
      { title: "توطين الراتب", text: "موظف أو متقاعد موطّن راتبه على مصرف الرافدين." }, // LIVE-ART
      { title: "تفعيل الخدمة", text: "عندك بطاقة كي كارد ({Qi Card}) مسجلة ومفعلة بيها خدمة الدفع بالتقسيط." }, // LIVE-ART
      { title: "طريقة الحجز", text: "من {SuperQi} ادخل على رحّال، احجز طيران أو فندق، واختار «الأقساط» كطريقة دفع." }, // LIVE-ART (as on A)
    ],
  },
  faq: {
    title: "أسئلة عن الدفع", // A (Q50)
    /** «ما هي طرق الدفع المتاحة؟» is answered by the two cards above, so it isn't repeated here. */
    items: [
      { q: "هل معلوماتي المالية آمنة؟", a: "نعم. نستخدم بروتوكولات تشفير عالية المستوى وبوابات دفع معتمدة." }, // LIVE-FAQ
      { q: "كيف تتم عمليات الاسترداد؟", a: "تتم معالجة الاسترداد خلال {5-10} أيام عمل وفقاً لسياسة الإلغاء المحددة." }, // LIVE-FAQ
      {
        q: "سياسة إلغاء طلبات التقسيط", // LIVE-ART
        a: "إلغاء مجاني خلال خمسة (5) أيام من تاريخ إتمام الحجز، بدون رسوم إلغاء خاصة بالتقسيط. أي إلغاء بعد الخمسة أيام يخضع لرسوم إلغاء التقسيط المعمول بيها، ويتحملها العميل بالكامل.", // LIVE-ART (as on A)
      },
      {
        id: "terms", // the 0% card links here (critique: what 0% excludes was a closed paragraph at the end)
        q: "تنويهات بخصوص الرسوم وغرامات الموردين", // LIVE-ART
        a: "نسبة الرسوم الصفرية ({0%}) تشمل بس رسوم التقسيط الخاصة بخدمة الأقساط. الضرائب الحكومية، رسوم الخدمة، وأي غرامات تفرضها شركات الطيران أو الفنادق تبقى على عاتق العميل. شركات الطيران والفنادق ممكن تطبق غرامات إلغاء خاصة بيها حتى خلال الخمسة أيام الأولى، حسب سياسة كل مورد. رسوم الموردين ورسوم الخدمة وأي رسوم لطرف ثالث غير قابلة للاسترداد بغض النظر عن تاريخ الإلغاء. رحّال يحتفظ بالحق بتعديل أو تعليق أو إنهاء الحملة بأي وقت حسب الأنظمة، وإتمام الحجز يعتبر قبول لهذي الشروط.", // LIVE-ART (as on A)
      },
    ],
  },
  band: {
    title: "افتح رحّال وقسّط سفرتك", // LIVE-ART (CTA) + A
    text: "الحجز وإدارة الأقساط كلها من مكان واحد داخل تطبيق {SuperQi}.", // LIVE-ART (as in src/i18n/pages/payments.ts)
  },
}
