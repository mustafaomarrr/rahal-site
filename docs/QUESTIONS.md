# Questions for the Rahal team (V2)

One batched list. Every item says what V2 does **today** until it's answered, so nothing blocks the build. Reply with the number (e.g. "Q7: yes").
Evidence for each finding is in `docs/content-inventory.md`, `docs/data-sources.md` and `docs/audit/`. Still-open V1 questions are folded in below; the V1 text is in git history.

## A · Data we need to make features real
**Q1 · Real app screens.** The live API already has 4 real app screenshots plus a phone mockup (`app_showcase`); V2's App Preview uses them. Can you send more real screens: flight search, results, payment / installments, boarding pass, eSIM purchase?
*Today:* real screens where we have them, flat coded fragments for the rest, captioned «واجهة توضيحية».

**Q2 · eSIM data.** Covered-country list, plans (data / days / calls / SMS) and IQD prices. Is there an API or a feed?
*Today:* only "190+ دولة" is shown. Coverage search says «تأكد من الباقات والأسعار داخل التطبيق» and hands off.

**Q3 · Deep links.** Does the mini-app read parameters after `/index.html` (service, destination, dates, promo code)? And which link is canonical: `link.qi.iq/app/3488020199034012/h5/…` or `/openapp/rahal`?
*Today:* `link.qi.iq` with only `utm_source=website_<placement>_<page>_<locale>`, the same as the live site. The handoff sheet shows the visitor's plan so they can repeat it in the app.

**Q4 · أقساطي terms.** The live article says 0% fees, 3 / 5 / 10 months, for employees and retirees paid through Rafidain Bank with an activated Qi Card. It also calls this a **two-month campaign**. Is it still running? Are there limits?
*Today:* these terms are shown with a «حسب شروط الحملة» note.

**Q5 · Offers status.** The live API marks AHLAN31, PAYDAY40/LOYAL40 and the November draw as active. The November draw ended on 30 Nov by its own text.
*Today:* AHLAN31 and PAYDAY40/LOYAL40 are active; the November draw is under "ended". Should ended offers be shown at all?

**Q6 · Insurance, packages, transport.** The About pillars list them, but no details are published. Are they live in the app? What can we publish?
*Today:* chips that say «متوفر داخل التطبيق» and hand off. No pages are invented.

**Q7 · Departures board.** Data comes from your `/api/flights`, which sends no CORS headers. May V2 use it, and will `/api/*` stay reachable on the same domain after launch?
*Today:* same-origin calls (dev proxy), with a build-time snapshot labelled as such when the call fails.

**Q8 · Reviews.** The 3 testimonials in `/api/testimonials` have placeholder-pattern ids (`aaaaaaaa-0001-…`). Are they real customers who agreed to be quoted?
*Today:* reviews are not shown.

**Q9 · Numbers.** The live stats say 263 countries (more than exist), 54,353 cities, 7,462 destinations, 1.2M partner hotels and 450+ partner airlines. The Kurdish service text says 700+ airlines and "over a million hotels". Which numbers are right?
*Today:* only counters that are consistent across the live site appear: **190+ eSIM countries** and **200+ destinations**.

## B · Facts to confirm
**Q10 · Visa.** Visa content stays as information only (entry-requirement guides), with no visa service and no visa CTA. Is that right? The live services meta description still lists "visas, and religious travel" as services. Update it?

**Q11 · Support personas.** The image files are `omar.png` and `layla.png`, but the live site shows the names «احمد» and «ندى» (the brief says عمر / ليلى). Which names?
*Today:* «احمد» and «ندى», as rendered live.

**Q12 · Support hours.** "24/7" appears in the FAQ, the app block and the persona badge, but not everywhere. Is support really 24/7, on WhatsApp too?

**Q13 · Origins.** The flights copy says Baghdad, Erbil, Basra and Najaf; guides also mention Sulaymaniyah (ISU). Can users fly from ISU in the app?
*Today:* all 5 airports are planner chips. ISU is marked «حسب توفر الرحلات بالتطبيق».

**Q14 · eSIM wording.** The guide says "many plans include calls and texts"; the service page talks about internet only. The meta says it "activates in minutes"; the guide says "activate on landing". Which wording is right?

**Q15 · Zain Cash.** The Kurdish flights text mentions paying by Zain Cash; the Arabic and English don't. Is Zain Cash a payment method?

**Q16 · Instagram.** The API handle is `@rahal.online`, but home and /ku also link `@rahal.iq`.
*Today:* `@rahal.online`.

**Q17 · UAE staycation deals.** `/uae-staycation-deals` now redirects to home, and the deals are gone from the live site.
*Today:* the URL redirects to `/services/hotels`, and the deals module is built but empty. Send current deals (hotel, AED price, discount, date) to switch it on.

