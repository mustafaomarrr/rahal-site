# Content sources

Where every string in [`src/content/site.ts`](../src/content/site.ts) came from. The live site was crawled at 390px on 2026-12-03.

**Legend**
- **verbatim:** copied exactly.
- **edited (D-12):** formatting-only change, listed in [DECISIONS.md](DECISIONS.md) D-12.
- **✎:** placeholder waiting for team copy (see [QUESTIONS.md](QUESTIONS.md)).

Pages used:
- Home: https://www.rahal.net/
- About: https://www.rahal.net/about
- Services: https://www.rahal.net/services
- Flights: https://www.rahal.net/services/flights
- Hotels: https://www.rahal.net/services/hotels
- eSIM: https://www.rahal.net/services/esim

| Key in `site.ts` | String (short) | Source | Status |
|---|---|---|---|
| `brand` | رحّال | Home, logo label and footer | verbatim |
| `meta.title` | رحّال \| وكالة سفر عراقية | Home `<title>` | verbatim |
| `meta.description` | احجز رحلاتك من أي مكان مع تطبيق رحّال… | Home `og:description`, Arabic half | verbatim (see Q-08d) |
| `a11y.skip` | تخطَّ إلى المحتوى | Home skip link | verbatim |
| `a11y.home` | رحّال، الصفحة الرئيسية | Home logo `aria-label` | verbatim |
| `a11y.menuOpen` | فتح القائمة | Home burger `aria-label` | verbatim |
| `a11y.close` | إغلاق | Home survey close button | verbatim |
| `nav[]` | خدماتنا · لماذا رحّال؟ · الاسئلة الشائعة · تواصل معنا | Home header and footer links | "لماذا رحّال ؟" edited (D-12) |
| `hero.eyebrow` | طيران · فنادق · eSIM | Home hero pill | verbatim |
| `hero.title` + `titleAccent` | من قلب العراق / إلى العالم | Home `h1` (accent split matches the live highlight) | verbatim |
| `hero.subtitle` | رحلتنا تبدأ بخطوة، تجربة سفر استثنائية مع رحّال | Home hero | verbatim |
| `hero.primaryCta` | حمل التطبيق | Home hero button | verbatim (see Q-03) |
| `hero.secondaryCta` | خدماتنا | Home nav label | verbatim |
| `hero.ticket.label` | مطار بغداد الدولي | Home departures board | verbatim |
| `hero.ticket.from` | BGW | IATA code for Baghdad airport (kept from the starter) | factual code |
| `hero.ticket.to` | العالم | Home `h1` | verbatim word |
| `intro.eyebrow` | منو إحنا | About, section label | verbatim |
| `intro.statement` | رحّال ليس مجرد محرّك بحث عن رحلات… | Flights, closing block | verbatim (see Q-14) |
| `services.title` | خدماتنا | Services `h1` | verbatim |
| `services.intro` | رحلتك لا تبدأ في المطار. تبدأ حين تقرر أن تذهب. | Services | verbatim |
| `services.more` | اكتشف المزيد | Services card links | verbatim |
| `services.items[flights]` title / tagline | حجز طيران / تذكرة طيران بجواز عراقي، من البحث حتى الوصول | Home services cards | verbatim |
| `…flights.lead` | حجز رحلتك عبر رحّال لا يحتاج خبرة سابقة… | Flights, "كيف يعمل الحجز" | verbatim |
| `…flights.points` | ادفع بالطريقة… / تغيّرت خططك؟… / شركات الطيران… | Flights, "طرق الدفع", "التعديل والإلغاء", "شركات الطيران" | edited (D-12) |
| `services.items[hotels]` title / tagline | حجز فنادق / الفندق المناسب… | Home services cards | verbatim |
| `…hotels.lead` | اختيار الفندق ليس قرارًا بسيطًا… | Hotels, intro (first two sentences) | verbatim |
| `…hotels.points` | بحث، مقارنة، حجز… / ادفع بالطريقة التي تريحك… | Hotels, "كيف يعمل الحجز" and "طرق الدفع" | verbatim (+ final period) |
| `services.items[esim]` title / tagline | رحّال eSIM / إنترنت يسبقك إلى وجهتك | Home services cards | verbatim |
| `…esim.lead` | تشتري الباقة قبل سفرك… | eSIM, intro (last sentence) | verbatim (+ final period) |
| `…esim.points` | ما هي الشريحة بدون شريحة… | eSIM, same heading (sentences 1 and 3) | edited (D-12) |
| `…esim.steps` | أربع خطوات قبل الإقلاع + 4 steps | eSIM, "كيف تفعّل الـشريحة عبر رحّال" | edited (D-12: ordinal prefixes removed) |
| `steps.eyebrow` / `title` | كيف يعمل الحجز / خطوات واضحة، لا لغز في المنتصف | Flights | verbatim |
| `steps.items[].title` | من داخل رحّال بسوبركي… / قارن الاسعار… / تذكرتك ستصل… | Home FAQ "كيف أحجز تذكرة؟", split by sentence | verbatim (typo fixed, D-12) |
| `steps.items[].body` | اختر نوع رحلتك… / ستظهر لك الخيارات… / إن كان لديك سؤال… | Flights, "كيف يعمل الحجز" | verbatim |
| `why.title` | لماذا تختار رحّال؟ | Home | edited (D-12: space before ؟) |
| `why.items` | 4 points | Home "لماذا تختار رحّال ؟" cards | verbatim |
| `why.iata` | وكيل معتمد من IATA | Home IATA logo alt, About | verbatim |
| `stats` | *(empty)* | Home "تطبيقنا بالأرقام" **not used** | see Q-05 |
| `faq.eyebrow` / `title` / `intro` | الاسئلة الشائعة / لديك سؤال؟ / اختر التصنيف… | Home FAQ | verbatim |
| `faq.groups` | 4 tabs, 11 Q&A | Home FAQ, captured tab by tab | verbatim, except the partner Q (dropped, D-05), "رخّال" typo and "eSIM- ،" (D-12) |
| `app.eyebrow` / `title` | تطبيق رحّال / رحلتك بجيبك دائما | Home app section | verbatim |
| `app.body` | حمل تطبيق رحّال داخل سوبركي وأحجز في اقل من دقيقتين. | Home app section (first sentence) | edited (D-12: dashes around سوبركي) |
| `app.benefits` | 3 benefits | Home app section cards | verbatim (see Q-08b) |
| `app.cta` | حمل التطبيق | Home | verbatim |
| `handoff.title` | استخدم تطبيق رحّال عبر سوبركي بكل سهولة | About, Services and eSIM app block | verbatim |
| `handoff.body` | احجز رحلات الطيران باستخدام جوازك العراقي… | Same block | verbatim |
| `handoff.next` | ✎ راح ينفتح تطبيق سوبركي على رحّال… | **No live source** | ✎ draft (Q-02) |
| `handoff.confirm` | ✎ متابعة إلى سوبركي | **No live source** | ✎ draft (Q-02) |
| `handoff.cancel` | إغلاق | Home | verbatim |
| `handoff.sticky` | حمل التطبيق | Home | verbatim |
| `contact.*` | تواصل معنا · بغداد · +964 780 502 2222 · hello@rahal.net | Home footer | verbatim |
| `contact.whatsapp` | الواتساب → wa.me/9647805022222 | Label from the home app section; link from the home support cards | verbatim |
| `contact.social` | instagram / facebook / linkedin | Home header social links (labels are the live `aria-label`s) | verbatim (see Q-08f) |
| `footer.tagline` | رحّال بوابتك لتجارب سفر استثنائية… | Home footer | verbatim |
| `footer.privacy` | سياسة الخصوصية → rahal.net/privacy | Home footer | verbatim |
| `footer.copyright` | © 2026 رحّال للسياحة والسفر… | Home footer | verbatim |

