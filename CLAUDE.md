# rahal.net — website redesign

You are building the new rahal.net with Mustafa (UI/UX designer at Rahal). The goal is a real UI/UX: interactions, motion and flows, not only static layouts.

## What Rahal is (read first)
- Rahal is an Iraqi travel company. The product is a **mini app inside the SuperQi app**.
- **The website has no booking.** Its job: explain Rahal clearly, build trust, then **hand the visitor off to Rahal in SuperQi**. The handoff is the one core path. Every section supports it, and nothing gets in its way.
- Services: **eSIM must stay** on the site. **No visas** (Rahal doesn't offer them).
- Audience: Iraq, Arabic, **RTL**, mostly phones. Design and test at **390px** first.

## Content rule (strict)
- All copy lives in `src/content/site.ts`. Components never contain text.
- Every string must come from the **live rahal.net** or be approved by the Rahal team. Strings starting with `✎` are placeholders.
- Never invent claims, prices, statistics, testimonials, partner logos or reviews. If something is missing, collect the questions into one batched list for Mustafa instead of filling the gap.
- `site.stats` stays empty until the team confirms real numbers.

## Brand rules (strict)
- Colours: forest `#003E2B`, volt `#00FF99` (flat accent), mint `#E5FFE4`, white. Use the Tailwind tokens (`bg-forest`, `text-volt`, `bg-mint`, `bg-paper`, `text-ink-60`, `border-line`), never raw hex in components.
- **Flat colour only**: no gradients, glow, neon effects, drop shadows, bevels, 3D or sticker-style badges.
- Font: **Graphik Arabic** (licensed; files go in `public/fonts`).

## Always use the `rahal-ui` skill
For any UI, layout, component or animation work, follow `.claude/skills/rahal-ui/SKILL.md` (RTL, mobile, motion system, review checklist). Also use the `frontend-design` plugin skill if it's installed.

## Stack
Vite + React 19 + TypeScript + Tailwind v4.
- **Motion** (`motion/react`): component-level interactions (press, enter/exit, layout, sheets, gestures).
- **GSAP + ScrollTrigger** (`@gsap/react` `useGSAP`): scroll storytelling (scrub, pin, progress).
- **dotLottie** (`src/components/motion/LottieSlot.tsx`): illustrative animations from `/public/lottie`.
- **Lenis**: installed but **off** (`config.smoothScroll`). Turn it on only after testing on real phones and inside the SuperQi webview.

## Commands
- `npm run dev`: dev server on http://localhost:5173
- `npm run typecheck`, `npm run build`
- `npm run shot`: screenshots at 390×844 into `./shots`, plus checks: horizontal overflow, console errors, touch targets under 48px, ✎ placeholders, h1 accessible name, menu and sheets (focus moves in, Tab is trapped, Esc closes, focus returns), sticky CTA visibility. Exits 1 on overflow, console errors or broken dialogs. `REDUCED=1 npm run shot` does the same with reduced motion; `WIDTH=768 HEIGHT=1024 npm run shot` for tablet.

## Structure
```
src/
  content/site.ts          all copy (placeholders marked ✎); sources in docs/CONTENT-SOURCES.md
  lib/motion.ts            motion tokens: durations, easings (+ gsapEase), springs, press, offsets, fwd() for RTL
  lib/config.ts            SuperQi mini-app link + superQiHref(source), smooth-scroll switch, number locale
  lib/useDialog.ts         modal behaviour: focus in, Tab trap, Esc, scroll lock, focus return
  components/ui/           Button (button or link), Sheet, HandoffSheet, StickyCta, Bidi, Icon, Logo
  components/motion/       Reveal, SplitWords, CountUp, LottieSlot
  components/sections/     Header, Hero, Intro, Services, Steps, Why, Stats, Faq, AppHandoff, Footer
docs/                      PROGRESS.md (resume point), DECISIONS.md, QUESTIONS.md (batched for the team), CONTENT-SOURCES.md
```

## How to work
1. **Design source = Figma.** When Mustafa gives a Figma frame link, read it with the Figma MCP (`get_design_context`). Never rebuild from a screenshot when a link is available. Use Mobbin references when he shares them.
2. Work **one section or component at a time**. Show it, get feedback, then move on.
3. After every visual change, **look at it yourself**: open http://localhost:5173 with the Playwright MCP (viewport is 390×844), or run `npm run shot` and read the PNGs. Check the reduced-motion version too.
4. Reuse the tokens in `lib/motion.ts` and `styles/index.css`. Add a new token there rather than a one-off value in a component.
5. Keep the initial JS under **200 KB gzip** (the starter is about 182 KB). Lazy-load anything heavy (Lottie, big sections) with `React.lazy`. Ask before adding a new dependency.

## Definition of done (every change)
- [ ] Looks right at 390px and 768px; no horizontal scroll (`npm run shot` says ✓)
- [ ] RTL correct: logical utilities only, directional icons mirrored, Latin text isolated
- [ ] Every touch target ≥ 48px; the primary CTA is reachable by thumb
- [ ] Motion uses tokens, animates transform/opacity only, and works with reduced motion
- [ ] No text in components; no invented content
- [ ] `npm run typecheck` and `npm run build` pass; no console errors
