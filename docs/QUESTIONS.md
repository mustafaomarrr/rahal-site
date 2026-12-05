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
- section titles written for V2: «كل اللي تحتاجه لسفرتك»، «ليش تثق برحّال» and the line «أدلة لـ 34 بلد، مكتوبة للمسافر العراقي»
- departures sample label: «بيانات توضيحية»
- installments: «حجزك مقسّم على 3 أشهر» (built from the live «مقسّم على»)
- service captions in the app preview

Note on register: the help and FAQ answers on the live site are in formal Arabic, while the headings are in Iraqi dialect. Pick one register per layer.

## G · Round 3 (2026-12-05)

**Q47 · Support personas.** Please pick one:
- (a) They are real people. Send their real photos, names and hours, and the support section comes back.
- (b) They are not real. They stay cut, and the plain WhatsApp rows remain.

**Q48 · Photos.** `assets/brand/` isn't in the project. Please save the photos in `c:\Users\memeo\Downloads\rahal-site\rahal-site\assets\brand\`. Naming them by slot (Q46) makes the boards pick them up automatically.

