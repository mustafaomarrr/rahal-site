# AI tells: what makes the current pages look machine-made

**Scope:** the frozen V2 build (commit `a0cf42a`), four pages: home `/`, `/services/esim`, `/services/flights` and `/services/hotels`, at 390px and 1280px.

**Method:** Impeccable critique, dual assessment.
- **Assessment A (design review)** ran in two isolated sub-agents, one for home and eSIM and one for flights and hotels. Each read the rubric, all 102 section screenshots and the page sources, and walked the core path. Neither saw the detector output.
- **Assessment B (detector)** was `impeccable detect --json` on the four URLs at 390×844 and 1280×800, plus the `src/` tree. B ran in the parent thread. The in-browser overlay was skipped because this session has no browser tab to show you.
- **Questions skipped:** the brief allows only one stop, at the end of section 6.

**Screenshots:** `docs/design/shots/current/<page>-<width>-<nn>.png`, one per section. Regenerate them with `node scripts/section-shots.mjs <path> <width> docs/design/shots/current`.

## Scores (Nielsen heuristics; Persuade surface, so 7 and 10 may be n/a)

| Page | Score | Band | Cognitive load | Design specificity |
|---|---|---|---|---|
| Home | 19/36 (53%) | Acceptable, low end | High: 6 of 8 checks fail; 16 controls in the first viewport | Put together from parts: a 2024 online-travel/fintech kit with Rahal details sprinkled on |
| eSIM | 23/36 (64%) | Acceptable | Moderate: 3 of 8 checks fail | The most authored page (the dual-SIM card, the airport-SIM comparison), inside the same kit |
| Flights | 20/36 (56%) | Acceptable | High: 5 of 8 checks fail; 14 controls in the hero | Half authored: "recolour it blue and it's any airline aggregator" |
| Hotels | 19/36 (53%) | Acceptable | High: 5 of 8 checks fail; 24 city chips | Mostly interchangeable: star cards, chain-logo wall, skeleton demos |

**Verdict.** The team is right. The pages work, but they read as generated for three reasons:
- **One section formula repeated about 40 times:** a numbered pill, a huge H2, a grey intro, then a widget, on a rotating background.
- **Invented visuals where real ones exist:** fake app fragments, an icon illustration in every section, big numbers.
- **Too many ideas per screen:** 11 sections on home and 16 screens at 390px.

The redesign keeps the engine (content, data, i18n, planner logic, hand-off, departures API, SEO, tests) and replaces this visual layer.

## The tells, ranked

### 1. Numbered chapter pills with a dotted line, on every section
![](shots/current/home-390-03.png)

**Where:** «01 رحّال بثواني», «04 eSIM» and so on. That's 19 sections on home and eSIM and 17 on flights and hotels. Four of them repeat the H2 word for word, for example «05 المغادرون الآن» above «المغادرون الآن».

**Why it reads machine-made:**
- It's the most common generated-landing-page scaffold.
- It implies a sequence the content doesn't have.
- Impeccable bans both eyebrow labels and section numbers.

**Replace with:** nothing. The heading carries its own weight. [PRINCIPLES 9]

### 2. The same section shape about 40 times
**Where:** every page at both widths. Each section is a pill, then a 40–60px H2 the same size as the H1, then a grey lead, then a grid of rounded cards. The background changes 12 times on home and 10 times on eSIM.

**Why:** there is no change of scale and no quiet passage, so the page reads like a slide deck.

**Replace with:**
- One display size for the H1 only.
- One section grammar.
- At most 3 type sizes per screen.
- Rhythm made from density, not from background colour. [PRINCIPLES 7]

### 3. Fake app UI built in code, and invented illustrations
![](shots/current/home-390-03.png)

**Where:**
- The home bento: empty forest tiles with one volt logo tile.
- An invented support chat: «تغيّرت رحلتي…» / «أكيد! غيّرنالك التذكرة ✓» (not from the live site).
- Mini screens captioned «واجهة توضيحية» on flights (`-04`, `-08`, `-10`) and hotels (`-03`, `-04`).
- Skeleton bars and dashed-circle diagrams on hotels.
- SIM→QR icon pairs on home (`-06`) and eSIM (`-02`).

**Why:** the real Rahal app screens exist (`src/assets/live/app/`), so drawn imitations read as wireframes.

**Replace with:** real app screenshots, or a labelled grey placeholder. [PRINCIPLES 10]

