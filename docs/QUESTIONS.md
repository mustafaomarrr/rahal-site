# Questions for Mustafa and the Rahal team

One batched list, ordered by what blocks launch. Each question says what the site does **today** until it's answered, so nothing here stops work.
Reply with the question number (e.g. "Q-02: approved"). Decisions referenced as D-xx are in [DECISIONS.md](DECISIONS.md).

---

## A · Blocking launch

### Q-00 · The master prompt file is missing
`docs/RAHAL-MASTER-PROMPT.md` was not in the project or in `rahal-site.zip`, and it was still missing on the second run, along with the `docs/PROGRESS.md` that run expected. The work followed a plan rebuilt from CLAUDE.md and the rahal-ui skill (D-01, D-20). `docs/PROGRESS.md` now exists and tracks status.
**Send:** the master prompt, saved as `docs/RAHAL-MASTER-PROMPT.md`. The next run will compare its phases with PROGRESS.md and continue from the first unmet one.

### Q-01 · Graphik Arabic font files
`public/fonts` is empty, so the site falls back to the system font (Segoe UI / Geeza Pro). Line heights were tuned on the fallback and may need a small pass once Graphik loads.
**Send:** `GraphikArabic-Regular.woff2`, `-Medium.woff2`, `-Bold.woff2` (400/500/700).

### Q-02 · Copy for the handoff sheet (2 strings)
The sheet that opens before leaving for SuperQi must say plainly what happens next. The live site has no such text, so two strings are ✎ drafts:

| Key | Draft (approve or rewrite) |
|---|---|
| `handoff.next` | راح ينفتح تطبيق سوبركي على رحّال. إذا ما عندك سوبركي، راح توصل لصفحة تحميله. |
| `handoff.confirm` (button) | متابعة إلى سوبركي |

Context: the link (link.qi.iq) opens SuperQi on phones and falls back to the App Store or Google Play when SuperQi isn't installed. On desktop it shows a QR code. Inside Instagram and other in-app browsers it asks the user to "Open in browser".
**Today:** the drafts show with the ✎ mark.

### Q-03 · Main CTA label
Every CTA uses the live label **"حمل التطبيق"** (download the app). The link actually *opens* Rahal inside SuperQi when SuperQi is already installed, so "download" is only right for people without SuperQi.
**Options:** keep "حمل التطبيق" · "افتح رحّال في سوبركي" · something else from the team.
**Today:** "حمل التطبيق".

### Q-04 · SuperQi link and tracking
The link is taken from the live App Store / Google Play buttons: `link.qi.iq/app/3488020199034012/…`. Each CTA now adds its own `utm_source`: `website_hero`, `website_sticky`, `website_menu`, `website_header`, `website_app`, `website_service_flights`, `website_service_hotels`, `website_service_esim`. The live site uses `website_app_showcase_home_appstore`.
**Confirm:** (a) this is the right mini-app link for production; (b) the utm naming works for whoever reads the analytics; (c) the CTA behaviour when the website itself is opened **inside** SuperQi (should it skip the sheet?).

---

## B · Proof and numbers (not used until confirmed)

### Q-05 · Which numbers are real?
The live "تطبيقنا بالأرقام" block shows 263 countries, 54,353 cities, 7,462 destinations, 1.2 million partner hotels and 450+ partner airlines.
**263 countries is more than exist (about 195), so the block can't be used as-is.** Separately, the live app block says eSIM works in "أكثر من 190 دولة". That claim is used in the handoff sheet; please confirm it.
**Today:** the stats section is hidden (`site.stats` empty).

### Q-06 · Testimonials
The live site shows three reviews (محمد · بغداد, كرار · البصرة, زينة إبراهيم · أربيل). Are these real customers who agreed to be quoted?
**Today:** not shown.

### Q-07 · Partner logos
The live "شبكة واسعة من الشركاء" block: which partners can be shown? Please send the logo files.
**Today:** not shown. The flights sheet lists six airlines in text, verbatim from the live flights page. Please confirm those too.

### Q-16 · Support personas
The live "احمد — الخبير الذكي" and "ندى — خبير المساعدة المتميز": real agents or illustrations?
**Today:** not shown. Support appears as "دعم على مدار الساعة" plus contact details.

---

## C · Copy accuracy on the live site (used verbatim; please check)

