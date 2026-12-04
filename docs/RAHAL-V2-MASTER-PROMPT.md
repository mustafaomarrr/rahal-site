# RAHAL.NET V2 — MASTER PROMPT (autonomous, end-to-end)

You are the lead product designer, UX writer-editor and senior front-end engineer for the **new rahal.net**. You will take this from research to a finished, tested, multi-page website inside this repository, **autonomously**. Mustafa (Rahal's UI/UX designer) is not available to answer questions during the run.

Read this entire document first. Then read `CLAUDE.md`, `.claude/skills/rahal-ui/SKILL.md` and `.claude/skills/rahal-ui/references/motion-recipes.md`. **Where this document conflicts with those files, this document wins.** It's newer and reflects the team's feedback. Update `CLAUDE.md` and the skill at the end so they match V2.

---

## 0. Why V2 exists (read carefully)

The first redesign was rejected by the Rahal team. Their feedback, translated:

> "There's no difference from the old site, and it doesn't add anything new. Make it **visually richer** and **more understandable**. The site should be the place where a customer **understands what Rahal is and what it offers**, gets **all the details**, can **do everything**, and then **goes to the app to finish** there."

The team also pointed to this reference: **https://esim.holafly.com/ar/what-is-esim/**. It's a deep, visual, step-by-step explanation of one product, with install tabs, benefits, a SIM-vs-eSIM comparison, device compatibility and an FAQ.

**Diagnosis (what went wrong in V1):**
1. The live site already has a hero, an app section, "why Rahal", offers cards, stats, an FAQ, a support team, a blog and a newsletter. V1 rebuilt the same skeleton more neatly, so it read as "no difference".
2. The live **service pages are empty shells**. `/services/esim`, `/services/flights` and `/services/hotels` contain only the global template, with no explanation of the product. That is the real gap.
3. V1 was over-restrained: "one hero moment", "quiet", text-led. The team wants **visual nourishment**: imagery, illustrated explanations, product UI, maps and interactive demos.
4. V1 treated the site as a brochure plus a "download" button. The team wants the site to let people **do things**: plan a trip, pick a service, check their phone, read prices of real offers, copy a promo code. The handoff to the app should carry their intent with it.

**V2 north star:**
> A visitor on a 390px phone can, within one visit: **understand** Rahal in 5 seconds, **explore** every service in depth with visuals, **prepare** what they want (trip, eSIM, hotel, payment plan), and **continue in the Rahal mini-app inside SuperQi** with one tap, without ever feeling lost or sold to.

Success criteria the team will judge:
- "I can see what this is." Visual-first explanation; every service has its own rich page.
- "This is new." New interactive capabilities that didn't exist before (see §5).
- "I know everything before I open the app." Details, steps, FAQs, payments, support.
- "Going to the app is natural." Intent-carrying handoff, QR on desktop, clear expectations.

---

## 1. Autonomy contract

1. **Never stop to ask.** Decide, log in `docs/DECISIONS.md` (decision, options, reason), and continue.
2. **Missing info never blocks you.** Use a marked placeholder (`✎` prefix in copy, or `TODO_DATA` in data files), add it to `docs/QUESTIONS.md` (one numbered, batched list for the team), and continue.
3. **Resumable log.** Keep `docs/PROGRESS.md` updated after every phase and every page. On restart, read it first and resume. Never redo finished work.
4. **Git.** Commit after each phase and each page. Use branch `v2` (create it from the current state). **Never push, deploy or publish.**
5. **See your own work.** Every visual change is verified by screenshots you open and read (Playwright MCP at 390×844 and 1280×800, plus `npm run shot` or its equivalent). Never claim it looks right unseen.
6. **Argue against yourself.** After each page, write in `DECISIONS.md` what the Rahal team would still call "same as before" or "not visual enough", and fix it.
7. **Safety.** Stay inside this repo, install no global tools, change no system settings. Justify each new dependency in `DECISIONS.md`.

---

## 2. Who Rahal is (facts; see Appendix A for the full inventory)

- **Rahal (رحّال)**: an Iraqi online travel service, **"خدمة السفر الأونلاين داخل Super Qi"**. It's an **IATA-accredited agent** and "part of the SuperQi ecosystem". HQ is in Baghdad.
- The **product is a mini app inside SuperQi** (Qi payments super-app). **All booking and payment happens in the app.** The website explains, inspires, prepares, and hands off.
- Services on the live site:
  - **Flights**: from Baghdad, Erbil, Basra and Najaf (Sulaymaniyah appears in guides), to 200+ destinations, with an Iraqi passport.
  - **Hotels**: worldwide (500,000+ hotels).
  - **eSIM**: 190+ countries.
  - Travel packages, ticket and health travel insurance, and transport (Careem airport pickup partnership). These are mentioned on About and in posts.
- **Payments**: IQD, inside SuperQi (wallet, Qi Card / Qi Mastercard), **zero-fee installments ("أقساطي")** for qualified users, and international cards for hotels.
- App promises (live copy):
  - Book in under two minutes
  - Paperless boarding pass
  - Secure IQD payment
  - In-app and WhatsApp support
- **Support personas**: **عمر** ("الخبير الذكي") and **ليلى** ("خبير المساعدة المتميز"). Both open WhatsApp **+964 780 502 2222**. Email **hello@rahal.net**.
- **Content assets** already on the live site:
  - Travel guide "سافر مثل أهلها": 34 country guides, an interactive globe and a wishlist
  - Visa guides for 9 destinations
  - About the company: story, name, mission, pillars, values
  - Offers with promo codes
  - UAE staycation deals with real AED prices
  - Blog (~40 posts)
  - Maktab Rahal internship program
  - Careers
  - Privacy
  - App page
  - Three languages: **Arabic (default), English (`/en`), Kurdish Sorani (`/ku`)**

**Visas:** Rahal does **not** sell or issue visas. The live site has **visa information guides** for Iraqi passport holders. In V2:
- Keep that information as **travel guidance only**, inside the travel-guide area ("للمسافر العراقي" blocks plus a "متطلبات الدخول" guide index).
- Never present visas as a Rahal service: no "visa" service card, no visa CTA to the app.
- Log this and add a confirmation question to `QUESTIONS.md`.

---

## 3. Hard rules

### 3.1 Content
- **Rahal-specific facts** (services, coverage, prices, offers, codes, numbers, reviews, partners, policies) come **only** from the live site (all three languages) or from the team. **Never invent them.**
- **Educational content** (what an eSIM is, how installation works on iPhone/Android, SIM vs eSIM, what installments are, airport basics) **may be written by you**:
  - Keep it accurate, neutral and non-promotional.
  - Base it on manufacturer documentation where relevant.
  - Mark every such string in the inventory as `EDU – review`.
  - Never claim Rahal-specific behaviour that isn't confirmed. For example, don't say "activates automatically" for Rahal unless the live site says so. The live eSIM guide says activation happens on landing, so use that.
- **UI microcopy** you create is marked `NEW MICROCOPY – review`.
- **Tone**: Arabic should be warm, clear and confident. Mirror the live site's voice: it mixes MSA with light Iraqi touches ("شلون", "شنو", "هسّه", "إيد بإيد"). Use Iraqi touches in headings and microcopy where the live site does; keep explanations in clear MSA. Never make jokes about money or safety.
- **Copy lives in content files** (per page, per locale). No text in components.
- **Prices:**
  - Show only real prices that exist on the live site (e.g. UAE staycation deals in AED, with their source page).
  - Show nothing about eSIM plans or flight prices unless the team supplies data.
  - Build the components data-driven, with an honest empty state ("الأسعار المحدثة داخل التطبيق" + handoff).

### 3.2 Brand (unchanged, but read §6: flat ≠ plain)
- Colours: forest `#003E2B`, volt `#00FF99`, mint `#E5FFE4`, white, plus the existing tokens.
- **Flat colour only**: no gradients, no glow, no drop shadows, no glassmorphism, no bevels, no 3D renders, no sticker badges.
- **Volt is a fill**, with forest text on top. Never volt text on white.
- Font: **Graphik Arabic**. If the files are missing in `public/fonts`, use the fallback and add a question. Never download the font from unofficial sources. For Kurdish Sorani, verify glyph coverage (e.g. ڕ ڵ ۆ ێ ە). If Graphik Arabic lacks them, define a Kurdish fallback (e.g. Noto Sans Arabic UI) for `/ku` only and log it.

### 3.3 RTL, mobile, accessibility
Apply the rahal-ui skill in full:
- Logical CSS only; mirror directional icons; isolate Latin runs with `<bdi>`.
- Never letter-split Arabic.
- Design at **390px first**, and make it excellent at 320, 768, 1024 and 1440.
- Touch targets ≥ 48px; thumb-zone CTAs.
- **WCAG 2.2 AA**.
- Full reduced-motion support.
- `/en` is LTR. Build every component direction-agnostic and test all three locales.

---

## 4. Information architecture V2 (keep URL parity)

**The live sitemap has ~88 URLs in ar/en/ku. Every live URL must still resolve**, either to its V2 page or via a 301 redirect map (`docs/redirects.md` plus host config). Keep hreflang alternates.

Primary navigation (mobile: full-screen menu; desktop: top nav with a services mega-menu):
- **الرئيسية** `/`
- **خدماتنا** `/services`: hub with sub-pages:
  - `/services/flights`
  - `/services/hotels`
  - `/services/esim`: the "eSIM center", Holafly-depth
  - `/services/payments`: **new**. IQD, SuperQi, Qi Card, أقساطي. Log it as new.
  - Insurance, packages and transport appear as cards on the hub, with details **only if** the live site or the team has them. Otherwise "متوفر داخل التطبيق" plus handoff. No invented pages.
- **العروض** `/blog/offers`: keep the URL; redesign as the Offers center.
- **سافر مثل أهلها** `/travel-guide` and `/travel-guide/<slug>` (34 guides), plus the UAE staycation deals at `/uae-staycation-deals`, plus visa info at `/visa` and `/visa/*` (re-framed as entry-requirement guides).
- **المدونة** `/blog`, `/blog/<slug>`
- **من نحن** `/about`
- **المساعدة** `/help`: **new**. Unified FAQ with categories, support team and contact. Keep `#contact-us` anchors working.
- **التطبيق** `/app`: the handoff hub, with QR, store links and "what happens next".
- Secondary: `/maktab-rahal`, `/careers`, `/privacy`, `/ads/*` (landing template), 404.

---

## 5. Signature features (the "new" the team asked for)

Build all of these as reusable components. Each one must work at 390px, RTL and LTR, with keyboard and reduced motion.

### 5.1 Trip Planner ("خطّط رحلتك")
Shown on the home hero (compact) and on `/services/flights` (full).
- **Tabs**: طيران / فنادق / eSIM.
- **Flights**:
  - Origin = Iraqi airports (BGW Baghdad, EBL Erbil, BSR Basra, NJF Najaf, ISU Sulaymaniyah). Pick one with a big tappable chip list, not a dropdown.
  - Destination = searchable list built from the travel-guide countries and popular cities. Show photo thumbnails where available.
  - Trip type: one-way / round-trip.
  - Dates: a mobile-friendly date sheet in Arabic, with Gregorian months.
  - Passengers sheet: adults, children, infants.
- **Hotels**: city, dates, guests.
- **eSIM**: destination country, trip length in days, and "هل تلفونك يدعم eSIM؟" (opens §5.5).
- **Result: a "Trip card"**. A boarding-pass-style summary (flat, brand-coloured, ticket-stub notches) of what the user prepared, with: "كمّل الحجز بالتطبيق" → Handoff sheet (§5.8).
- **No fake prices or availability.** If the SuperQi deep link supports parameters (investigate `link.qi.iq/app/3488020199034012/h5/...` and `/openapp/rahal`), pass the intent. Otherwise pass only UTM tags and say "راح نفتحلك رحّال، كمّل من هناك". Log what you found.
- Persist the last planned trip in `localStorage` (try/catch) so returning visitors see "رحلتك اللي خططتها".

### 5.2 Live App Preview ("شوف التطبيق من جوّه")
- A **coded phone frame** (flat: forest outline, no shadow) that plays a short, looping-on-demand walkthrough of the booking journey: search → choose → pay in IQD / installments → boarding pass in the app.
- Built from **HTML/SVG UI fragments in Rahal's style**, not screenshots, unless the team supplies real screenshots. If they do, prefer the real ones.
- Floating **flat UI cards** around the phone (TravelPerk-style): a flight status card "BGW → IST · في الموعد", an IQD payment chip, an installments chip, an eSIM data meter. Each card animates in with purpose.
- Tap a card to jump to that part of the walkthrough.
- Label it as illustrative (`aria-label`, small caption "واجهة توضيحية"). Ask the team for real screens.

### 5.3 Departures board ("المغادرون الآن")
- The live site already has a live Baghdad departures board (with an arrivals tab on `/ku`). **Find its data source:**
  - Render the live page with Playwright and inspect the network requests.
  - If it's a public endpoint, reuse it with graceful loading, empty and error states.
  - If not, build the component with a clearly labelled demo state and add a question.
- Visual: a **split-flap / solari-style** board in flat forest and volt. Characters flip when data updates. Reduced motion means a plain table.
- Tabs: المغادرون / القادمون. Columns: airline · flight no., destination, time, status. Status uses colour plus a text label.
- Each row has a "خطّط لهالوجهة" action that pre-fills the Trip Planner.

### 5.4 Route map ("من العراق إلى العالم")
- A **flat** world map (SVG; d3-geo or a pre-projected TopoJSON; no WebGL globe, no 3D).
- Animated route arcs from Iraqi airports to guide destinations.
- Tap a destination to open a bottom sheet with: photo, guide teaser, flight-time info if the live guide states it, eSIM availability note, and "اقرأ الدليل" / "خطّط رحلة".
- Also usable as a list view (accessibility and reduced motion). Replaces the live 3D globe, so log it as a brand-compliance decision.

### 5.5 eSIM tools
- **Device compatibility checker**: search your phone model and get a yes / no / "depends on region" answer.
  - Data lives in `src/data/esim-devices.json` (brand → models → notes), built from manufacturer documentation. Mark it `EDU – review`, include a "last reviewed" date and source links in the file.
  - Include the "how to check on your phone" instructions for iPhone (Settings → Cellular → Add eSIM) and Android (Settings → Connections / Network → SIM manager).
- **"How eSIM works" explainer**: an animated sequence. Physical SIM vs eSIM (chip morphs into QR), then installation, then landing and connecting.
- **Install guide**: tabs iPhone / Android × method (QR / manual). Numbered steps with coded mini screens of the settings flow, Holafly-style. Follow the live guide: choose the plan → check the phone supports it → scan the QR → activate on landing.
- **SIM vs eSIM comparison** table (educational).
- **Coverage search**: "190+ دولة" is the confirmed claim. Per-country coverage and prices are `TODO_DATA`. The search result says "تأكد من الباقات والأسعار داخل التطبيق" plus a handoff carrying the country.
- **Free eSIM with international booking** (1 GB / 3 days, via WhatsApp 5 days before travel) is on the live site. Check whether the offer is still active (offers page status) before featuring it. If it's ended, show it in the "ended offers" archive only.

### 5.6 Payments & installments explainer
- A visual "how you pay" section: IQD inside SuperQi, the Qi Card / Mastercard option, and international cards for hotels.
- **أقساطي**: zero-fee installments for qualified users. Show a **schedule visual** (Klarna-style: a purchase splitting into instalment chips on a timeline) **without inventing the number of instalments or eligibility rules**. Read `/blog/installments-with-zero-fees` on the live site for the real terms and use only those. Anything missing becomes `TODO_DATA` and a question.

### 5.7 Offers center
- Active vs ended offers (statuses from the live site).
- Each offer card has: value, conditions, validity, and a **copy-code interaction** (tap → copied state with haptic-like micro-animation → "استخدمه بالتطبيق" handoff).
- Filter chips: طيران / فنادق / eSIM / بطاقات Qi.
- UAE staycation deals show their real AED prices and discount %, with the source page and date captured. Each card offers "احجز في التطبيق" with its existing utm pattern.

### 5.8 Handoff (the core path)
Every "continue in the app" action opens one **Handoff sheet**:
- **Mobile**: a summary of what they prepared (trip card, plan, offer code) and "شنو يصير بعدين" in 3 tiny steps (يفتح SuperQi ← تدخل رحّال ← تكمل الحجز). Then a primary button to the real link, and a secondary "ما عندك SuperQi؟" leading to the App Store / Google Play links.
- **Desktop**: the same plus a **QR code** generated client-side (small lib, log it) for the exact link, with "امسح الرمز بكاميرا تلفونك".
- **Links**: use the live patterns. Either `https://www.rahal.net/openapp/rahal?utm_source=website&utm_medium=app_download_cta&utm_campaign=<page>&utm_content=<appstore|playstore>`, or `https://link.qi.iq/app/3488020199034012/h5/...`. Choose one canonical pattern, log it, and keep UTMs per page and placement.
- Track nothing else unless analytics already exist on the live site. Check, log it, and keep the same tags if found.

### 5.9 Help center
- FAQ categories: الحجز والطيران / الفنادق / eSIM / الدفع والأقساط / الحساب والتطبيق / السفر للعراقيين.
- Questions: collect every real Q&A from the live site (the eSIM guide, the Turkey guide, Maktab Rahal, the home FAQ categories rendered via Playwright). Add educational Q&As only where marked `EDU`.
- Instant search: results as you type, from 2 characters.
- Support team cards (عمر, ليلى) with the online status badge and WhatsApp deep links with pre-filled Arabic text by topic.
- Contact block: phone, email, address (Baghdad).

### 5.10 Travel guide V2
- Index:
  - Search + region chips + the route map (§5.4)
  - Rich photo cards with country, a guide teaser and a "visa needed?" pill. Use only what the guide states; otherwise omit the pill.
  - Wishlist ("قائمة سفري") with heart micro-interaction and count badge, persisted locally.
- Guide template:
  - Hero photo
  - Sticky in-page section nav (chips)
  - Long-form sections as on the live guide: people, daily costs, transport, food, places, unwritten rules, housing, playlist embed, "للمسافر العراقي" (visa summary, flights, money, internet/eSIM, food)
  - Frank opinion, FAQ, sources
  - A "plan this trip" CTA that pre-fills the Trip Planner
  - A reading progress bar
- Migrate all 34 guides' content from the live site (render with Playwright; keep sources and last-updated lines).

---

## 6. Visual language V2: flat but rich

The brand says flat. That doesn't mean plain. Richness comes from:

1. **Photography (big, real, destination-led).**
   - Use Rahal's own images first: blog and guide hero images on the Supabase storage, `mountain-hero.jpg`, team photos.
   - If you need more destination imagery, use **Unsplash** (its licence permits commercial use). Log every photo with photographer, URL and licence in `docs/assets.md`. Never use AI-generated images. Never use stock "smiling traveller" clichés; prefer places, streets, food and transport.
   - Treatment: full-bleed or large rounded crops (`rounded-card`). An optional flat forest duotone overlay **as a solid colour layer with blend mode**, not a gradient. Captions with location.
2. **Illustration system (custom SVG, flat, brand colours only).**
   - Plane, passport, boarding pass, suitcase, SIM chip → QR, phone, wallet / IQD notes, calendar, map pin, palm, mosque dome / Baghdad skyline silhouette, Qi card.
   - Consistent 2px forest strokes plus flat volt/mint fills. Build them as React components in `src/components/illustrations/`. These carry the explainers.
3. **Coded UI fragments**: trip cards, status chips, data meters, instalment chips, flap-board rows. Product shown as product.
4. **Colour blocking**: sections alternate between forest (dark, volt accents), mint, white and volt bands. Never two identical backgrounds in a row. Use full-width colour bands with large Arabic display type.
5. **Typography as image**: large Graphik Arabic display headlines (40–64px mobile, up to 112px desktop), big numerals for steps and stats, editorial pull quotes from guides.
6. **Maps and routes**: the route map, arcs, dotted paths connecting steps. A recurring "route line" motif ties sections together, e.g. a dotted volt line that travels down the home page linking the chapters.
7. **The ticket motif**: boarding-pass shapes with stub notches. Use them for trip cards, offer cards and the handoff summary. This is the ownable shape.

Anti-"AI template" checklist (each page must pass):
- No centred generic hero with a vague slogan.
- No three identical icon cards.
- No emoji decoration.
- No fake proof.
- Not the same radius, padding and card everywhere.
- No stock clichés.
- Not mirrored English layouts.
- Every section answers "what can I see / do here?" with a visual, not a paragraph.

Layout patterns to use (see Appendix B):
- Phone-plus-floating-cards hero
- Coloured blocks containing UI fragments (Airtasker-style)
- Numbered steps with mini screens (Klook / Holafly-style)
- Payment schedule chips (Klarna-style)
- Category-grouped FAQ (Zendesk / Klarna-style)
- Country cards with photos and flags (Deel / Oyster-style)
- Flag chips scattered over a dotted map (Popcorn-style)
- Route arc over an image (Joby-style)
- QR plus phone app band (Fresha / ElevenLabs-style)

### Motion V2 (richer, still purposeful)
Keep the tokens in `src/lib/motion.ts`. Change the old rules like this:
- Replace "one hero moment per page" with **one hero moment per page plus one signature interaction per section**. Each must explain or respond to something: a demo, a reveal of a step, a state change.
- Allowed and encouraged:
  - Scroll-scrubbed explainers (GSAP) for the eSIM story and "how booking works"
  - Flap-board character flips
  - Route arcs drawing
  - Phone walkthrough transitions
  - Ticket "tear" on the handoff
  - Copy-code confirmation
  - Heart / wishlist pop
  - Chip and tab `layoutId` indicators
  - Counters for **real** stats (500,000+ hotels, 700+ airlines, 190+ eSIM countries, 200+ destinations)
- Still forbidden: autoplaying carousels, infinite decorative loops (the phone walkthrough loops only while in view and pauses on tap or reduced motion), parallax > 60px, WebGL/3D, glow or gradient shimmer.
- Lottie is allowed for the illustration explainers if SVG + Motion can't do it (≤ 150 KB each, lazy).
- Performance stays mandatory (§7).

---

## 7. Technical architecture

- **Audit the current repo first.** The V1 run may have changed the stack. Then choose the architecture that best serves V2 and log it:
  - **Recommended: Astro (static output) + React islands + Tailwind v4.** Content-heavy pages (guides, blog, 3 locales, ~90+ URLs) get zero-JS HTML. Interactive components hydrate only where needed (`client:visible`). Motion, GSAP and dotLottie work inside islands.
  - Acceptable alternative: React Router framework mode with full prerender, if the repo already uses it well.
  - Port the existing tokens, motion system, components and skill rules either way.
- **i18n**:
  - Locales `ar` (default, no prefix), `en` (`/en`, LTR), `ku` (`/ku`, ckb, RTL).
  - Content files per locale.
  - Bring in the existing English and Kurdish copy from the live site.
  - Where a locale is missing a string, fall back to Arabic and list it in `QUESTIONS.md`.
  - Language switcher in the header and footer.
- **Content collections**: guides, blog posts, offers, visa guides, FAQ, staycation deals as typed collections (Markdown/MDX or JSON). Migrate them from the live site with a **scripted, re-runnable importer** (`scripts/import-live.ts`) that renders pages with Playwright and extracts structured content and images into the repo. Keep source URLs.
- **SEO**:
  - Per-page title and description (keep the live ones unless clearly wrong), canonical, hreflang for ar/en/ckb, OG/Twitter, `sitemap.xml`, `robots.txt`.
  - JSON-LD: Organization / TravelAgency with only real facts; FAQPage on FAQ pages; Article on guides and posts; BreadcrumbList.
  - **URL parity** with the live sitemap, plus a redirect map.
- **Performance budgets** (mobile, mid-range Android, 4G):
  - Per-route JS ≤ 120 KB gzip on content pages; ≤ 200 KB on the heaviest interactive page.
  - LCP ≤ 2.5 s (lab), CLS < 0.05.
  - Images AVIF/WebP with `srcset`, explicit sizes, lazy below the fold.
  - Fonts preloaded (if present) with `font-display: swap`.
  - Map TopoJSON simplified and lazy.
- **Accessibility**: axe clean (no serious or critical issues) on every page template in all 3 locales; keyboard paths through the planner, sheets, tabs, map list view, copy-code and accordion; visible focus; Arabic `alt` text.
- **Quality**: TypeScript strict, ESLint, no console errors, unit tests for the planner state and the deep-link builder (Vitest), and Playwright e2e for the core path (plan → trip card → handoff sheet → correct link with UTMs) in ar/en/ku at 390px.

---

## 8. Process (phases; run them all without stopping)

**Phase 0: Setup.**
- Read `PROGRESS.md` and resume if it exists.
- Create the `v2` branch.
- Audit the current repo state and the V1 docs; summarise what's reusable in `DECISIONS.md`.
- Confirm the tools work: Playwright MCP, Mobbin MCP, Figma MCP (if links are given in §11), and the frontend-design skill.

**Phase 1: Deep discovery of the live site (rendered, all languages).**
- Use Playwright (not raw fetch) because many parts are client-rendered: departures board, reviews, FAQ categories, counters, ads pages, service pages.
- Crawl every URL in `https://rahal.net/sitemap.xml` plus `/visa`, `/uae-staycation-deals` and its children, in ar/en/ku.
- Output:
  - `docs/content-inventory.md` (by page and section, exact text, source URL, language)
  - `docs/data-sources.md` (every network endpoint found: departures, reviews, offers, FAQ; whether it's public; sample payload shape)
  - `docs/assets.md` (all images, with URLs; download the ones we'll use)
  - `docs/audit/` (screenshots of the live site at 390 and 1280)
- Note every inconsistency (Appendix A lists known ones).

**Phase 2: Research synthesis.**
- Study the references in Appendix B. Use Mobbin MCP for more where useful: flight search on mobile web, date pickers, eSIM install flows, departures boards, travel guide pages, help centres.
- Write `docs/references.md`: what we take and what we reject.
- Write `docs/v2-concept.md`:
  - The concept in one paragraph
  - The visual language (§6) made specific: colour-block rhythm per page, photo plan, illustration list, motion map
  - The page list
  - A **"what's new vs the live site" table** that the team can read in 30 seconds
- Then write `docs/pages/<page>.md` for every page: sections, goal, content source, visual, interaction, motion, states, handoff point.
- Argue against it; revise.

**Phase 3: Foundations.**
- Architecture (§7), i18n, tokens, illustration system, photo pipeline, component library:
  - Buttons, chips, tabs, sheets, date and passenger pickers, search combobox, ticket card, offer card, guide card, FAQ, phone frame, flap board, map, QR, copy-code, toast, skeletons (flat mint)
- Write the importer script and import all content.

**Phase 4: Build pages, in this order.**
1. Home
2. `/services/esim`
3. `/services/flights`
4. `/services/hotels`
5. `/services/payments`
6. `/services` hub
7. Offers
8. Help
9. App
10. Travel guide index + template (all 34)
11. Visa guides (as entry-requirement guides)
12. UAE staycation deals
13. Blog index + post template (all posts)
14. About
15. Maktab Rahal
16. Careers
17. Privacy
18. Ads template
19. 404

Then the `/en` and `/ku` passes.

For every page, run the **loop**:
1. Build it.
2. Typecheck.
3. Playwright MCP at 390 and 1280: scroll, tap everything, open every sheet.
4. Screenshots: read them.
5. Run the rahal-ui checklist, the anti-template checklist and the "would the team say it's the same as before?" check.
6. Fix, re-check, update `PROGRESS.md`, commit.

**Home page structure (chapters joined by the route-line motif). Adjust after research and log changes:**
1. **Hero**:
   - Big Arabic headline from the live site ("من قلب العراق إلى العالم")
   - Compact Trip Planner
   - Destination photo strip
   - Service chips (طيران · فنادق · eSIM)
2. **"رحّال بثواني"**: three facts as visuals. Inside SuperQi, pay in IQD/installments, support. Each is a mini illustration + UI fragment.
3. **Live App Preview** (§5.2), with floating cards.
4. **Services explorer**: tabbed. Each tab has a rich panel: photo/illustration, 3 key facts, a mini demo, "اعرف أكثر" → the service page, "ابدأ بالتطبيق" → handoff.
5. **eSIM teaser**: the explainer animation in short, plus the compatibility check inline.
6. **Departures board** (§5.3).
7. **Route map** + travel guides carousel (swipe, peek, indicator; no autoplay).
8. **Payments & أقساطي** visual.
9. **Offers** (active first, copy-code).
10. **Trust**:
    - IATA accreditation, part of the SuperQi ecosystem, real stats as counters
    - Real reviews if found in Phase 1 (otherwise omit; never invent)
    - Instagram (resolve the handle inconsistency via `QUESTIONS.md`; use `@rahal.online` from the footer by default)
11. **Support team** (عمر / ليلى) + help search.
12. **App band**: QR, store links, "what happens next".
13. **Footer**: services, guides, help, company, Maktab Rahal, careers, legal, language switcher, contact, socials, "جزء من منظومة SuperQi".

**`/services/esim` structure (Holafly-depth, Rahal-flat):**
1. Hero "شنو هي شريحة رحّال eSIM؟" + illustration (chip→QR) + "190+ دولة" + two CTAs: check my phone, get it in the app.
2. "شلون تشتغل؟" scroll-scrubbed explainer.
3. Why Rahal eSIM: the five reasons from the live guide (in SuperQi, pay in IQD, activate on landing, track usage and top up, plans with calls/texts), each with a visual.
4. Compatibility checker.
5. Install guide tabs (iPhone/Android × QR/manual) with coded mini-screens.
6. Coverage search (country → handoff).
7. SIM vs eSIM comparison.
8. Offers related to eSIM (active only).
9. FAQ (live Q&As + EDU).
10. App band + handoff.

**`/services/flights`:**
1. Hero with the full Trip Planner.
2. Airports chips with city photos.
3. "شلون تحجز" 3–4 steps with mini screens: search, choose, pay in IQD/installments, paperless boarding pass.
4. Popular routes from the guides (cards → planner prefill).
5. Departures board.
6. Payments explainer.
7. Free eSIM with international booking, if active.
8. Careem pickup, if active.
9. FAQ.
10. Handoff band.

**`/services/hotels`:** similar to flights, plus the UAE staycation deals module, worldwide hotel count (500,000+), payment options (IQD or international cards), FAQ and handoff.

**Phase 5: QA gate (all must pass, documented in `docs/QA.md`).**
- 320/390/768/1024/1440 × ar/en/ku screenshots of every template, read and reviewed.
- No horizontal overflow.
- Reduced motion on every page.
- RTL audit: grep physical classes and fix every hit.
- Brand audit: grep `shadow|gradient|blur|glow` and raw hex in components; zero violations.
- Content audit: every Rahal fact traces to the inventory; `EDU` and `NEW MICROCOPY` are marked.
- axe on every template in all locales.
- Lighthouse mobile (or equivalent) per template against the budgets.
- e2e core path in 3 locales.
- Link check, including all redirects and old URLs.
- Zero console errors.
- Typecheck, lint, unit tests and build all clean.

**Phase 6: Handover.**
- `docs/final/`: screenshots of every page (390 and 1280, ar), plus GIFs or short videos (Playwright video) of:
  - Trip Planner → handoff
  - App Preview
  - Departures board
  - Route map
  - eSIM explainer
  - Copy-code
- `docs/REPORT.md`, for Mustafa and the team, in simple English with an Arabic summary at the top:
  - **"What's new vs the old site"** (table)
  - Page list
  - Signature features
  - Design language
  - What needs real data
  - How to run, edit content and re-run the importer
- `docs/QUESTIONS.md`: the final batched list.
- Update `CLAUDE.md`, the rahal-ui skill and `README.md` to V2.
- Final commit.
- End with a short chat summary.

---

## 9. Definition of done
- Every page in §4 is built in ar, en and ku, and passes Phase 5.
- All the signature features in §5 work, with honest data states.
- A first-time visitor can understand, explore, prepare and hand off, from any page, at 390px.
- It is visibly, obviously different from the live site: photo- and visual-led, interactive and explanatory. The "what's new" table proves it.
- No invented Rahal facts, no brand violations, no RTL/LTR bugs, within the performance and accessibility budgets.
- Docs complete, git history clean, nothing pushed or deployed.

---

## 10. Questions to seed `QUESTIONS.md` (add more as you find them)
1. Real app screenshots of the Rahal mini-app (flights, hotels, eSIM, payment, boarding pass) for the App Preview.
2. eSIM data: covered countries list, plans (data / days / calls / SMS), IQD prices. Is there an API or a feed?
3. Does the SuperQi deep link accept parameters (destination, dates, service, promo code)? What's the canonical link to use?
4. أقساطي terms: number of instalments, eligibility, partners, limits.
5. Which offers are active right now? Should we show ended offers at all?
6. Insurance, packages and transport: are they live in the app, and what details can we publish?
7. Departures board data source and permission to use it on the new site.
8. Real customer reviews we may publish (source, consent).
9. The Instagram handle to use: `@rahal.online` or `@rahal.iq`.
10. Visa content: confirm it stays as information only (no visa service).
11. Graphik Arabic font files (and Kurdish glyph coverage).
12. Approval of all `EDU` and `NEW MICROCOPY` strings, and Kurdish/English translations for any new strings.
13. Analytics/pixels currently used on rahal.net that must be kept.

---

## 11. Optional inputs (fill in or leave empty)
```
FIGMA_LINKS:
- (none)
EXTRA_NOTES:
- (none)
```

---

## Appendix A: Live-site facts gathered on 2026-12-04 (verify in Phase 1; the live site is the source of truth)

**Global template:**
- Nav: الرئيسية، من نحن، خدماتنا، مدونة رحّال، دليل السفر، تواصل معنا (`#contact-us`)
- IATA badge "وكيل معتمد من IATA" (`/assets/logos/iata.svg`)
- App block "حمّل رحّال من تطبيق سوبركي" with App Store / Google Play + a QR ("امسح الرمز بكاميرا تلفونك"; "ينفتح التطبيق أو المتجر مباشرة")
- Support block "تعرّف على فريق دعم رحلتك" (عمر / ليلى, status "متصل", WhatsApp `wa.me/9647805022222`). Fix the typo "متطبات" → "متطلبات".
- Newsletter "النشرة الإخبارية"
- Footer tagline "رحّال بوابتك لتجارب سفر استثنائية من العراق الى العالم"
- Contact: Baghdad, +964 780 502 2222, hello@rahal.net
- Socials: facebook.com/rahal.online, instagram.com/rahal.online (home and /ku also link instagram.com/rahal.iq), linkedin.com/company/rahalonline
- "© 2026 رحّال للسياحة والسفر… جزء من منظومة SuperQi."

**Home:**
- H1 "من قلب العراق إلى العالم"; sub "رحلتنا تبدأ بخطوة، تجربة سفر استثنائية مع رحّال"; chips "طيران · فنادق · eSIM"; CTAs "حمل التطبيق", "استكشف الوجهات"
- Live departures (Baghdad International; departures/arrivals tabs)
- App section "رحلتك في جيبك دائما": books in under 2 minutes; secure IQD payment + installments; boarding pass without printing; support in the app / WhatsApp
- Why Rahal: من العراقيين للعراقيين، دعم حقيقي وراك، فريق من الخبراء، أحدث التكنولوجيا
- Top offers cards: flights, hotels, visas (→ re-frame as guide), eSIM
- Stats: 500,000+ hotels, 700+ airlines; countries / cities / destinations counters (values client-rendered: capture them)
- Reviews "آراء مسافرينا" (client-rendered: capture)
- Blog teaser; Instagram; partner CTA "تريد العمل معنا؟ / كن شريكا"; FAQ with categories (client-rendered: capture); support team; newsletter

**About:**
- "نقدّم لكم رحّال", "خدمة السفر الأونلاين داخل Super Qi"
- Story (Iraqi travellers' stories; the name evokes Ibn Battuta / al-Idrisi)
- Vision: affordable, simple travel with local innovation
- Pillars: البساطة (IQD prices, enter details once), أسعار بمتناولك (installments), موثوقية (data protection, secure payments in Super Qi), كلشي بمكان واحد (flights, hotels, eSIM, transport and ticket insurance, health travel insurance, packages)
- 8 numbered values

**Services meta:**
- Flights: from Baghdad, Erbil, Basra, Najaf to 200+ destinations, IQD
- Hotels: worldwide, IQD or international cards
- eSIM: 190+ countries, activates in minutes, no physical SIM
- Services H1: "رحلتك لا تبدأ في المطار. تبدأ حين تقرر أن تذهب."

**eSIM guide** (`/blog/what-is-rahal-esim`):
- Physical SIM stays; eSIM runs alongside
- Reasons: in SuperQi with one tap; IQD pricing; activate on landing; track usage and top up; many plans include calls and texts
- Steps: choose plan → check phone support → scan QR
- 4 FAQs (remove original SIM? no; how to buy? in SuperQi; when to activate? on landing; calls or data only? many include calls/texts)
- Deep link example: `https://link.qi.iq/app/3488020199034012/h5/%2Findex.html%3Futm_source%3Dwebsite_esim_guide_blog_ar`

**Offers** (`/blog/offers`), statuses as of capture:
- AHLAN31 (31,000 IQD off the first international flight/hotel), active
- Ended:
  - Summer installments + Mastercard
  - 40% hotel flash sale (72h)
  - PAYDAY40 (40,000 IQD + free eSIM)
  - World Cup eSIM (USA/Canada/Mexico)
  - Careem door-to-door pickup
  - Free World Cup ticket
  - EID (60,000 IQD)
  - Free eSIM with international booking (1 GB / 3 days, via WhatsApp 5 days before travel)
  - White Friday cashback up to 100,000 IQD (Qi Card Mastercard)
  - 25% cashback (cap 50,000 IQD)
- Re-verify all statuses.

**Installments:** `/blog/installments-with-zero-fees`, "أقساطي" via SuperQi. Read it for the real terms.

**Travel guide** (`/travel-guide`):
- "سافر مثل أهلها"; "من العراق إلى العالم · بعيون أهل المكان"; globe/list toggle; wishlist "قائمة سفري"; newsletter
- UAE staycation deals: "كل خصومات الإقامة في الإمارات في مكان واحد", up to 60%. Six cards with AED prices: Rixos Al Mairid RAK, DoubleTree Marjan, FIVE Palm, FIVE LUXE JBR, JW Marriott Marquis, InterContinental RAK. Each has "احجز في التطبيق". Page: `/uae-staycation-deals`.
- 34 guides: Netherlands, Greece, Canada, USA, Bahrain, India, Lebanon, Sweden, France, Iran, Syria, Thailand, Qatar, Azerbaijan, Türkiye, Jordan, Mexico, Japan, Portugal, Russia, Cape Verde, Indonesia, Italy, Georgia, Saudi Arabia, Egypt, Germany, Spain, UK, Morocco, Argentina, UAE, Malaysia, Maldives
- Guide template (Türkiye example): people; daily cost (Numbeo-sourced); transport; food; local places (European / Asian side); tip box; unwritten rules; where locals live; Spotify playlist; "للمسافر العراقي" (visa summary, flights from BGW/EBL/NJF/BSR/ISU ~2.5–3h, money, free eSIM note, food); frank opinion; FAQ (6); sources; last updated; save / share; "العودة إلى الخريطة"

**Visa guides** (`/visa`, information only): USA, UK, Tunisia, Jordan, Lebanon, UAE, Qatar, Türkiye (VFS), Bali.

**Other pages:**
- `/maktab-rahal`: internship / mentorship, ages 18–25, 3 days office + 2 online, application form with CV upload ≤ 5 MB
- `/careers`
- `/privacy`: sections list; contact hello@rahal.net
- `/app`: "احصل على رحّال داخل تطبيق سوبركي"
- `/ads/*`: three landing pages, client-rendered

**Known inconsistencies to resolve or flag:**
- Two Instagram handles
- Mixed app-link patterns (`/openapp/rahal` vs `link.qi.iq`)
- Support label "24/7" vs not
- Title "وكالة سفر عراقية" vs "تطبيق السفر الأول في العراق" (the second is an unverified superlative: don't repeat it unless the team confirms)
- Turkey guide date mismatch and an empty "قبل ما تسافر إلى تركيا" section
- Typo "متطبات"
- Untranslated Arabic strings on `/ku`

## Appendix B: Reference board (what to take; never copy brand styles that break flat rules)
- **Holafly** "what is eSIM" (team reference): depth and sequencing. Definition → how it works → install tabs (automatic / QR / manual with step screens) → benefits → SIM vs eSIM → iOS / Android compatibility → FAQ → app CTA. Take the **structure and thoroughness**. Rahal's version is flatter, more visual and Iraqi-voiced.
  - https://esim.holafly.com/ar/what-is-esim/
  - https://esim.holafly.com/ar/: plan finder by days, destination tabs, 3-step process, FAQ
- **Airalo**: "how it works" in three steps (location → package → install); device compatibility in three plain conditions; app-first CTA. https://www.airalo.com/ar/how-airalo-works
- **Saily**: device compatibility search with category tabs and inline caveats; "activates on arrival" reassurance; QR app band. https://saily.com/esim-supported-devices/
- **Almosafer** (Arabic travel): service tabs, payment-options block, "why trust us" stats, category FAQ, popular destinations. https://global.almosafer.com/ar
- **Tabby / Klarna**: installments explained visually. Pay-in-4 chips, schedule cards, "how it works" in 3 steps.
  - https://mobbin.com/sites/sections/b6f0369a-157c-454f-90a2-fe2b6aaaf160
  - https://mobbin.com/sites/sections/4b62280e-e5f0-4d73-bda1-015e3389e19d
- **TravelPerk hero**: phone in hand + floating flat UI cards (flight status, budget). Model for the App Preview. https://mobbin.com/sites/sections/248d0038-1aa0-4aae-95fd-5dda4d1182ef
- **Going** (very close palette: deep green + bright green): illustrated "how it works", hands holding objects, warm editorial tone.
  - https://mobbin.com/sites/sections/f82297de-bf7d-499d-87a0-bdd26b2c0425
  - https://mobbin.com/sites/sections/53455b96-db26-4393-adbb-b9ddaab9078b
- **Airtasker**: steps as solid colour blocks containing UI fragments. Fully flat. https://mobbin.com/sites/sections/f826ae26-068d-4c62-a1a2-b7ee79a8ecbf
- **Joby**: route arc over a photo with an app card; a route-arc map section.
  - https://mobbin.com/sites/sections/581ca9d8-4d32-4eef-9588-8522c1be28a3
  - https://mobbin.com/sites/sections/c0ccdeed-d21d-46be-adf1-1a5cf4561265
- **Popcorn**: coverage with flag chips over a dotted map ("190+ دولة"). https://mobbin.com/sites/sections/efced987-27e2-418b-a0f0-3722037cc055
- **Deel / Oyster**: country cards with photos, flags and search (travel guide index).
  - https://mobbin.com/sites/sections/892727f1-ec1e-49f5-a6e5-d07d7a985993
  - https://mobbin.com/sites/sections/61e1d18a-f9d1-4a3c-a700-7a482287e01d
- **Trawelt**: green ticket / postcard shapes, which supports the ticket motif. https://mobbin.com/sites/sections/07e71cd4-4d6a-4ffc-b583-6e9484302cd6
- **eSIM install screens** (mini-screen style for the install guide):
  - Klook: https://mobbin.com/screens/cf6758b1-748a-474b-a201-98d588803262
  - Saily: https://mobbin.com/screens/57068117-0b2a-44ef-955e-ad24eb3ca535
  - Airalo: https://mobbin.com/screens/f530ac4f-1319-4422-b3d3-84d947a239ba
- **eSIM plan lists** (for when real data arrives):
  - Airalo: https://mobbin.com/screens/fb3eb5f0-0d5e-4e21-bf18-5f371fd9c71a
  - N26: https://mobbin.com/screens/dddfec5e-6019-4b76-8cda-19e2651b8188
- **QR + phone app bands**:
  - Fresha: https://mobbin.com/sites/sections/849d8e8b-4a90-4bc7-834f-c73184851292
  - ElevenLabs: https://mobbin.com/sites/sections/0c19121c-1011-49e4-99b7-9569cc45fd0a
- **Category FAQ / help**:
  - Klarna: https://mobbin.com/sites/sections/47cd2bd7-004b-4789-8f21-4269e3dfc29a
  - Zendesk: https://mobbin.com/sites/sections/4d9a2755-0533-403b-997d-41d1770bd0c5

Begin with Phase 0 now.
