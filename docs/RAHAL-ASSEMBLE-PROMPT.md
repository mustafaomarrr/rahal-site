# RAHAL.NET: "ASSEMBLE, DON'T INVENT" (overrides earlier design briefs where they conflict)

## 0. The verdict from Mustafa
He has looked at the 10 Direction A boards. His verdict:
- There's **too much going on** (هوسة). It's confusing for the customer.
- **Many elements still look AI-generated.**

The root cause is that earlier briefs asked for too many "signature features" and invented pieces. Big companies do **fewer things, with proven components, in a consistent system**.

**New rule:** we stop inventing UI. We **assemble** the site from three sources:
1. A mature open-source component system
2. Proven page sections (blocks)
3. Page structures copied from real big-company products on Mobbin

The only originality allowed is Rahal's brand: colours, Graphik Arabic, real photos, real app screens, real copy.

Keep everything in the engine: content import, i18n, data, planner logic, handoff, departures API, SEO, tests. Commit the current state first (`chore: freeze Direction A boards before assemble reset`).

## 1. Pick the component system (evaluate, decide, log)
Evaluate these quickly against our needs (RTL, Astro + React islands, Tailwind v4, accessibility, a "big company" look). Pick ONE and log the choice in `docs/DECISIONS.md`:
- **shadcn/ui**: has official RTL support (see ui.shadcn.com/docs/rtl). Industry standard. Use its CLI, and its MCP server if available.
- **Untitled UI React** (github.com/untitleduico/react): open-source React + Tailwind components with a very polished, enterprise look. Check its RTL behaviour.

Then map our brand tokens onto it: forest, volt (fill only), mint, white, plus neutrals; Graphik Arabic; radius. **Only through tokens/theme. Don't restyle components one by one.** Every UI element on the site must come from this system: buttons, inputs, tabs, select, date picker, dialog/sheet, accordion, cards, badges, navigation menu, toast. **No hand-made components** where the system has one.

## 2. Sections from proven blocks
For marketing sections (hero, feature/service rows, steps, FAQ, CTA band, footer, logo cloud), start from **open-source blocks** that match the chosen system:
- For shadcn: e.g. shadcnblocks (free blocks), Tailark blocks, ui.shadcn.com/blocks.
- For Untitled UI: its marketing sections.

**Do not copy any brand, text or imagery from a block.** Take the layout, then fill it with Rahal content and tokens. Record which block each section came from in `docs/design/SOURCES.md`.

(If Mustafa later buys Tailwind Plus, its marketing templates can replace the free blocks. Don't assume it now.)

## 3. Structures from Mobbin (one reference per page)
Use the Mobbin MCP. For **each page**, choose **ONE** primary reference page from a big company and follow its **structure**: section order, density, how much is on screen, how the main action is placed. Don't copy their visuals or text. Suggested starting points (verify on Mobbin and choose the best match):

| Our page | Reference to follow |
|---|---|
| Home | Booking.com or Airbnb home (mobile web) |
| Flights | Skyscanner or Booking.com flights landing |
| Hotels | Booking.com stays landing |
| eSIM | Airalo or Holafly "what is eSIM" (the team's reference: esim.holafly.com/ar/what-is-esim/) |
| Payments / installments | Klarna "how it works" |
| Offers | Booking.com deals page |
| Help | Airbnb or Klarna help centre |
| App | Revolut or Careem app download page |
| Travel guides | Airbnb / Booking.com destination pages |

Put the Mobbin link and a screenshot of each chosen reference next to the board in `docs/design/SOURCES.md`.

## 4. Simplicity limits (hard rules)
- **Home: max 6 sections.** Hero with search; services (3 cards: flights, hotels, eSIM); how it works (3 steps); offers; trust (IATA, SuperQi, real proof only); app band; then the footer.
- **Other pages: max 7 sections each.**
- **One primary action per screen.** One handoff style.
- **Max 2 card styles on the whole site.** Max 3 text sizes per section.
- **No decorative elements at all.** If a thing doesn't inform or let the user act, delete it. That includes illustrations, drawn UI, route lines, flap animations, animated maps, number counters and badges for the sake of badges.
- Motion: only the system's built-in transitions plus subtle hover/press. No scroll-driven storytelling.
- **Cut list from Direction A:** review every element against the three sources. For any element that doesn't come from (a) the component system, (b) a recorded block, (c) a Mobbin reference structure, or (d) a real Rahal asset, either delete it or replace it with a system component.
  - Write `docs/design/CUT-LIST.md`: element, decision, reason.
  - The departures board, route map and app preview are **cut** unless they map cleanly to a reference and stay simple. If kept, the departures board must be a plain list in the system's table/list style.

## 5. Real assets
- Photos only from `assets/brand/` (Mustafa supplies the ~10 brand/service photos) and the imported Rahal guide/blog images.
- Destinations missing a photo: logged Unsplash images (docs/assets.md).
- Real app screenshots only (`assets/app-screens/`). Otherwise use a plain labelled placeholder.
- Icons: the component system's icon set only (e.g. Lucide for shadcn, Untitled UI icons for Untitled UI).

## 6. Rebuild the boards
1. Rebuild the 10 page boards at 390 and 1440 with the new approach.
2. Use Playwright to screenshot each one **side by side with its Mobbin reference** and save the pairs to `docs/design/compare/`. The structure should clearly match; only the brand differs.
3. Run `npx impeccable detect` and `/impeccable critique` (and the frontend-design skill's guidance), then fix.
4. Run the "busy test". At 390, each first screen has:
   - one headline
   - one supporting line
   - one main action
   - at most one secondary element

## 7. For the team
Make `docs/design/TEAM-REVIEW.pdf`: each page at 390px (Arabic), one page per screen, with a short title and 2–3 lines on what's clearer than the current rahal.net.

**Then STOP for Mustafa's review. No site code until he approves.**
