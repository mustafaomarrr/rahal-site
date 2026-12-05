# Rahal.net design principles

The rules every design and build decision is checked against. Each rule cites its source; the key is at the end. Where sources disagree, the stricter rule wins. Where a rule conflicts with the brand (flat colour, palette, Graphik Arabic, RTL), the brand wins.

## 1. Clarity first: the 3-second test

1. **The first viewport at 390px says what Rahal is and what you can do.** One headline that names the services and SuperQi, the three services visible, and one action. Tested at 390px. [NN1, NN2, NN3, BR, IM1]
2. **Headlines state a fact, not a mood.** Cover the logo: if the line could belong to any travel brand («من قلب العراق إلى العالم»), it can't be the H1. Informative words come first. [NN2, NN9]
3. **One primary action, «افتح رحّال بالتطبيق».** It sits above the fold, appears again at the end of the page, and is the only element in its style. [NN4, LX7, BY2, LX9]
4. **Buttons start with a verb, run 2–4 words and say where they go.** Never a bare «ابدأ» or «اعرف أكثر». A link label names its destination («تفاصيل رحّال eSIM»). [NN6, NN7, NN8]
5. **Say what happens before the tap.** Under the action: «راح نفتحلك رحّال، كمّل من هناك». No pop-up, overlay or install banner pushes the app; the hand-off lives in the page. [NN10, NN11, BY4]

## 2. Restraint: how big companies look big

6. **Structure follows convention.** Header, hero with services, one section per service, payments, trust, app band, footer: the order Booking, Expedia and Klarna converge on. Originality goes only into type, colour blocking, photography and the ticket motif. [LX2, BR]
7. **At most 3 type sizes and 2 large elements per screen**, 2 primary and 2 secondary colours. Run the squint test before sign-off. [NN5]
8. **One card style per page**, and cards only where the content is a unit (a service, a destination, an offer). No nested cards, and no grids of icon + title + text cards as the page's structure. [IM2, IM3]
9. **Banned:**
   - eyebrow labels above headings
   - section numbers («01 / 02»)
   - pills and chips as decoration
   - side-stripe borders
   - the big-number "hero metric" block
   - gradient text, glass, glow, shadows
   - bounce or elastic easing
   - auto-rotating carousels

   [IM2, BR, BY3]
10. **Every visual is real:**
    - photos from rahal.net and Rahal's campaigns
    - real Rahal app screenshots
    - real logos (IATA, airlines, hotel groups)

    Anything missing becomes a labelled grey placeholder («سكرين شوت حقيقي من التطبيق»). No invented illustrations and no fake UI built in code. [BR, NN1]
11. **Motion explains or confirms; it never decorates.**
    - At most one authored moment per page.
    - Press feedback takes 100–160 ms and state changes 150–300 ms, with a strong ease-out. Exits are faster than entrances.
    - Never animate the logo or headline.
    - Reduced motion keeps fades and state changes and drops movement.

    [EM, IM4, NN12, AP3]

## 3. Arabic and right-to-left

12. **The start side is the right.**
    - Reading begins at the top right, and the logo sits there.
    - "Forward" points left.
    - Mirror back/next arrows, chevrons, progress bars, steps and timelines.
    - Never mirror logos, photos, checkmarks, the search magnifier, clocks or media controls.

    [AP1, M3a, M2a]
13. **Isolate every Latin run** (SuperQi, eSIM, BGW, offer codes, +964 numbers, URLs) and never reverse digits. One numeral system per locale: Western digits, as on the live site. [AP1, M2a]
14. **Arabic needs air.**
    - Body line height is 1.7–1.8 and headings about 1.3.
    - No letter-spacing on Arabic, and no Light or Thin weights for text.
    - Next to all-caps Latin, set the Arabic about 2pt larger.

    [AP2, AP1, IM5]
15. **Body text is 16px or larger, at 40–75 characters a line.** Paragraphs stay at 3 lines or fewer on phones and hold one idea each. Bold the key phrase, and write for a mirrored-F, heading-by-heading scan. [IM5, M3b, NN9, NN13]

## 4. Mobile-first and thumb-first

16. **Grids:**
    - 390px: 4 columns, 20px margins, 16px gutters.
    - 768px: 8 columns, 24px margins.
    - 1440px: 12 columns, 1200px content, 24px gutters.

    The 20px phone margin is our choice; M3's default is 16. [M3b, M2b]
17. **Touch targets are at least 48×48px and at least 8px apart.** The primary button is 56px tall and kept off the screen edge. A sticky button gets clear space around it. [M3c, NN14, BY1, BY2]
18. **Navigation:**
    - Desktop shows 5–6 visible links.
    - Phones get a labelled «القائمة» button that doesn't look like the logo.
    - The current section is always highlighted.

    [NN15, NN16, BY5]
