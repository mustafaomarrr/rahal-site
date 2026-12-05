# References: what big companies converge on

**Mobbin collection:** [Rahal.net references](https://mobbin.com/collections/bf17ead9-5d49-440d-ad9d-d57a3be406b2/mobile/screens). It holds 114 saved screens and sections (6–10 per part) and is private to your Mobbin team.

**Local copies:** the 3 best references per part are downloaded to `docs/design/refs/<part>/`. That folder is gitignored, because these are third-party screenshots for internal use only; cite the Mobbin links.

**Not on Mobbin** (searched on iOS and web): Almosafer, Wego, Careem's website, Talabat's website, Hopper's website, Holafly, Tamara. So Mobbin has **no Arabic or RTL reference** for any part, and every RTL adaptation below is ours.

**Rule (design-first brief §4):** take the structure from the convention. Spend originality only on type, colour blocking, photography and the ticket motif.

---

## 1. Hero and what-is-it
- [Wise: flat green hero, a proof line, 2 buttons](https://mobbin.com/sites/sections/60a7108e-7961-402b-b337-c97179c21f4c)
- [Revolut: headline, one line, a single "Download the app"](https://mobbin.com/sites/sections/e936d541-f5ac-4ec3-809e-9723f3c77561)
- [TravelPerk: headline over a real phone showing Flights / Stays / Trains / Cars](https://mobbin.com/sites/sections/248d0038-1aa0-4aae-95fd-5dda4d1182ef)

**The shared pattern:**
- A headline of 3–7 words states the outcome, then one line of concrete proof.
- There is one primary button, sometimes with a quiet secondary.
- The visual is the real product or a real photo, never an illustration.
- The services are visible above the fold, as labelled tabs or inside the phone screen.
- Trust comes right after.

**Rahal:**
- The H1 names the three services; the line under it names SuperQi and dinar/installments (the brief §1 sentence, split in two).
- Arabic has no capitals, so size and weight carry the headline, with line height about 1.3.
- In RTL the text sits on the right and the image on the left.
- Skip Revolut's glass card.

## 2. Service overview
- [Skyscanner: three equal service buttons](https://mobbin.com/screens/213e7732-cf8d-426f-8f4f-09f992df07f6)
- [Air NZ: main services as cards, secondary ones as rows](https://mobbin.com/screens/e163ec78-eda5-4563-9e39-0425b48d7754)
- [Klarna: products as a list of names in large type](https://mobbin.com/sites/sections/2dcd9862-9787-411f-89ae-42a8465f2be6)

**The shared pattern:**
- Each service gets a 1–2 word name, one line, and a link to its own page.
- 3–4 services get equal weight. More than that are split into tiers.
- One section heading, and no illustration on each card.

**Rahal:**
- Flights, hotels and eSIM get equal weight, using the live page names («حجز تذاكر الطيران»، «حجز فنادق»، «رحّال eSIM») and the live facts.
- Payments is not a fourth service; it gets its own section.

## 3. Single-service page
- [Klarna eSIM: intro, phone, how it works, sticky "See plans"](https://mobbin.com/screens/4ac5382a-15bc-4c48-a815-c6864f6cb70e)
- [Klarna Pay in 4: product hero](https://mobbin.com/sites/sections/2966fc6c-073c-4018-95e6-1e1167b628d7)
- [Varo: 3 steps, each with a real app screen](https://mobbin.com/sites/sections/fbf738cf-52b4-48ae-81c3-6c18720dd946)

**The shared pattern**, in this order:
1. Hero: name, promise, one paragraph, CTA, and a real screen.
2. 3–4 benefits.
3. How it works: 3 steps with real screens.
4. Details.
5. FAQ: 5–8 questions.
6. A closing band with the same CTA.

On phones the CTA stays pinned at the bottom.

**Rahal:**
- Every service page uses exactly this order.
- Step numbers and progress run right to left.
- Steps show real Rahal app screens, or a labelled placeholder where we have none.

## 4. eSIM explainer
- [Airalo store: "Where do you need an eSIM?" search, then country rows](https://mobbin.com/screens/ae789519-39a5-43d0-b21b-bb5e05c645d6)
- [Airalo country page: inline compatibility check, packages by days](https://mobbin.com/screens/bb1d326c-ca2d-4e56-8184-214849d79d77)
- [Klarna: a host app explaining a hosted eSIM](https://mobbin.com/screens/4ac5382a-15bc-4c48-a815-c6864f6cb70e)
- Also: [Holafly's «ما هي شريحة eSIM وكيف تعمل؟»](https://esim.holafly.com/ar/what-is-esim/), studied below.

**The shared pattern:**
- A one-line promise, then the destination question before any features.
- Country rows show a flag, a name and the price "from".
- "Does my phone work?" is answered in one inline row.
- Install is 3 short steps, split into iOS and Android, followed by an FAQ.

**Rahal:**
- Keep the live «شنو هي شريحة رحّال eSIM؟» framing.
- The device check stays one row.
- Prices only come from the app (no invented prices).
- Flag rows mirror cleanly.

**Holafly page study** (`docs/design/refs/holafly/`, at 390 and 1440). The page explains one product end to end, in this order:
1. Hero: question H1, one product picture, 3 inline benefits, one CTA.
2. «كيف تعمل» in one plain text card.
3. Install: a method switch (Automatic / QR / Manual) and 3 step cards with simple phone drawings.
4. Benefits as stacked text cards.
5. SIM vs eSIM comparison (✕ / ✓ rows).
6. «لماذا لدينا أفضل شريحة».
7. iOS / Android specifics.
8. FAQ with 9 questions.

The same CTA repeats 3 times. The rhythm is calm: one card style, mostly text, and pictures only where they explain. Holafly uses pastel gradients; Rahal keeps the structure and drops the gradients.

## 5. Search entry
- [Expedia: service tabs, Where / Dates / Travelers, one button](https://mobbin.com/screens/2688223f-e4c6-43d6-ae44-d33a5376fb80)
- [Airbnb: "Where?" sheet, one step open at a time](https://mobbin.com/screens/4d66f8d0-7d45-4b19-b855-34828a46239e)
- [Booking.com: service tabs and a single destination field](https://mobbin.com/screens/5526430c-846d-410e-bfac-1bdae346e0e2)

**The shared pattern:**
- The service switch comes first, then where → when → who, then one button.
- On phones each field is a full-width row with the label above the value, opening a sheet that ends in "Done". On desktop the fields form one bar.
- The simplest entry shows one field.

**Rahal:**
- The site only prefills the app, so the hero uses the short form: tabs + «لوين؟» + «كمّل الحجز بالتطبيق».
- The full planner lives on the service pages.
- «من» sits on the right; the swap and arrow icons flip.
- Airport codes and dates are isolated LTR runs.

## 6. Destination browsing
- [Booking.com: "Trending cities", with the name and "flights from [airport]" under the photo](https://mobbin.com/screens/f607217c-0cb0-4423-8f1c-1d02e2068f4b)
- [Booking.com: region tabs over a photo grid](https://mobbin.com/screens/dbecf3f9-4325-4388-85ab-6962d8b8db3c)
- [Klook: popular destinations, a 2-column photo grid](https://mobbin.com/screens/67b8d0dc-c99b-4e2e-a5c8-0abfd289a3c2)

**The shared pattern:**
- A plain title, then photo cards. Each card has a name and at most one fact.
- Phones show a scrolling row with the next card visible; desktop shows a 4-column grid.
- The whole card is one tap.

**Rahal:**
- The name sits under the photo. This is flat and avoids Booking's gradient scrim.
- The one fact is «من بغداد».
- Rows start at the right edge.

## 7. Offers and promo codes
- [talabat: partner offer, code box with Copy, then "Open the app"](https://mobbin.com/screens/cb0cffdc-23dd-4e4e-bc68-20c7173af9aa)
- [Trip.com: Available / Used / Unavailable codes](https://mobbin.com/screens/bf3c8d44-1b01-44a0-aaca-31d740bcb66d)
- [Keeta: past vouchers greyed, "Expired on…"](https://mobbin.com/screens/3736cc4b-3d9c-4988-80d5-707026404245)

**The shared pattern:**
- The value comes first and large, then a one-line title, the conditions, the code with Copy, and an explicit end date.
- Lists are split into active and ended. Ended offers stay visible and calm.

**Rahal:**
- Latin codes (AHLAN31) are LTR runs.
- No ticket notches, no gradient pop-ups.
- Ended offers keep their real end date.

## 8. Trust and accreditation
- [Wise: "Protecting you and your money", three flat claims](https://mobbin.com/sites/sections/86884925-0fbf-422b-a4cb-0b05900378af)
- [Kiwi.com / Booking Holdings: the parent group in the footer](https://mobbin.com/screens/2b42507b-0a1f-4fae-ac82-338f872d8305)
- [Klarna: customer service, three promises](https://mobbin.com/sites/sections/aa938564-bb96-42cc-964f-824cc5bd096e)

**The shared pattern:**
- 3–6 plain claims, each with a small mark, a title, one sentence and a link to the proof.
- Support appears as named channels with hours.
- The legal entity and the parent group sit in the footer.
- Numbers are rare and dated.

**Rahal:**
- Three claims: IATA badge, «جزء من منظومة SuperQi», and named support (WhatsApp, in-app).
- Airline logos appear under «شبكة واسعة من الشركاء».
- No counts until the team confirms them (Q9).

## 9. Payments and installments
- [Klarna: dated installment timeline](https://mobbin.com/screens/2d3fe1c9-c3c3-4ec8-8ba8-14a7d550c41a)
- [Tabby: 4/6/8/12 payments, one fees line each](https://mobbin.com/screens/1fa0bf0e-ee41-40c2-af8d-6ae1b26ab220)
- [Klarna: "How Pay in 4 works", flat diagrams](https://mobbin.com/sites/sections/b6f0369a-157c-454f-90a2-fe2b6aaaf160)

**The shared pattern:**
- An outcome headline, then 3 steps, then the options with "pay in full" beside "installments".
- One line of conditions under each option, and legal small print last.

**Rahal:**
- «ادفع بالدينار، أو قسّطها».
- Dinar first, then installments over 3 / 5 / 10 months, with the live condition line (Rafidain salary, Qi Card).
- No amounts are invented.
- The timeline needs no mirroring; the segments fill from the right.

## 10. Help and FAQ
- [Booking.com: FAQ split by service](https://mobbin.com/screens/8b7e8a2c-9f25-48c9-8beb-b42bb2a5b52a)
- [Airbnb: FAQ beside a help-center link, first item open](https://mobbin.com/screens/734b8c62-3242-4213-8dfc-ace1534262f5)
- [Airalo: FAQ, then "Contact support" and "Chat on WhatsApp"](https://mobbin.com/screens/74982fa1-fc29-4e69-af4b-cab4fe9ce109)

**The shared pattern:**
- Answers first, contact last.
- Topics appear as plain rows with arrows, not cards.
- 5–8 questions, one open at a time.
- 2–3 contact channels, each with hours.

**Rahal:**
- Rows with left-pointing chevrons.
- WhatsApp (+964 780 502 2222) and in-app support.
- The question of which languages support covers goes to the team.

## 11. App download and hand-off
- [Revolut: desktop deep-link page with a QR code](https://mobbin.com/screens/7b4f7609-bd27-41c8-8a7f-4d067157dad5)
- [Tabby: "Continue to the App" sheet](https://mobbin.com/screens/185a91e0-cacc-4ed2-ad58-f5312b1e7282)
- [CommBank: "Open the CommBank app", which names the host app](https://mobbin.com/screens/243c31a1-e4a4-412e-a2c2-e016d491bc4a)

**The shared pattern:**
- One button that names the destination app, and one line on what you'll do there.
- The fallback stays secondary.
- Desktop gets a QR code and one instruction line.
- Nudges appear at moments of intent, never on arrival.

**Rahal:**
- The button names Rahal and SuperQi.
- The fallback is «ما عندك SuperQi؟» → the app stores.
- QR on desktop.
- Not a load pop-up.

## 12. Header, navigation and footer
- [Booking.com: utilities on top, service tabs below](https://mobbin.com/screens/e25b2928-0a5d-45ee-8982-e817eb8fd93b)
- [GetYourGuide: footer with app strip, language, ways to pay](https://mobbin.com/screens/32c1fed4-b93a-49e8-b444-faef98b10e59)
- [Fly Delta: mobile menu of full-width rows](https://mobbin.com/screens/ae027128-b4de-4b75-a157-ed6735da5205)

**The shared pattern:**
- The header has the logo, a few service links, utilities (language, help, get the app) and one button.
- The mobile menu is a full-height list of large rows.
- The footer has 3–5 columns with Help near the front, app badges, a language selector, and a legal bar.

**Rahal:**
- Logo on the right, utilities on the left.
- Each language is named in its own script (العربية · English · کوردی).
- Probably no currency switch, since everything is in IQD; to confirm with the team.
- The footer carries «وكيل معتمد من IATA» and «جزء من منظومة SuperQi».