**Q18 · Broken links.** 15 internal links return 404: `/blog/2026` and 14 `/blog/live-in-<country>-like-a-local`.
*Today:* V2 redirects each to the matching country guide. Were these posts planned?

**Q27 · Board city names.** For some destinations (e.g. Copenhagen) the live `/api/flights` returns only a Latin name, even in `destAr`. V2 maps known IATA codes to Arabic and Kurdish names and shows the API value otherwise. Can the API return Arabic names for all airports?

**Q30 · English flights page.** The live `/en/services/flights` is a different, older text from the ar/ku pages. It claims "700 international airlines" and has three steps. V2 uses the ar/ku structure for all three locales (English translated from Arabic) and does not use the 700 figure. Is 700 airlines a confirmed number?

**Q31 · Installments campaign.** The live article (updated 2026-11-11) says the 0% campaign runs "two months" but gives no dates. Is it still running, and until when? Also: the Kurdish version of the article is a machine translation with errors («پاڕێزگە» used for "booking"). V2 uses clean Kurdish drafts with the same facts. Who reviews them?

## C · Content approval
**Q19 · Graphik Arabic.** The font files aren't in `public/fonts`. Please send `GraphikArabic-Regular/Medium/Bold.woff2`, and confirm the Kurdish letters (ڕ ڵ ۆ ێ ە) are covered.
*Today:* system fallback, with a Kurdish-specific fallback stack on `/ku`.

**Q20 · New text.** Approval of every string marked `EDU – review` (eSIM education, device checker, SIM vs eSIM) and `NEW MICROCOPY – review` (UI labels, handoff steps), plus English and Kurdish translations for the new strings.
*Today:* English is written; Kurdish UI labels are drafts; long Kurdish texts fall back to Arabic and are listed in `docs/i18n-missing.md`.

**Q21 · Live translations.** The crawl found Arabic text left untranslated on 109 `/en` and `/ku` pages (blog posts without translations, ad pages, badges). See the table in `content-inventory.md`. Will these be translated?

**Q22 · Meta descriptions.** On the live site, en and ku pages reuse the bilingual Arabic + English description.
*Today:* V2 writes per-locale descriptions only where live localized copy exists.

**Q23 · Unsplash photos.** Where Rahal has no image (e.g. the Iraqi departure cities), V2 uses Unsplash photos, each logged in `docs/assets.md`. Approve, or send Rahal photos.

## D · Operations
**Q24 · Analytics.** The live site loads GA4 `G-PTFPLJHC1J`, Google Ads `AW-16896468145` and PostHog. V2 keeps the same tags. Confirm, and say whether consent rules apply.

**Q25 · Forms.** Newsletter, partner form and the Maktab Rahal application (CV upload ≤ 5 MB) post to your backend.
*Today:* V2 links to the live forms. Which endpoints may the new site post to?

**Q26 · Hosting.** Where will V2 be hosted (for the 301 map in `public/_redirects` and `docs/redirects.md`)? Will `/api/*` and `/openapp/rahal` keep pointing at the current backend?
**Q28 · eSIM device list (EDU).** `src/data/esim-devices.json` (brand → models → yes / no / depends on region) was compiled from Apple, Samsung and Google documentation, with sources and a "last reviewed" date in the file. Please have someone review it. Who will keep it updated?

**Q29 · Kurdish copy.** All new Kurdish (ckb) UI strings are drafts by the build (marked `NEW MICROCOPY – review`). They need a native reviewer before launch.


## E · Design-first reset (2026-12-05)

**Q33 · eSIM coverage (P0 follow-up).**
- What is the real country list from Rahal's eSIM provider, and is **Iran** covered?
- Until we have the list, the coverage search must not claim specific countries.
- Israel was removed from the data (DF-13).

**Q34 · Fresh app screenshots.** The current screenshots show an AHLAN31 "25%" banner, which contradicts the 31,000 IQD offer. Please add current screens to `assets/app-screens/`:
- home
- flight search and results
- hotel search
- eSIM home and plans
- **the payment step (dinar / installments)**
- confirmation and boarding pass
- my bookings
- help

**Q35 · Logos and their rules.** Please send:
- SuperQi and Qi Card logo files, with usage rules, for «جزء من منظومة SuperQi»
- the icon Rahal uses inside SuperQi
- whether we may show the WhatsApp logo

**Q36 · Photography.**
- Do we have high-resolution originals of the campaign photos (the family at the airport, the eSIM traveller, the plane)?
- Are they licensed for the website?
- Are any of them AI-generated, which may need a disclosure?
- A short shoot of real Iraqi travellers would help direction A most.