19. **Phone forms use full-width rows**, with a small label above the value. Each row opens a sheet that ends in one confirm button, and fields come in the fixed order where → when → who. [MB-search]

## 5. Trust and truth

20. **Trust comes from verifiable facts, not adjectives:**
    - the IATA accreditation badge
    - «جزء من منظومة SuperQi»
    - named support channels with their hours
    - real partner logos

    Numbers appear only when the team confirms them, and are dated. [MB-trust, NN11, BR]
21. **Contrast:**
    - Body text at least 4.5:1, large text at least 3:1.
    - Volt is never text on white.
    - Secondary text is 72% forest, never grey on colour.

    [WCAG, BR, IM2]
22. **Offers lead with the value**, then the condition, the code with «انسخ الكود», and an explicit end date. Expired offers stay visible, quiet, with their end date. [MB-offers]

## Sources

- **BR:**
  - `docs/RAHAL-DESIGN-FIRST-PROMPT.md` and `CLAUDE.md` (brand and content rules)
  - `PRODUCT.md`
- **IM1:** Impeccable `reference/mode-persuade.md`
- **IM2:** Impeccable `reference/craft-floor.md`
- **IM3:** Impeccable `reference/distill.md`
- **IM4:** Impeccable `reference/animate.md`
- **IM5:** Impeccable `reference/typeset.md` (all in `.claude/skills/impeccable/`)
- **EM:** Emil Kowalski, `.claude/skills/emil-design-eng/SKILL.md`
- **Laws of UX** (lawsofux.com):
  - LX2 [Jakob's Law](https://lawsofux.com/jakobs-law/)
  - LX7 [Serial position](https://lawsofux.com/serial-position-effect/)
  - LX9 [Von Restorff](https://lawsofux.com/von-restorff-effect/)
  - also [Hick](https://lawsofux.com/hicks-law/), [Fitts](https://lawsofux.com/fittss-law/), [Proximity](https://lawsofux.com/law-of-proximity/), [Cognitive load](https://lawsofux.com/cognitive-load/), [Aesthetic-usability](https://lawsofux.com/aesthetic-usability-effect/)
- **NN/g** (nngroup.com/articles/…):
  - NN1 [top-ten-guidelines-for-homepage-usability](https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/)
  - NN2 [tagline-blues-whats-the-site-about](https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/)
  - NN3 [how-long-do-users-stay-on-web-pages](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
  - NN4 [scrolling-and-attention](https://www.nngroup.com/articles/scrolling-and-attention/)
  - NN5 [visual-hierarchy-ux-definition](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
  - NN6 [ui-copy](https://www.nngroup.com/articles/ui-copy/)
  - NN7 [get-started](https://www.nngroup.com/articles/get-started/)
  - NN8 [learn-more-links](https://www.nngroup.com/articles/learn-more-links/)
  - NN9 [f-shaped-pattern-reading-web-content](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
  - NN10 [popups](https://www.nngroup.com/articles/popups/)
  - NN11 [trustworthy-design](https://www.nngroup.com/articles/trustworthy-design/)
  - NN12 [113-design-guidelines-homepage-usability](https://www.nngroup.com/articles/113-design-guidelines-homepage-usability/)
  - NN13 [how-users-read-on-the-web](https://www.nngroup.com/articles/how-users-read-on-the-web/)
  - NN14 [touch-target-size](https://www.nngroup.com/articles/touch-target-size/)
  - NN15 [hamburger-menus](https://www.nngroup.com/articles/hamburger-menus/)
  - NN16 [find-navigation-mobile-even-hamburger](https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/)
- **Baymard:**
  - BY1 [website-usability](https://baymard.com/blog/website-usability)
  - BY2 [button-design](https://baymard.com/blog/button-design)
  - BY3 [homepage-carousel](https://baymard.com/blog/homepage-carousel)
  - BY4 [deemphasize-install-app-ads](https://baymard.com/blog/deemphasize-install-app-ads)
  - BY5 [mobile-ux-ecommerce](https://baymard.com/research-articles/mobile-ux-ecommerce)
- **Apple HIG:**
  - AP1 [right-to-left](https://developer.apple.com/design/human-interface-guidelines/right-to-left)
  - AP2 [typography](https://developer.apple.com/design/human-interface-guidelines/typography)
  - AP3 [accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Material:**
  - M3a [bidirectionality-rtl](https://m3.material.io/foundations/layout/bidirectionality-rtl)
  - M3b [breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview)
  - M3c [structure](https://m3.material.io/foundations/designing/structure)
  - M2a [bidirectionality](https://m2.material.io/design/usability/bidirectionality.html)
  - M2b [responsive grid](https://m2.material.io/design/layout/responsive-layout-grid.html)
- **MB-\*:** Mobbin patterns recorded in [REFERENCES.md](REFERENCES.md).
- **WCAG:** WCAG 2.2 AA.