## Assets taken from the live site
- **Logo:** inline SVG paths from the home header (`src/components/ui/Logo.tsx`). Colour follows `currentColor`.
- **SuperQi link:** `https://link.qi.iq/app/3488020199034012/h5/…`, from the home App Store / Google Play buttons (`src/lib/config.ts`).

## Live content deliberately not used
| Live section | Why not |
|---|---|
| Baghdad airport live departures board | Live data widget. Not part of explaining Rahal or the handoff. |
| "تطبيقنا بالأرقام" numbers | `site.stats` stays empty until the team confirms the numbers (Q-05). |
| Testimonials "يتكلمون عن رحّال" | Reviews need team confirmation that they are real and approved (Q-06). |
| Partner logos | Need the approved list and logo files (Q-07). |
| Offers ("اهم العروض") and blog cards | Time-limited promos (the November draw ended 30 Nov). Pages not in scope (Q-09, Q-20). |
| Careers and Maktab Rahal promos | Not part of the traveller handoff path (Q-09). |
| Support personas احمد / ندى | Unclear whether they are real agents (Q-16). Support is covered by the 24/7 benefit and contact. |
| Newsletter, Instagram block, "كن شريكا", survey popup | Off the core path. A form would need a backend. |
| Visa (التأشيرات) card and text | The brief says Rahal offers no visas. |