**Q37 · Hero copy and the action label.** Please confirm:
1. Splitting the brief line into «احجز طيران، فنادق و eSIM» / «داخل تطبيق SuperQi، وادفع بالدينار أو بالأقساط.».
2. **One** hand-off label everywhere: «افتح رحّال بالتطبيق», or «افتح رحّال في سوبركي».
3. One spelling of SuperQi in Arabic copy: «SuperQi» or «سوبركي».

**Q38 · Installments eligibility.** Please give one approved line to show next to every mention of installments. Is it for Rafidain salary employees and retirees only? Does it need a Qi Card with installments switched on?

**Q39 · Trust facts we may show.** For example:
- the IATA code / accreditation number
- the Baghdad office address
- support hours
- the year Rahal started

**Q40 · Hero entry.**
- The deep link can't receive trip details yet (Q3). Direction A keeps a short "where to?" field that leads into the app; B and C have only the direct «افتح رحّال» button.
- Which do you prefer until the app can receive the trip?

**Q41 · Copy inside the app (for the app team).** The app screenshots show a few Arabic issues the website shouldn't inherit:
- Latin commas: «الضيوف, الغرف», «جمعة, 18 سبتمبر»
- «تاريخ المغادره» (ه instead of ة)
- «e-SIM» in the app vs «eSIM» on the site
- «Maldives (MLE)» in Latin script

## F · Direction A v3 (2026-12-05)

**Q42 · Installments example.** Please give one sample fare we may show (e.g. a Baghdad–Istanbul ticket in IQD), so the payments page can show the real monthly amount for 3, 5 and 10 months instead of abstract bars.

**Q43 · Offer end dates.** AHLAN31 and PAYDAY40 / LOYAL40 have no end date on the live site. Every offer card has a ✎ slot for it.

**Q44 · Support personas.**
- Are «احمد / ندى» (the live site) or «عمر / ليلى» (the brief) real people on the WhatsApp line?
- If yes, please send their real names, photos and hours.
- If not, the plain contact rows in A stay.

**Q45 · New wording to approve:**
- «تفاصيل حجز الطيران / الفنادق / رحّال eSIM» (service links under the planner)
- «اسأل عن أحدث العروض» and «عندك سؤال عن سفرتك؟» (contact rows, from the live WhatsApp pre-fills)
- correct number forms «مسافر واحد / مسافران» and «نزيلان، غرفة واحدة»
- the gloss «الاتحاد الدولي للنقل الجوي» under IATA

«كمّل حجزك بالتطبيق» is Mustafa's own and counts as approved.

**Q46 · Photo slots.** Put your photos in `assets/brand/`. If you name them by slot, the boards pick them up automatically:

| File | Photo |
|---|---|
| `hero.jpg` | Iraqi travellers at the airport or on the plane |
| `flights.jpg` | a plane or airport |
| `hotels.jpg` | a hotel or room |
| `esim.jpg` | a traveller using their phone |
| `guide-turkiye.jpg`, `guide-uae.jpg`, `guide-georgia.jpg`, `guide-jordan.jpg` | the guide destinations |

Any other names are fine too; the next run maps them.

**Q45 (more wording to approve, from the A v3.1 boards):**
- hand-off sheet: «بالتطبيق اختار نفس الرحلة» and «انسخ التفاصيل»
- section titles written for V2: «كل اللي تحتاجه لسفرتك»، «ليش تثق برحّال» and the line «أدلة 34 بلد، مكتوبة للمسافر العراقي»
- departures sample label: «بيانات توضيحية»
- installments: «حجزك مقسّم على 3 أشهر» (built from the live «مقسّم على»)
- service captions in the app preview

Note on register: the help and FAQ answers on the live site are in formal Arabic, while the headings are in Iraqi dialect. Pick one register per layer.

## G · Round 3 (2026-12-05)

**Q47 · Support personas.** Please pick one:
- (a) They are real people. Send their real photos, names and hours, and the support section comes back.
- (b) They are not real. They stay cut, and the plain WhatsApp rows remain.

**Q48 · Photos.** `assets/brand/` isn't in the project. Please save the photos in `c:\Users\memeo\Downloads\rahal-site\rahal-site\assets\brand\`. Naming them by slot (Q46) makes the boards pick them up automatically.


**Q50 · New wording from the ten pages.** Every page uses live text where it exists. These are the new or recombined lines, by page. Please approve, change or strike them.
- **Home (this round):**
  - «كل الأسئلة»
  - «أدلة 34 بلد، مكتوبة للمسافر العراقي.» It replaces «أدلة لـ 34 بلد», because in Graphik the «لـ» reads like a Latin "J".
  - The offer cards keep «انسخ الكود». After copying, the hand-off sheet shows the code with the page’s live paste hint.
