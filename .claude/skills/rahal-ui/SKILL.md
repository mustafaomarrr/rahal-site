---
name: rahal-ui
description: Rahal website (rahal.net) UI/UX rules: flat brand tokens, Arabic RTL, mobile-first 390px, the motion system (Motion + GSAP + Lottie) and a review checklist. Use for any layout, component, interaction or animation work on the Rahal site.
---

# Rahal UI/UX

The site's job is to explain Rahal, earn trust, and **hand visitors off to Rahal inside the SuperQi app**. Design every screen around that one path. Motion and interaction exist to make that path clear and pleasant, not to decorate it.

## 1. Brand (non-negotiable)
| Token | Hex | Use |
|---|---|---|
| `forest` | #003E2B | text on light, dark sections, primary outlines |
| `volt` | #00FF99 | flat accent fills: primary buttons, active states, small highlights |
| `mint` | #E5FFE4 | soft surfaces, cards, hero background |
| `paper` | #FFFFFF | page background |
| `ink-60` | forest at 72% (name kept; 60% failed AA contrast) | secondary text |
| `line` | forest at 14% | borders, dividers, inactive indicators |

- **Flat only.** No gradients, glows, neon pulses, drop shadows, bevels, glassmorphism, 3D or sticker badges. Show depth with colour blocks and spacing, not shadows.
- Volt is never text on white (contrast). Use volt as a fill, with forest text on top.
- Radius: cards `rounded-card` (20px), buttons and pills `rounded-pill`.
- Font: Graphik Arabic. Weights 400, 500, 700 only.

## 2. Arabic and RTL
- `<html dir="rtl" lang="ar">` is already set. Use **logical utilities only**: `ms-/me-`, `ps-/pe-`, `start-/end-`, `border-s/e`, `rounded-s/e`, `text-start/end`. Never `ml-/mr-/pl-/pr-/left-/right-/text-left/text-right`.
- **Mirror directional icons** (arrows, chevrons, back, progress) with `rtl:-scale-x-100`. Do NOT mirror logos, checkmarks, play, clocks, phone or brand marks.
- Latin runs inside Arabic (eSIM, BGW, URLs, codes, phone numbers) go in `<bdi>` or `.ltr` so they don't scramble the line. For strings from `site.ts`, render them through `<Bidi text={…} />`, which does this automatically and keeps sentence punctuation in the Arabic flow.
- **Never split Arabic into letters** for animation (letters are joined). Split by words only (`SplitWords`).
- No `letter-spacing` and no italics on Arabic text.
- Body ≥ 16px with line-height ≥ 1.6; headings line-height 1.25–1.4. Arabic needs more vertical room than Latin.
- Numbers come from `config.numberLocale` through `Intl.NumberFormat`. Use `tabular-nums` for anything that counts.
- Horizontal "forward" is right → left. In motion use `fwd(px)` from `lib/motion.ts` (negative x in RTL). The next card in a carousel sits to the **left**.
- In RTL, `scrollLeft` is negative in Chromium. Track carousel position with IntersectionObserver, not scrollLeft math.

## 3. Mobile-first (390px)
- Side gutters `px-5` (20px). Max content width `max-w-screen-sm`.
- Touch targets ≥ 48×48px (`min-h-12`, `size-12`).
- The primary CTA goes in the thumb zone: full-width buttons in the lower half of the screen, and on long pages a sticky bottom CTA is allowed.
- Respect safe areas: `pb-[max(1.5rem,env(safe-area-inset-bottom))]` on bottom-fixed UI.
- No hover-only interactions. Everything must work by tap. Hover is a bonus on desktop.
- Inputs need font-size ≥ 16px (stops iOS zoom), a visible label, and an Arabic error message next to the field.
- Use swipeable rows (scroll-snap) instead of stacking many cards. Always show a peek of the next card and a position indicator.

## 4. Motion system
Tokens live in `src/lib/motion.ts`. Never hard-code durations or easings.

