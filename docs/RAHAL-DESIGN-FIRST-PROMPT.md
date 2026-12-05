# RAHAL.NET: DESIGN-FIRST RESET (read fully before acting)

## 0. Stop and change how we work
The pages built so far work, but **the design still looks AI-made**. The Rahal team will reject it again. The problem isn't missing features. It's **taste, restraint and process**: we designed by inventing things directly in code.

From now on:
1. **No more page building in code** until a design is approved in Figma.
2. Keep everything valuable you already built:
   - Content import, data, i18n, planner logic, handoff, departures API, SEO, redirects, tests
   - The Motion/GSAP libraries (keep them; do NOT remove `motion`)
   That code becomes the engine. The visual layer will be redone from the approved Figma design.
3. Commit the current state as is (`chore: freeze V2 code before design-first reset`).

## 1. Who we are designing for: a BIG company
Rahal is not a startup landing page:
- It's an **IATA-accredited** Iraqi travel company.
- It's **part of the SuperQi / Qi Card ecosystem**.
- It sells flights, hotels and eSIM to the whole Iraqi market.

Design at the level of **Booking.com, Airbnb, Skyscanner, Careem, Revolut, Almosafer**: confident, calm, systematic, photography-led, product-led. Big companies look big because of **restraint and consistency**, not because of more widgets.

**The real problem we're solving:** today, a customer landing on rahal.net is **confused**. They can't tell in 3 seconds what Rahal is and what they can do. The new site must answer instantly:

> **"رحّال: احجز طيران، فنادق و eSIM داخل تطبيق SuperQi، وادفع بالدينار أو بالأقساط."**

Then show each service clearly with its details, then hand the customer to the app. Clarity first; delight second.

## 2. Install design skills (project scope)
Install these and read their instructions fully before designing:
```
/plugin marketplace add pbakaus/impeccable
npx impeccable skills install
npx skills add emilkowalski/skills --skill emil-design-eng
```
- **Impeccable**: design process (shape, critique, audit, polish, distill, typeset, layout) plus a deterministic anti-pattern detector (`npx impeccable detect`). This is our main design discipline.
- **Emil Kowalski's emil-design-eng**: motion and interaction craft (when to animate, easing, springs, gestures).
- Keep the already-installed **frontend-design** and our **rahal-ui** skill. Where they conflict:
  1. rahal-ui brand rules win (flat colour, palette, Graphik Arabic, RTL).
  2. Impeccable's critique rules win over "be bold" instincts.

Run `npx impeccable detect` and `/impeccable critique` on the current home, eSIM, flights and hotels pages. Write `docs/design/AI-TELLS.md`: every "AI-looking" pattern found, with screenshots. Examples to look for:
- Pills and chips everywhere
- Too many small invented illustrations
- Coded fake UI fragments
- Every section a different gimmick
- Numbered route-line badges
- Uniform rounded cards
- Too many ideas per screen
- Generic icon rows
- Over-explaining

## 3. Study before designing (write it down)
Study, then write `docs/design/PRINCIPLES.md`: max 2 pages, concrete rules, each with its source.
- Impeccable's reference files (typography, color, spatial, motion, interaction, responsive, UX writing).
- **Laws of UX** (lawsofux.com): Hick, Jakob, Fitts, proximity, aesthetic-usability, cognitive load.
- **Nielsen Norman Group** articles on homepage design, information scent, mobile navigation, visual hierarchy and microcopy.
- **Apple Human Interface Guidelines**: layout, typography, right-to-left.
- **Material Design 3**: layout grids and window size classes, and bidirectionality (RTL).
- **Baymard Institute** public articles on homepage, navigation and mobile e-commerce UX.

## 4. Reference research on Mobbin (big companies only)
Use the Mobbin MCP thoroughly. Save the picks into a Mobbin collection named **"Rahal.net references"**.