- **Services:**
  - «ادفع من داخل SuperQi بالدينار · أقساط على 3، 5، أو 10 أشهر»
  - «الأقساط للموظفين والمتقاعدين اللي رواتبهم على مصرف الرافدين.»
- **Payments:**
  - «احجز طيران وفنادق بالتقسيط»
  - «بدون فوائد (0%) حسب شروط الحملة»
  - «تحجز لسفرتك وتقسّط المبلغ الكلي، يعني تسافر هسه وتدفع على راحتك بأقساط خفيفة.»
  - «حجزك مقسّم على N أشهر: N أقساط × ✎ المبلغ» and «الشهر 1 … الشهر N»
  - «المصدر: … آخر تحديث 11 تشرين الثاني 2026»
- **Offers:**
  - «انسخ الكود وافتح رحّال» and «أحدث عروض وخصومات رحّال داخل تطبيق SuperQi»
  - «العروض الفعّالة» and «العروض المنتهية»
  - «كيف تستفيد من كود الخصم؟»
  - «للمستخدمين الجدد، خصم 25%» and «للمستخدمين الحاليين، خصم 10%»
  - the empty state «ماكو عروض فعّالة هسه»
  - «انتهى بتاريخ 30 تشرين الثاني 2026» and «انتهى بتاريخ 7 حزيران 2026»
- **Flights:**
  - «احجزها داخل SuperQi، وادفع بالدينار أو بالأقساط.»
  - step titles «اختار رحلتك» and «كمّل وادفع»
  - «اضغط على وجهة ونحطها بخانة «لوين».»
  - «بيانات توضيحية من رحلات مطار بغداد. اضغط على رحلة ونحط وجهتها بخانة «لوين».»
  - «السبت 5 كانون الأول»
  - «من إسطنبول» (arrivals rows)
  - «أسئلة عن الحجز والسفر»
- **Hotels:**
  - H1 «حجز فنادق، من النجف إلى طوكيو». The fallback is the live «الفندق المناسب، في الوجهة الصحيحة، بالسعر الواضح».
  - step titles «ابحث عن فندق», «قارن واختار» and «كمّل وادفع»
  - «بعد اختيار الفندق المناسب، تُكمل بياناتك وتدفع بالطريقة التي تريحك.»
  - «اضغط على مدينة ونحطها بخانة «المدينة».»
  - «تفاصيل تهمّ المسافر العراقي» (the fallback is the live «تفاصيل تهمّك وتهمّنا») and «بعض الوجهات لها اعتبارات خاصة.»
  - the three rows, split from one live sentence: «قرب الفندق من السفارة، للمقابلات», «الموقع من الأماكن الدينية» and «أحياء مناسبة للعائلات في إسطنبول ودبي»
  - «عندك سؤال عن أي وجهة؟»
  - «الإلغاء والاسترداد», with the live article's «الفنادق ممكن تطبق غرامات إلغاء خاصة بيها، حسب سياسة الإلغاء مال كل مورد.»
- **eSIM:**
  - the intro, now internet only: «شريحة إلكترونية مدمجة توفرلك باقات إنترنت دولية تشتغل بأي مكان بالعالم تقريباً.»
  - headings «شلون تشتغل», «التثبيت على تلفونك», «الفرق بين الشريحة العادية و eSIM» and «أسئلة عن رحّال eSIM»
  - the three step texts
  - «اكتب اسم تلفونك»
  - «هاي الخطوات العامة حسب نوع تلفونك.»
  - «رحّال eSIM تعمل في أكثر من 190 دولة.»
  - «إذا واجهتك أي مشكلة بالتفعيل، فريق رحّال موجود.»
  - the sticky-bar label «رحّال eSIM»
- **App:**
  - headings «شلون يبين رحّال داخل SuperQi», «شنو يوفرلك رحّال» and «أسئلة عن رحّال»
  - «احجز الطيران والفنادق وشريحة eSIM، كلها في مكان واحد.» (from the live meta description)
  - «كل وثائق سفرتك محفوظة بالتطبيق.» (from the live English)
  - «التحميل من App Store» and «احصل عليه من Google Play»
  - the screen-reader name «شاشات من التطبيق»
- **Help:**
  - «اختار التصنيف وتلگى جوابك بسرعة.»
  - «شلون أفتح رحّال؟», with «دوس «افتح رحّال بالتطبيق»، وبعدها:» and the three approved steps
  - «منو يكدر يقسّط حجزه؟», answered from the live installments article
  - the links «دليل تركيا», «دليل الإمارات», «دليل جورجيا» and «دليل الأردن»
  - «فريق الدعم داخل التطبيق» and «رحّال للسياحة والسفر، بغداد»
  - «ما لگينا سؤال بهالكلمة.» and «امسح البحث»
