# Motion recipes (Rahal)

All snippets assume:
```tsx
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { duration, ease, spring, fadeUp, staggerParent, fwd, offset } from '@/lib/motion' // adjust path
```

## 1. Press feedback (buttons, cards)
```tsx
<motion.button whileTap={{ scale: 0.96 }} transition={spring.press} className="min-h-12 ...">…</motion.button>
// Large cards: scale 0.98. Never scale below 0.94.
```

## 2. Reveal on scroll (one element)
Use `<Reveal>` from `components/motion/Reveal.tsx`. Delay siblings with `delay={i * 0.06}`.

## 3. Stagger a list or row
```tsx
<motion.ul variants={staggerParent(0.07)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
  {items.map((it) => <motion.li key={it.id} variants={fadeUp}>…</motion.li>)}
</motion.ul>
```
In a horizontal carousel, put the variants on the **track** (as in `Services.tsx`), not on each card. Otherwise off-screen cards stay invisible and the peek disappears.

## 4. Tabs or segmented control with a sliding indicator
```tsx
{tabs.map((t) => (
  <button key={t.id} onClick={() => setActive(t.id)} className="relative min-h-12 px-4">
    {active === t.id && (
      <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-pill bg-volt" transition={spring.soft} />
    )}
    <span className="relative">{t.label}</span>
  </button>
))}
```
`layoutId` works in RTL without changes.

## 5. Accordion (FAQ)
```tsx
<AnimatePresence initial={false}>
  {open && (
    <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }} transition={{ duration: duration.base, ease: ease.inOut }} className="overflow-hidden">
      …
    </motion.div>
  )}
</AnimatePresence>
// Chevron: <motion.svg animate={{ rotate: open ? 180 : 0 }} />
// Height animation is the one allowed exception for small text blocks.
```

## 6. Bottom sheet
See `components/ui/HandoffSheet.tsx`: spring.sheet, drag="y", close on offset > 100px or velocity > 500.

## 7. Page scroll progress bar (RTL)
```tsx
const { scrollYProgress } = useScroll()
<motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-right bg-volt" />
// origin-right: in RTL progress grows from the right.
```

## 8. Element moving in the reading direction
```tsx
<motion.div initial={{ opacity: 0, x: fwd(-offset.lg) }} whileInView={{ opacity: 1, x: 0 }} />
// fwd(-28): comes FROM behind the reader (from the right in RTL).
```

## 9. Headline word reveal
`<SplitWords text={site.hero.title} />`. Words only, never letters (Arabic letters join).

## 10. Count up (confirmed numbers only)
`<CountUp to={120} suffix="+" />`, formatted with `config.numberLocale`.

## 11. GSAP scrubbed progress (scroll story)
```tsx
useGSAP(() => {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo('.fill', { scaleY: 0 }, { scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.track', start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } })
  })
  mm.add('(prefers-reduced-motion: reduce)', () => gsap.set('.fill', { scaleY: 1 }))
}, { scope: ref })
```

## 12. GSAP pinned horizontal story (RTL)
```tsx
// Panels laid out in a row (flex). In RTL the row starts on the right, so move it +x to reveal panels to the left.
useGSAP(() => {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const row = ref.current!.querySelector<HTMLElement>('.row')!
    const distance = row.scrollWidth - window.innerWidth
    gsap.to(row, { x: distance, ease: 'none',
      scrollTrigger: { trigger: ref.current, pin: true, scrub: 0.5, end: () => `+=${distance}` } })
  })
}, { scope: ref })
// Use at most once per page. On reduced motion, let the row be a normal swipeable scroll-snap row.
```

## 13. Lottie (lazy)
```tsx
const LottieSlot = lazy(() => import('@/components/motion/LottieSlot').then(m => ({ default: m.LottieSlot })))
<Suspense fallback={<div className="aspect-square rounded-card bg-mint" />}>
  <LottieSlot src="/lottie/esim.lottie" label="تفعيل الشريحة" />
</Suspense>
```

## 14. Toast or confirmation
```tsx
<AnimatePresence>{show && (
  <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0, transition: { duration: duration.fast } }}
    transition={spring.soft} role="status" className="fixed inset-x-5 bottom-6 rounded-card bg-forest p-4 text-paper">…</motion.div>
)}</AnimatePresence>
```

## Don'ts
- No `box-shadow` glow, gradient shimmer or neon pulse (off-brand).
- No infinite loops except loaders. No autoplay carousels.
- No animating width/left/top on large elements. No WebGL or 3D.
- Never hard-code `transition={{ duration: 0.6 }}`. Use the tokens.