- **Apps and sites to mine:** Booking.com, Airbnb, Skyscanner, Expedia, Hopper, Kayak, Almosafer, Wego, Careem, Talabat, Revolut, Wise, Airalo, Holafly, Saily, Klook, Trip.com.
- **For each part of the site**, find 6–10 real screens or sections:
  - Hero and what-is-it
  - Service overview
  - Single-service page
  - eSIM explainer
  - Search entry
  - Destination browsing
  - Offers and promo codes
  - Trust and accreditation
  - Payments and installments
  - Help and FAQ
  - App download / handoff
  - Header, navigation and footer
- Also study the team's reference in depth: **https://esim.holafly.com/ar/what-is-esim/**. Note its structure, how it explains one product end to end, and its section rhythm.
- Write `docs/design/REFERENCES.md`. For each section:
  - The 2–3 best references (Mobbin links)
  - **The pattern they share** (big companies converge: learn the convention)
  - How Rahal adapts it in flat brand colours and RTL
- **Rule:** use the proven convention for structure. Spend originality only on brand expression (type, colour blocking, photography, the ticket motif), not on inventing new UI patterns.

## 5. Real assets only (the #1 cure for the "AI look")
- Use only real Rahal assets:
  - The logo
  - Photos imported from rahal.net and its blog/guides
  - Rahal's social media visuals (Mustafa will add files to `assets/brand/`)
  - **Real screenshots of the Rahal mini-app** (Mustafa will add them to `assets/app-screens/`)
- **Do not invent illustrations, fake app UI, or decorative SVG gimmicks.**
  - Where a real app screen is needed and missing, use a clearly labelled grey placeholder frame «سكرين شوت حقيقي من التطبيق».
  - Where a photo is needed and missing, use a labelled photo placeholder or a logged Unsplash image.
- Icons: one consistent set only (e.g. Lucide or Phosphor at one stroke weight). Use icons only where they help scanning.

## 6. Design in Figma (not in code)
Use the Figma MCP to create a new Figma file: **"Rahal.net Redesign: Design Directions"**.

- **Page "01 Moodboard":** the chosen Mobbin references grouped by section, with one-line notes.
- **Page "02 Foundations":**
  - Colour tokens (forest, volt, mint, white plus neutrals)
  - Type scale in Graphik Arabic (mobile and desktop)
  - Grid: 4 columns at 390 with 20px margins; 12 columns at 1440
  - Spacing scale, radius, icon set
  - Core components: button, input, search field, tabs, card, list row, FAQ item, header, footer, app band
- **Page "03 Directions":** **three clearly different design directions** for the home page, each at **390px and 1440px**. Show only the hero plus the first three sections. For each direction:
  - A name
  - A 3-line rationale
  - Which references it builds on
  - How it answers "what is Rahal?" in 3 seconds

  Suggested spread:
  - **A:** photography-led and calm (Airbnb/Booking feel)
  - **B:** bold colour-blocked typography (forest/volt bands, editorial Arabic type)
  - **C:** product-led, with real app screens front and centre (Revolut/Careem feel)
- Run `/impeccable critique` on each direction (via screenshots) and fix the weak points before presenting.
- Every frame must be RTL, use real Arabic text from our content files, and respect the brand (flat, no gradients, glow or shadows).

**Then STOP.** This is the one point where you wait for Mustafa. Write `docs/design/REVIEW.md` with:
- Links to the Figma pages
- The three directions side by side
- Your recommendation and why

Mustafa will review, edit in Figma himself, and choose.

## 7. After Mustafa approves a direction (next run, not now)
1. Design all key pages in Figma in the chosen direction, at 390 and 1440:
   - Home, Services hub, eSIM, Flights, Hotels, Payments, Offers, Help, App, Travel guide index, guide template
   Get approval again.
2. Only then rebuild the visual layer in code from the approved frames with `get_design_context` (follow the figma-design-to-code skill). Reuse all existing logic, data and i18n.
3. Motion: apply Emil's principles. Fewer, better animations: purposeful, fast, consistent.

## 8. Quality bar (Rahal team's test)
- A customer understands what Rahal is and what they can do **within 3 seconds** at 390px.
- Each service is explained clearly enough that the customer knows everything before opening the app.
- It looks like a **big, trusted company**, not a template, and not "AI".
- `npx impeccable detect` reports no anti-patterns; `/impeccable audit` passes.

Begin with section 0 now.