- **Travel guide index:** «ابحث عن بلد» and «ما لگينا هالبلد. جرّب اسم بلد ثاني.»
- **Guide template:**
  - «دليل تركيا»
  - «الفيزا للجواز العراقي» and «تحتاج فيزا مسبقة (15–49 سنة)»
  - «اللغة» and «أغلب الأتراك ما يحچون غير التركية»
  - «بهذا الدليل» and «أقسام الدليل»
  - «جيران تركيا» and «خطّط رحلتك لتركيا»
- **Repo text reused on these pages, still unapproved:**
  - «راح نفتحلك رحّال، كمّل من هناك»
  - «ليش تثق برحّال» (Q45)
  - «أسئلة عن الدفع» and «مدة التقسيط»
  - «اسأل على واتساب» and «وجهات مشهورة»
  - the eSIM checker and install texts (Q20)
- **Edits to live text, all pages:**
  - spelling: رخّال → رحّال, سوبركي / سوبر كي → SuperQi, hamzas, «»
  - the approved Rafidain eligibility line in place of «لاشخاص الموظفين…»
  - «15–49» and «من 5 إلى 10 أيام»
  - «الناقل» → «شركة الطيران»
  - em dashes → commas; «!» → «.»
  - paragraphs split at sentence breaks
  - ✎ marks on claims still being checked: support hours, calls and SMS

**Q51 · After the installments campaign.** When the 0% campaign ends, do installments continue (with fees?) or stop? The payments page now shows the campaign as one line with a ✎ end date. It also draws an "ended" state, left empty until you answer. This adds to Q31.

**Q52 · SuperQi for newcomers.** These are the questions a visitor without SuperQi will ask, and nothing live answers them yet:
- Does signing up for SuperQi need a Qi Card or an ID?
- Is SuperQi free?
- Where is Rahal inside SuperQi?
- Does using Rahal need a Qi Card at all? Installments need a Qi Card with installments switched on. How does a customer switch that on? (Adds to Q38.)

**Q53 · eSIM.**
- **«تكمل الحجز»:** in the hand-off steps it reads oddly for buying an eSIM. Should eSIM say «تكمل الشراء»? (Adds to Q37.) The planner's eSIM tab already uses «افتح رحّال بالتطبيق» instead of «كمّل حجزك».
- **FAQ:** the eSIM FAQ now has only two questions, because the others repeated the page. Can the team send real ones (refunds, which phones work, data limits)?
- **Step 3:** it wants the app's «شرائحي» screen (usage and top-up). Does that screen show it? (Adds to Q34.)

**Q54 · Hotels.**
- **Hotel facts:** what may the page say about check-in and check-out, what the price includes, and cancellation? Is «طلب إلغاء أو استرجاع» under «حجوزاتي» also how a hotel booking is cancelled?
- **Iraqi cities:** does Rahal sell hotels in Baghdad, Erbil, Basra, Najaf, Sulaymaniyah and Karbala? The site's place data has them only as airports, and Karbala not at all.
- **Chain logos:** may we show the 8 hotel-chain logos as current partners?

**Q55 · Flights.**
- **Multi-city:** the live page says «أو وجهات متعددة», but the app screens don't show it. Does the app offer it?
- **FAQ:** only 3 booking questions exist. The page would use 5–8 real ones (baggage, changes, documents).
- **Airline logos:** we only have the app's round icons. Flat wordmarks (SVG) would allow a logo row; until then the page lists the six names.
- **Arrivals feed:** in our snapshot, the arrivals are dated 1 Dec, older than the 4 Dec departures. Is that feed stale?

**Q56 · Offers.**
- **End dates:** we need them for the free-eSIM offer and the 40% hotel deal; its post says 1–3 July with no year. (Adds to Q43.)
- **«كود خصم سمر شاكر»:** the live FAQ asks about this code (SUMMER35). It isn't in the offers list and has no end date. Is it still valid? Help leaves it out.
- **Wording:** who counts as «للمستخدمين الجدد»? Is there a terms page to link from «تطبق الشروط والأحكام»?

**Q57 · Travel guides.**
- **Ended offer:** the free-eSIM offer has ended, but it is still in every guide's internet section and meta description. The boards link to Rahal eSIM instead. Will the guides be updated?
- **Order:** the CMS `sort` puts UAE, Jordan and Lebanon after the first 12. The boards start with home's four (Türkiye, UAE, Georgia, Jordan), then the CMS order. Which order do you want?
- **Travel questions:** the live FAQ's travel questions come from one ambassador's post about Latin-American visas. Help shows the guides' own visa answers instead. Is that OK?

**Q58 · Partner form.** «كن شريكا» on the live site is a button with no address. If there is a form page, «كيف أصبح شريكاً» comes back to Help.

