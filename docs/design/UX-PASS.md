# UX pass on the assembled boards (round 2)

Mustafa's notes (2026-12-06): one result that merges the boards and the V2 site; a senior UX pass on every board; promo banners on home; re-run the checks. This file is the walk-through, page by page, done in a real browser (Playwright MCP) at 390×844 and 1440×900: tapping the pickers, the hand-off, menus and accordions. Each page lists what a customer understands, what is in the wrong place, what is missing, and the fix. The fixes are listed in the "Fixed" column of the summary at the end.

## The flow rule this pass applies
A customer's questions come in a fixed order, and each section should answer the next one:
1. **What is this, and can it do my thing?** (hero)
2. **Let me try.** (the main action)
3. **What happens when I tap?** This is Rahal's real question: the site has no booking, so the tap opens SuperQi. The answer must sit **at the action or right after it**, never at the end. On phones the tap goes straight into SuperQi (one tap), so a customer never sees the hand-off sheet's steps: the page has to say it first.
4. **Why should I trust it?** (IATA, SuperQi, a person to talk to)
5. **Details** (destinations, FAQ)
6. **Last call** (the band)

What the references do with steps: the explain-first pages put "how it works" **straight after the hero**. Examples: Klarna Pay in 4 (hero, then four steps), Holafly (hero, then three steps) and Revolut "get the app" (hero, then steps). The search-first pages (Booking, KAYAK, Expedia) have no steps at all: everyone knows what a search does. Rahal is search-first, but its search hands off to another app, so it needs the short explanation and puts it straight after the search.

Live copy for real steps exists: "خطوات الحجز بكل سهولة" on the live campaign page (`ads/qimastercard-rahal-campaign`) and "أربع خطوات قبل الإقلاع" on the live eSIM page.

---

## Home
**390, first screen:** H1, one line, the three service tabs, the search card (where to, dates, travellers), the button and the price note. It passes the busy test. The headline already says "inside SuperQi".
**Tapped:**
- "لوين" opens a drawer: origin chips (Baghdad selected), search, featured destinations.
- Picking Istanbul fills the field with "إسطنبول IST".
- The button then opens the sheet, with the trip ("ذهاب وعودة · بغداد BGW · إسطنبول IST · مسافر واحد"), "what happens next" and the button.