### 4. Big-number blocks ("hero metric")
![](shots/current/home-390-11.png)

**Where:** «190+» appears 5 times (home `-06`, `-11`; eSIM `-02`, `-08` twice) and «200+» once. They are scope figures dressed up as trust figures.

**Why:** big number, small label, accent colour is the template look.

**Replace with:**
- Verifiable facts: the IATA accreditation, «جزء من منظومة SuperQi», named support channels.
- Numbers only when confirmed and dated (Q9). [PRINCIPLES 20]

### 5. Split hero with a booking widget and a badge row
![](shots/current/home-390-02.png)

**Where:**
- Home `1280-02`, eSIM `1280-02` and flights `-02`.
- A volt highlight box behind «إلى العالم».
- Service chips above the H1, repeating the planner tabs right below them.
- Eyebrow chips above the H1 on eSIM, flights and hotels (the detector's `hero-eyebrow-chip`, 3 hits).

**Why:**
- It's the template composition, made worse because the widget looks like a booking engine that can't book.
- The H1 «من قلب العراق إلى العالم» is a slogan; nothing in the first 844px says SuperQi, dinars or installments.

**Replace with:**
- An H1 that states the offer (the brief §1 sentence).
- One hand-off.
- Services shown once. [PRINCIPLES 1–3]

### 6. Interactive widgets that answer nothing
**Where:**
- **Planner:** 6 inputs end in a "printed" boarding pass with a barcode, but no field reaches the app.
- **eSIM coverage search:** says "check in the app".
- **Installments widget:** bars with no amounts.
- **eSIM checker:** returns «?» for its own example (iPhone 15).
- **Departures board:** says «مباشر» while 5 of 8 rows say «بانتظار التحديث».

**Why:** these are demo props, not tools. The boarding pass even suggests a booking happened.

**Replace with:** fewer widgets, each one answering a question. Planner data reaches the app only once SuperQi confirms deep-link parameters (Q3).

### 7. Scraped photos with a baked-in fade and watermark
**Where:**
- Guide photos on home (`-02` strip, `-08`) and flights (`1280-05`) are 600px crops of designed covers. They carry a dark gradient band (a brand break), a cropped «rahal.net» watermark and stray Arabic letters.
- Turkey appears 3 times and the UAE 3 times.
- No Iraqi people appear anywhere.

**Replace with:** Rahal's own campaign photography, of which there is plenty, including real Iraqi families (see `src/assets/live/posts/*-photo.webp`). Use one decisive photo per idea, and ask the team for high-resolution originals.

### 8. Pills and chips everywhere
**Where:**
- 87 pill-shaped elements on flights and 72 on hotels.
- Static pills (payment terms, «?» tags, step pills) look exactly like tappable chips.
- 24 city chips on hotels; their fill colour exposes an internal "has a place id" flag.

**Replace with:**
- Pills only for real controls (the segmented service switch, buttons).
- Static facts as plain text.

### 9. Volt as background stripes
**Where:** full-bleed volt bands: home `-06`, flights `-08` and `-12`, hotels `-07` and `-11`. Volt also marks selection, status, decoration and two different button styles.

**Why:** it dilutes volt as the action colour, and leaves 7 labels in 3 styles for one hand-off action.

**Replace with:** volt only for the hand-off action (and, in direction B, the service words that are themselves links).

### 10. Trope widgets
**Where:**
- The split-flap departures board (home `-07`, flights `-07`).
- A dotted world map with arcs (home `-08`, eSIM `-02` and `-08`).
- Five decorative stars as a hotels hero (`1280-02`).
- Fade-up reveals on every card.

**Why:** each is a gimmick from a different template, a different trick per section.

### 11. A trust block of logo walls and an Instagram grid
![](shots/current/home-390-11.png)

**Where:**
- 24 partner logos.
- Old «سحبة نوفمبر» and Green Friday posts with 3D effects and glow.
- IATA, the one real proof, is the weakest card.

**Replace with:** IATA first, the SuperQi ecosystem, named support, and 8 logos at most.

### 12. Cartoon support agents with a permanent "online" dot
**Where:** home `-12`. «متصل» is always on, and the formal bios read like a bot («أقوم بتحليل آلاف المسارات»), which contradicts eSIM's «مو روبوت».

**Replace with:** real photos or initials, real hours, and wording the team approves.

### 13. Machine Arabic
**Where:**
- **Wrong plurals:** «1 مسافر», «2 نزيل · 1 غرفة».
- **Mirrored time:** «م 3:02».
- **Dialect and formal Arabic alternating** in one section: «شلون / نعبّيلك» next to «ما الذي يعنيه».
- **Three spellings of the host app:** «Super Qi», «SuperQi» and «سوبركي».

**Why:** an Iraqi reader spots this instantly.

**Replace with:**
- `Intl.PluralRules('ar')`.
- One voice per layer.
- One spelling per language.

### 14. Slogan and "X, not Y" copy
**Where:** «رحلتنا خطوة. خذها.», «ليس روبوتًا. إنسان.», «لا على صورة جميلة», «لا لغز في المنتصف». About 10 headlines are questions, and «…يبدأ بخطوة» appears twice.

**Replace with:** headlines that state a fact, starting with the informative words. [PRINCIPLES 2, 15]

### 15. Emphasis by position in a list
**Where:** 5 places (flights `-03`, `-06`, `-08`; hotels `-05`, `-09`). The code literally uses `i === 1`.

**Replace with:** emphasis by meaning, or none.

### 16. System-level details nobody designed
**Where:**
- The brand font isn't served to visitors yet: `public/fonts` is empty, so phones without Graphik Arabic fall back to a system face (Q11). The screenshots here render in Graphik only because it's installed on this machine.
- Field labels are 12px in the soft colour.
- The error border is about 2.3:1.
- Inactive eSIM scroll beats sit at 0.38 opacity, about 2:1 contrast.

## Detector results (Assessment B)

**URL scans** (4 pages × 2 viewports): 41 findings in five categories.

| Rule | Count | Verdict |
|---|---|---|
| `hero-eyebrow-chip` (slop) | 3 | Confirmed (tell 5) |
| `oversized-h1` (slop) | 1 | Confirmed: home 1280, 92px. The detector read the H1 text twice, because the visible split words and a second copy are both in the DOM. Check the accessible name in the rebuild. |
| `low-contrast` (quality) | 14 | Confirmed: placeholders 2.9:1, faded beats 1.7–2.2:1, mint-on-mint 1.0:1 |
| `straggler` (advisory) | 28 | Polish. Use `text-wrap: pretty` and rewrite last lines. |
| `unbalanced-heading` (advisory) | 4 | Polish. `text-wrap: balance` is set but loses to explicit widths. |

**Source scan** (`src/`):
- `bounce-easing` in `HandoffSheet.astro:87` (an overshooting cubic-bezier, 1.12).
- `side-tab` border in `styles/index.css:129` (the 4px dotted route-line).

Both are confirmed.

**Caught by both assessments:** the eyebrow chips, the oversized H1, the contrast failures.

**Caught only by the reviewers:** everything structural (tells 1–15). The detector doesn't judge layout or content. The raw JSON is in `docs/design/detect/`.

## Not looks, but they break the core path (found by the same review)

1. **P0, eSIM coverage search:** «إسرائيل / Israel» returned a positive «رحّال eSIM تشتغل هنا». That is a legal and reputational risk under Iraq's 2022 law. **Fixed now:** IL is removed from `src/data/countries.ts`. The list is still a generic ISO list, not Rahal's real coverage, and Iran (a major destination) is missing (Q33).
2. **P1, hand-off out of reach on phones:** the header button is hidden below 640px and there is no sticky bar. The first plain hand-off link is at y≈4,500 (home) and ≈8,900 (flights).
3. **P1, planner throws its data away:** none of the inputs reaches the app, so visitors type everything again (Q3).
4. **P1, two prices for one code:** AHLAN31 is "25%" in the app screenshot and "31K IQD" in the offer (Q34).
5. **P1, installments eligibility unclear:** the Rafidain condition is buried, although installments are pitched 5 times (Q31, Q38).
6. **P1, hotels page has no policy information:** nothing on cancellation, check-in or what's included.
7. **P2, wrong-looking app spelling:** «حمّل التطبيق» suggests a separate Rahal app in the stores. The action is «افتح رحّال في سوبركي».

## All findings
85 findings across the four pages (home F1–F27, eSIM F28–F46, flights F1–F38, hotels F39–F52), with P0–P3, heuristic, location and fix. They are kept in [CRITIQUE-CURRENT.md](CRITIQUE-CURRENT.md) for the rebuild in section 7.