### Q-08 · Inconsistencies found in live copy
- **a.** The FAQ answer "ما هو رحّال؟" mentions **tour packages** (برامج سياحية شاملة) and eSIM **calls** (المكالمات). The services list has only flights, hotels and eSIM, and the eSIM page says internet only. Keep, or trim?
- **b.** The benefit "تذكرتك بدون طباعة" (paperless ticket) has the body "معلوماتك تكتبها مرة وحدة وبس" (enter your info once). The title and body look mismatched. Correct pairing?
- **c.** The "لماذا تختار رحّال؟" subtitle "نحن نعيد تعريف سفر الشركات…" talks about **corporate** travel. It was dropped. OK?
- **d.** The live meta description says "تطبيق السفر الأول في العراق" / "Iraq's #1 travel app". That is an unverified superlative, so the softer `og:description` is used instead. OK?
- **e.** SuperQi is written several ways: SuperQi, Super Qi, SUPER QI, سوبركي, سوبر كي. Which spelling goes in Arabic sentences? Each string is kept as it appears live for now.
- **f.** There are two Instagram accounts: **@rahal.online** (header icons) and **@rahal.iq** (Instagram section). Which is official? The footer uses @rahal.online.
- **g.** Hamza and spelling in live copy were kept verbatim: الاسعار، اتم، اقل، الاسئلة، اجابتك، او، لاشخاص، بالاقساط، دائما. Should these be corrected, or is this house style?
- **h.** The About page and its "كلشي بمكان واحد" pillar list **visas**, and the live site has a /visa page. Per the brief, Rahal doesn't offer visas, and no visa content is on the new site. Should the live About copy be changed too?

### Q-12 · Partner question in the FAQ
The live FAQ "كيف أصبح شريكاً مع رحّال؟" points to a partnership form that the new site doesn't have. It was dropped.
**Want:** a partner section or form? (A form needs a backend.)

### Q-14 · "Who we are" statement
Right after the hero, the page states: "رحّال ليس مجرد محرّك بحث عن رحلات. نحن نعرف من أين تنطلق، وما الذي يعني أن تسافر من العراق، ونبني كل خطوة على أساس ذلك." This is verbatim from the flights page.
**Approve,** or send the team's preferred one-line description.

---

## D · Design decisions to confirm

### Q-10 · Number style
Numbers use Latin digits (1, 2, 3), matching the live site, where every number is Latin (24/7, +964, 190). Mixing in Arabic-Indic digits (١، ٢، ٣) next to those strings would look inconsistent. One-line switch: `config.numberLocale = 'ar-IQ'`.

### Q-11 · Secondary text colour
`ink-60` (forest at 60%) failed WCAG AA contrast (3.8:1 on white, 3.5:1 on mint). It is now forest at 72% (5.3:1 and 5.0:1). The text is slightly darker. Please confirm with the brand owner (D-10).

### Q-13 · Hero ticket
The decorative boarding pass reads **BGW → العالم**, labelled "مطار بغداد الدولي". It echoes "من قلب العراق إلى العالم". OK?

### Q-15 · Desktop layout
There are no desktop frames yet. From 1024px the header shows inline links and a CTA, and the content stays in a centred 640px column. Phones and tablets are the priority.
**Send:** Figma desktop frames when ready.

### Q-17 · Figma frames for each section
The Figma connector isn't authorised in this Claude session, and no frame links were shared, so the sections follow the starter, the rahal-ui skill and the live site.
**Send:** frame links per section. Each section is one component in `src/components/sections/`, ready to be matched to its frame.

### Q-18 · Lottie
There are no `.lottie` files, so all motion is CSS/SVG/Motion/GSAP. Candidates if the team makes them: eSIM activation, a success tick in the sheet.

---

## E · Scope

### Q-09 · Which pages carry over?
The live site also has About, Blog, Travel guide, Careers, Maktab Rahal, Privacy and Visa. The new site is one page with in-page navigation. The footer links to the live privacy page (`rahal.net/privacy`).
**Decide:** which pages move, which are dropped, and where Blog and Careers will live.

### Q-19 · WhatsApp
The footer "الواتساب" link uses wa.me/9647805022222, the same number as the phone line, taken from the live support cards. Is that the right support channel?

### Q-20 · Offers
The live site shows time-limited promos (the November draw ended on 30 November). Should the new site show current offers? If yes, who updates them, and how often?