| What a customer meets | Problem | Fix |
|---|---|---|
| "What happens next" (1 SuperQi opens, 2 you enter Rahal, 3 you finish booking) is the **3rd section, 1,750px down**: two screens below the button it explains | On a phone the button goes straight into SuperQi. The explanation comes after the surprise | Steps move up to straight after the banners. The planner's note under the button says where the tap goes |
| The steps are bare titles. "SuperQi opens" doesn't say what the customer does | Three words each give no new information. At 1440 the section is a wide empty band | Use the live steps with a line each: enter Rahal in SuperQi; choose destination and dates; pay in dinars or installments |
| Services: three stacked 16:9 photo cards, **1,093px at 390**, with photo slots for now | The longest section explains the least. The three services are already the search tabs | On phones the cards become rows (photo beside the text). Desktop keeps three columns |
| The origin is hidden inside the "to" picker. After picking, the field reads only "إسطنبول IST" | A customer from Basra doesn't see that the trip starts in Baghdad | The field shows the origin once a destination is set: "من بغداد BGW" as the field's second line |
| Offers: two code cards (to be replaced by the banner carousel, Mustafa's note 3) | — | Banner carousel directly under the hero |
| Trust, band, footer | Fine. The partner logos load lazily (empty in a full-page capture only) | — |

## Services hub
**390:** breadcrumb, H1, one line; four photo cards stacked (1,294px); "what happens next"; band. 3.9 screens.

| What a customer meets | Problem | Fix |
|---|---|---|
| Four 16:9 photo cards stacked | The page's job is "pick a service". At 390 the fourth service sits three screens down | Phones show rows (photo beside the name). The four services fit on about one screen |
| "What happens next" after the cards, just before the band | It explains a tap the customer hasn't been offered on this page. The hub has no action of its own until the band | The hub keeps no steps: each service page explains its own path, straight after its search. The hub becomes hero → services → band (3 sections) |

## Flights
**390:** H1, one line, the full search (trip type, from, to, dates, travellers), button, note.
- "وجهات مشهورة": eight photo cards, 2 per row, 1,083px.
- "كيف يعمل الحجز": three live steps with a line each, at **1,810px**.
- FAQ, band.

**1440:** the same order. The FAQ opens on "كيف أحجز تذكرة؟", which repeats the steps word for word in another form.

| What a customer meets | Problem | Fix |
|---|---|---|
| The booking steps come after eight destination cards | The answer to "what happens when I tap?" is two screens below the button | Steps go straight under the search (section 2) |
| "شلون تشتغل الأقساط ←" sits between the steps' heading and the steps | The next question ("how do I pay?") is placed before the answer to this one | The link moves under the steps, as their "what next" |
| Tapping a destination card scrolls up and fills "لوين" | The card's chevron promises a new page. The page jumps up and nothing marks what changed | The filled field gets a short highlight after the scroll (motion with a job: orientation). The section gets one line, "اختار وجهة وتنعبى بالبحث." (new wording, Q60) |
| The FAQ opens on "how do I book?" | It duplicates the steps | The FAQ opens closed |

## Hotels
**390:** H1, one line, the search (city, dates, guests), button, note.
- Three facts with **no heading** (a section a screen reader can't name, and a reader can't place).
- "وجهات مشهورة": eight cards. FAQ, band.
- **No steps at all.**

| What a customer meets | Problem | Fix |
|---|---|---|
| Three floating facts under the search | No heading. They answer "why Rahal for hotels?" before the customer asks it | They become the booking steps' heading line. The section is the live "كيف يعمل الحجز" with its live line "بحث، مقارنة، حجز، بدون تعقيد" and three steps from the live paragraph |
| No "what happens when I tap" | Same as flights | Steps straight under the search |

## eSIM
**390:**
- H1 (a question), one line, the button, the app-screen slot.
- "تلفونك يشغّل الشريحتين".
- The phone check at 1,043px, install (iPhone/Android), SIM vs eSIM, FAQ, band.

| What a customer meets | Problem | Fix |
|---|---|---|
| The page explains what eSIM is, the check, install and comparison, but **never how to buy it in Rahal** | The live page's "أربع خطوات قبل الإقلاع" (check the phone → open SuperQi and Rahal eSIM → choose destination and bundle → pay and get the activation details) is missing. That is the path the button starts | The four live steps go straight after the hero |
| The phone check is the 3rd section, after the "buy" button | The live steps put the check first: buy only if the phone supports it | The check follows the steps (step 1 points to it) |
| "Your phone runs both SIMs" is its own section | It is one row of the SIM vs eSIM comparison | Joined with the comparison (keeps the page at 7 sections) |
| Install steps before the comparison | Install happens after buying. The comparison is a reason to buy | Comparison before install |

## Payments
**390:** breadcrumb, H1, one line, button; "طرق الدفع" (two cards); "منو المشمولين وشلون تستفاد؟" (three steps); FAQ; band.

| What a customer meets | Problem | Fix |
|---|---|---|
| Order: ways to pay → who qualifies and how → FAQ | This one is right: overview, then the installment path in steps, as Klarna does (its steps follow straight on) | Keep as it is: the steps come straight after the card that introduces installments, so a link to them would point at the next section |

## Offers
**390:** H1 "العروض", one line, H2 "العروض الفعّالة", two code cards ("انسخ الكود وافتح رحّال"), ended offers folded.

| What a customer meets | Problem | Fix |
|---|---|---|
| H1 and H2 stacked with nothing between | Two titles in a row ("العروض", "العروض الفعّالة") | The H2 stays (it contrasts with "ended"), visually quieter |
| The week's banners appear only on home | A customer who saw a banner last week looks for it on Offers | Question for the team (Q66): show the active banners here too, from the same file |

## Help
**390:** H1 "لديك سؤال؟", one line, search; six topic tiles; FAQ by topic (1,806px); contact; band.

| What a customer meets | Problem | Fix |
|---|---|---|
| Self-service first, people last | Right (Klarna does the same). The "تواصل معنا" tile jumps to contact | Keep |

## App
**390:** H1, one line, button, framed real app screen; "ما عندك SuperQi؟" (store links); "شنو يصير بعدين" (three bare titles); FAQ.

**1440:** the QR beside the headline, the app screen on the other side; the steps are a wide, nearly empty band.

| What a customer meets | Problem | Fix |
|---|---|---|
| The steps come after the "no SuperQi?" fork | The main path (I have SuperQi) is explained after the side path | Steps straight after the hero, then the fork, as Revolut does |
| Bare titles ("SuperQi opens") | Nothing new to read | A line each (Q60 wording) |

## Travel guides
**390:** H1 "سافر مثل أهلها", one line, search; 34 cards, 2 per row; band. Fine: search first, then the grid (KAYAK Explore).

## Guide (Türkiye)
**390:**
- H1, one line, **the button**, photo.
- "قبل ما تسافر إلى تركيا" (flight time, visa…).
- The article (7,717px).
- Neighbours, band.

| What a customer meets | Problem | Fix |
|---|---|---|
| "افتح رحّال بالتطبيق" sits in the hero, before a word of the guide | A reader came to read. The ask comes before the reason | The hero is title, line and photo. The button moves to the end of "قبل ما تسافر": after flight time and visa, where booking is the next step. The sticky bar covers the article |

---

## What changed (built in `design/kit`, checked on the boards)

| Page | Before | After | Sections |
|---|---|---|---|
| Home | search · services · what happens next · offers · trust · band (5,182px at 390) | search · **banners** · **how booking works (three steps with a line each)** · services (rows on phones) · trust · band (4,166px) | 6 |
| Services | hero · four tall cards · steps · band | hero · four services (rows on phones) · band | 3 |
| Flights | search · destinations · steps · FAQ (opens on "how do I book?") · band | search · **steps** (+ "شلون تشتغل الأقساط" under them) · destinations (one line on what a tap does) · FAQ (closed) · band | 5 |
| Hotels | search · three facts with no heading · destinations · FAQ · band | search · **the live "كيف يعمل الحجز"** · destinations · FAQ · band | 5 |
| eSIM | hero · two SIMs · check · install · SIM vs eSIM · FAQ · band | hero · **the four live steps** · check · SIM vs eSIM (two SIMs as its lead) · install · FAQ · band | 7 |
| Payments | unchanged | unchanged | 5 |
| Offers | unchanged | unchanged | 3 |
| Help | unchanged | unchanged | 5 |
| App | hero · no SuperQi? · bare steps · FAQ | hero · **what happens next (lines)** · no SuperQi? · FAQ | 4 |
| Guides | unchanged | unchanged | 3 |
| Guide | hero **with the button** · before you travel · article · neighbours · band | hero (title, line, photo) · before you travel **ending with the button** · article · neighbours · band | 5 |

**Interactions added:**
- **Home search:** the origin line under «لوين»; the service tabs slide.
- **Flights and hotels:** a destination card scrolls to the search and highlights the filled field once.
- **eSIM:** the check's answer rises in.
- **Every page:**
  - press feedback on buttons and cards;
  - the reveal on scroll;
  - the phone header that hides and returns;
  - the menu and hand-off stagger.

See MERGE-PLAN §2.