**Q59 · Notes on earlier questions.**
- **Q6 (insurance, packages, transport):** the services hub, Help and App leave them out until you answer. Home's help block now asks «كيف أحجز تذكرة؟» instead of «هل تقدمون تأمين سفر؟».
- **Q12 (support hours):** Help, App and Flights mark every 24/7 claim ✎.
- **Q14 (calls and SMS):** the eSIM intro claims internet only, and the calls/SMS answer is ✎.
- **Q34 (screenshots):** still needed:
  - flight results, the payment step, and the ticket in «حجوزاتي»
  - hotel results
  - the eSIM QR step and active line
  - the 8 phone-settings screens for the install guide
- **Q41 (copy inside the app):** «e-SIM» still shows in the real home-screen crop (closing band).
- **Q46 and Q48 (photos):** the eleven pages ask for 44 photos. Name each file by its slot and it shows up automatically:
  - **Page photos:** `hero`, `flights`, `hotels`, `esim`, `hotels-family`
  - **Iraqi cities (hotels):** `city-baghdad`, `city-erbil`, `city-basra`, `city-najaf`, `city-sulaymaniyah`
  - **One per guide, by the guide's slug:** `guide-turkiye`, `guide-uae`, `guide-georgia`, `guide-jordan`, `guide-lebanon`, `guide-egypt`, `guide-qatar`, `guide-azerbaijan`, `guide-malaysia`, `guide-japan`, `guide-greece`, `guide-iran`, `guide-united-kingdom`, `guide-saudi-arabia`, `guide-bahrain`, `guide-syria`, `guide-morocco`, `guide-cape-verde`, `guide-india`, `guide-indonesia`, `guide-thailand`, `guide-maldives`, `guide-russia`, `guide-france`, `guide-germany`, `guide-italy`, `guide-spain`, `guide-portugal`, `guide-netherlands`, `guide-sweden`, `guide-usa`, `guide-canada`, `guide-mexico`, `guide-argentina`

## H · Assemble reset (2026-12-05)
The boards were rebuilt from shadcn/ui, free blocks and one big-company reference per page (DECISIONS AS-01…). Almost all copy is reused from rahal.net or from the A boards (Q45, Q50). These are the only new or recombined lines.