| Token | Value | For |
|---|---|---|
| `duration.instant` | 0.12s | press feedback, toggles |
| `duration.fast` | 0.2s | hovers, small state changes |
| `duration.base` | 0.32s | most enters and exits |
| `duration.slow` | 0.5s | section reveals, sheets |
| `duration.story` | 0.8s | scroll-story beats (UI maximum) |
| `ease.out` | (0.22, 1, 0.36, 1) | things arriving |
| `ease.inOut` | (0.65, 0, 0.35, 1) | things moving between places |
| `spring.press` | stiff | buttons, cards on tap |
| `spring.sheet` | damped | sheets, drawers, drag release |
| `offset` | 8 / 16 / 28px | reveal distances: motion should whisper |
| `stagger` | 0.04 / 0.07 / 0.12s | sibling delays |
| `gsapEase` | `power4.out` / `power2.inOut` | the same two curves for GSAP (no plugin) |
| `press` | 0.96 / 0.98 / 0.92 | tap scale for buttons / cards / icon buttons |
| `exit(d)` | 70% of `d` | exit duration |
| `parallax.max`, `dismiss` | 60px; 100px or 500px/s | parallax cap; sheet drag-to-close |

**Which tool:**
- **Motion**: anything a user does or a component state change: tap, open and close, tabs (`layoutId`), drag, sheets, enter and exit (`AnimatePresence`), in-view reveals.
- **GSAP + ScrollTrigger**: anything driven by scroll position: progress lines, scrubbed timelines, pinned storytelling. Always inside `useGSAP` with a `scope`, and always set up with `gsap.matchMedia()` so reduced motion gets a static final state.
- **Lottie**: illustration that can't be built with CSS or SVG (an airplane path, eSIM activation, a success tick). Flat brand colours only, ≤ 150 KB, lazy-loaded.

**Rules:**
1. Every animation has a job: **feedback** (I tapped it), **orientation** (where did this come from), **continuity** (same thing, new state) or **story** (one beat per section). If it has no job, delete it.
2. Animate `transform` and `opacity` only (`clip-path` is OK for reveals). Never animate width, height, top or left on large elements.
3. Exits are faster than entries (~70% of the duration). Enter with `ease.out`.
4. **One hero moment per screen.** Everything else is quiet.
5. Nothing loops forever except loading indicators. No autoplay carousels. No attention-seeking pulses.
6. Parallax ≤ 60px, and only on decorative layers. No 3D or WebGL scenes (they're off-brand and heavy).
7. The handoff path (CTA → sheet → SuperQi) must feel instant: press feedback within 100ms and the sheet opens on a spring. No long intros in front of it.
8. **Reduced motion**: `<MotionConfig reducedMotion="user">` wraps the app; GSAP uses `matchMedia`. Content must be fully readable with motion off.
9. Lenis is off by default. Don't enable it without real-device testing in the SuperQi webview.

Patterns and copy-paste code: `references/motion-recipes.md`.

## 5. UX patterns for Rahal
- **Handoff sheet** (`HandoffSheet`): before leaving for SuperQi, say plainly what happens next. One primary action and one way back. Drag down or tap outside to close; Esc on desktop.
- **Trust before asking**: what Rahal is, which services (eSIM included), how it works in 3 steps, then the CTA. Use only real proof from the team: no fake reviews or numbers.
- **Header**: hides on scroll down and returns on scroll up; the full-screen menu opens with staggered links.
- **Empty or loading**: flat mint skeleton blocks, no shimmer gradients.
- **Copy** lives in `src/content/site.ts` and comes from the live site or the team.

## 6. Review checklist (run before saying "done")
1. `npm run shot` and `REDUCED=1 npm run shot`, then read the PNGs: layout at 390px, no overflow, no console errors.
2. RTL: logical classes only, icons mirrored correctly, Latin isolated, no letter-split Arabic.
3. Brand: tokens only; no gradient, shadow or glow; volt only as a fill.
4. Touch: targets ≥ 48px, CTA in the thumb zone, nothing hover-only.
5. Motion: tokens used, transform/opacity only, one hero moment, reduced motion works.
6. Content: nothing invented; placeholders still marked ✎.
7. `npm run typecheck && npm run build` pass; bundle stays under budget.