**Q60 · New wording on the assembled boards.** Please approve, change or strike:
- **Home:** «شلون تحجز مع رحّال» (title over the three steps «يفتح SuperQi · تدخل رحّال · تكمل الحجز»); also used on the services hub.
- **Shared:**
  - «تم نسخ الكود» (the toast after copying a code)
  - «خطّط سفرتك» (the planner's name for screen readers)
  - «ما لگينا هالمدينة» (destination search with no result)
  - «وجهات مختارة» (the destination list before typing)
  - the guest counts «نزيل واحد / نزيلان / 3 نزلاء … ، غرفة واحدة» (A used only «نزيلان، غرفة واحدة»)
- **Photo and screen slots** (visible only until the files arrive): «صورة: …», «لقطة من التطبيق: …», «دفع من التلفون».
- **Payments:** «طرق الدفع» (the heading over the two ways to pay; it came from unapproved microcopy).
- **Hotels:** «كيف ألغي حجز الفندق؟» (its answer stays ✎, Q54).
- **eSIM (phone check):** «شركة التلفون», «اختار الشركة», «الموديل», «اختار الموديل».
- **App (newcomer questions; answers stay ✎, Q52):**
  - «تطبيق SuperQi مجاني؟»
  - «التسجيل بتطبيق SuperQi يحتاج كي كارد أو هوية؟»
  - «لازم يكون عندي كي كارد حتى أستخدم رحّال؟»
  - «وين ألگى رحّال داخل SuperQi؟»
- **Guide:** «خطّط رحلتك لتركيا» (A's planner heading, now the button label); «آخر تحديث: حزيران 2026» (taken from the guide's live sources line).
- **Still waiting from Q50:** «راح نفتحلك رحّال، كمّل من هناك» (services closing band).
- **Added in the fix round:**
  - «انتقل إلى المحتوى» (the skip link)
  - «الإشعارات» (the name of the toast area, read by screen readers)
  - the ✎ line on eSIM «طريقة التثبيت اللي يستخدمها رحّال (تلقائي، رمز QR أو يدوي): بانتظار تأكيد الفريق»
  - in the help search, extra matching words that are never shown (رقم/تلفون/واتساب، ساعات/دوام، دينار/دولار/عملة)
- **Reused in new places:**
  - «احصل على رحّال داخل تطبيق SuperQi» (the live /app heading) now titles the closing band on most pages, instead of «حمّل رحّال من تطبيق سوبركي»
  - «شنو يصير بعدين» (A) titles home's three steps
  - «أقل» with its hamza in «احجز في أقل من دقيقتين»

**Q61 · Photos: the list is now ten files, not 44.** The assembled pages need far fewer photos. Save them in `assets/brand/` under these names and they appear on the next build:
- **Service photos:** `flights`, `hotels`, `esim`, `payments` (used on home, the services hub and payments).
- **Guide photos:** the imported Rahal guide images are used now (brief §5). Five of them are mostly sky or blur once the baked title and fade are cropped off, so they show a slot instead: `guide-egypt`, `guide-lebanon`, `guide-portugal`, `guide-canada`, `guide-saudi-arabia`.
  - Any other guide can be replaced the same way (`guide-<slug>`). Weak but kept for now: mexico, cape-verde, indonesia, maldives, bahrain, usa.
- **App screen:** `assets/app-screens/esim-home.png`, plus the screens in Q34. Only two crops of the live screenshots are used (flight search, hotel search form), because the others show the AHLAN31 "25%" banner.

**Q62 · Removed with the assemble rule. Bring any of these back?**
- **Baghdad departures board:** live data, but none of the references has one.
- **App preview:** three screens in tabs.
- **«ادفع بالدينار» panel on home:** the hero line still says it.
- **Guides row and help block on home:** home has six sections at most.

All four are listed in `docs/design/CUT-LIST.md` with reasons. If you want one back, it returns as a plain system component (a table or list), not as a drawn feature.

**Q63 · Opening Rahal from the website.** The critique raised three questions only the team can answer.
- **One tap on phones (decided for the boards; please confirm).**
  - **Before:** every «افتح رحّال بالتطبيق» opened a sheet first (what happens next, «ما عندك SuperQi؟»), then a second tap opened SuperQi.
  - **Now:** on phones, a button with nothing to carry opens SuperQi directly; link.qi.iq already sends visitors without SuperQi to the store. The sheet still opens when it carries something (your planned trip, an offer code), and on desktop for the QR code.
  - **Your call:** keep one tap, or bring the sheet back for every button?
- **Visitors already inside SuperQi.** Many arrive in SuperQi's own browser, and the site still tells them «يفتح SuperQi» and «ما عندك SuperQi؟». Can the SuperQi team tell us how a page can detect that (a user-agent string or a JavaScript bridge)? There, the button could open the mini-app with no extra words.
- **When the link doesn't open.** Some in-app browsers (Instagram, Facebook) don't pass links to other apps. Should the sheet offer a fallback ("didn't open? copy the link / open in the browser")? It needs approved wording.


## I · Merge round (2026-12-06)

**Q60 (more) · New wording from the merge round.** Please approve, change or strike:
- **Booking steps (home "كيف يعمل الحجز", app "شنو يصير بعدين"):**
  - Step 1's line: «زر «افتح رحّال بالتطبيق» يفتحلك رحّال داخل SuperQi، وإذا ما عندك التطبيق يوديك للمتجر.» It says what the tap does.
  - The titles «افتح رحّال بـ SuperQi», «اختار رحلتك» and «كمّل وادفع» and the other two lines are live.
- **Destination cards (flights, hotels):** «اختار وجهة وتنعبى بالبحث.»
- **Home search:** the origin line under «لوين», for example «من بغداد BGW».
- **Banners (for screen readers):**
  - «عروض رحّال» (the carousel's name)
  - «1 من 2» (each banner's position)
  - «البانر السابق» and «البانر التالي» (desktop arrows)
  - «بانر» (the placeholder's label)
- **eSIM step titles over the four live lines:** «تأكّد من تلفونك», «ادخل على رحّال eSIM», «اختار باقتك», «ادفع وفعّل».
- **Hotels step 3:** «دفع مرن بالدينار العراقي أو البطاقات الدولية، والأقساط عبر أقساطي.» (two live lines joined).

**Q64 · The example banner.** The Aqsati / New Year banner isn't in the repo: there is no `assets/banners/` folder, and git has no copy. The board shows two labelled 3:1 slots instead. To see the real one, save it as `assets/banners/aqsati-new-year.jpg` (3:1, about 1800×600, and a 2:1 phone crop if you have one) and send:
1. All the Arabic text written on it, for its `alt`.
2. The campaign's SuperQi deep link, if it opens a specific page in the app.
3. Its start and end dates.
4. The campaign name for analytics.

The entry's dates and link are placeholders until then.

**Q65 · Who adds banners each week?** The system needs one image and one entry (`assets/banners/README.md`). Is that marketing, design or a developer? If marketing, should the list move to a small admin screen later (the site is static today)?

**Q66 · Banners on the Offers page too?** Today banners appear only on home. A customer who saw last week's banner may look for it under «العروض». Showing the active banners there too costs nothing: same file, same carousel.

**Q67 · New packages for the site (CLAUDE.md: ask before adding one).** Rebuilding the site from the boards (MERGE-PLAN §6) needs the shadcn system's packages:
- `radix-ui`
- `cmdk`
- `vaul`
- `react-day-picker`
- `sonner`
- `embla-carousel-react`
- `lucide-react`
- `class-variance-authority`
- `clsx`
- `tailwind-merge`
- `tw-animate-css`

`motion` stays. `gsap` would no longer be used. OK to add these, and to remove GSAP later?

**Q68 · No autoplay on the banners: keep?**
- **Why it's off:** banners don't rotate on their own. Phones show a peek of the next one and dots, and you swipe. Autoplay is against our motion rules, and it would need a pause button (WCAG 2.2.2).
- **If marketing needs every banner seen without a swipe:** it can be added at 6 seconds or more. It would pause on touch, hover and focus, and be off with reduced motion.

**Q69 · The search's picks don't reach the app (Q3, raised again by two reviewers as P1).**
- **The problem:** on flights, hotels and home, visitors fill 3–5 fields, then the sheet says «بالتطبيق اختار نفس الرحلة». The effort feels wasted.
- **Done this round:**
  - Each step list now starts with "results open in SuperQi".
  - The note under the button now says «الأسعار والحجز داخل تطبيق SuperQi», before the tap.
- **Your choice:**
  - **(a)** Ask the SuperQi team to pass at least the destination (and the service) into the mini-app.
  - **(b)** If that can't happen soon, cut the home search to the service tabs plus «لوين».
  - **(c)** Keep the full search as it is.

**Q70 · Offer rules and terms.**
- **PAYDAY40 / LOYAL40:** "25% of what", the cap, any minimum, and whether AHLAN31 combines with them.
- **Terms text:** for each offer. The live AHLAN31 page only repeats «تطبق الشروط والأحكام.», so there is nothing to link to yet.
- **End dates:** still Q43.

**Q71 · Turning on installments (blocking for the payments page).** Step 2 says the Qi Card needs the installment service switched on («مفعلة بيها خدمة الدفع بالتقسيط»), but not where or how.
1. Where does a customer switch it on?
2. Which cards does Rahal accept: Qi Card only, or Visa/Mastercard too? Hotels used to say «البطاقات الدولية».
3. One name for installments across the site: «أقساطي» or «الدفع بالأقساط»?

**Q72 · eSIM install method (Q53, now blocking).** The install steps describe scanning a QR code. The comparison table's install cell now waits on this (✎). If the QR arrives inside SuperQi on the same phone, that phone can't scan it. Is it QR, direct install from the app, or manual? And what is the one-phone route?

**Q73 · Answers only the team can give.**
- **Visas:** one honest FAQ line, «رحّال ما يطلّع فيزا…», with where Iraqi travellers apply. Help's search for «فيزا» finds nothing, and the guide's «تحتاج فيزا مسبقة» has no next step.
- **Support:** where support lives inside Rahal, so the «فريق الدعم داخل التطبيق» row can show the path.
- **eSIM:**
  - Does one eSIM cover a trip through several countries?
  - What should someone whose phone has no eSIM do next?
- **Hotel cities:** Karbala in the hotel search (Q54). The H1 says «من النجف…», but hotels can only find airport cities.
- **Children and rooms:** in the travellers and guests pickers. The board now drops «غرفة واحدة» rather than claim one room for nine guests.

**Q74 · Copy rules.** Reviewers flagged mixed register on the same screen, for example the dialect title «كمّل وادفع» over the MSA line «تُكمل بياناتك…», and MSA FAQs beside dialect ones. Two decisions would settle it:
1. **Register:** Iraqi dialect everywhere, or MSA for legal and FAQ text?
2. **Spelling:** «يكدر» or «يگدر»? Today «يكدر» sits beside «تلگى»/«لگينا».

Once you decide, the strings can be aligned in one pass.

**Q75 · Page-specific closing bands.** Every page ends on the same «احصل على رحّال داخل تطبيق SuperQi»:
- On help, a support visit ends on a booking pitch. «ما لگيت جوابك؟» may fit better.
- On the Türkiye guide, the band doesn't mention Türkiye.

`CtaBand` already takes a title and a line per page. Lines needed.

**Q61 (more) · Photos the reviewers flagged.** Several imported guide photos don't show their country, or are too dark or small (600×630px, soft on phones):
- France: a tree
- Indonesia: sea
- Cape Verde: a hillside
- Germany: dark trees
- Azerbaijan: a night skyline
- Istanbul: a near-black silhouette

Brand photos named `assets/brand/guide-<slug>.jpg` replace them automatically.
