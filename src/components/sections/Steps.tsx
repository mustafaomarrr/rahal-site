import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { site } from '../../content/site'
import { formatNumber } from '../../lib/config'
import { duration, gsapEase, offset } from '../../lib/motion'
import { Bidi } from '../ui/Bidi'
import { Reveal } from '../motion/Reveal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * How booking works, as a scroll story: a progress line fills as you scroll and each
 * step lights up when the line reaches it. The line sits on the start side (right in RTL).
 */
export function Steps() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.steps-fill',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps-list', start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } },
        )
        gsap.utils.toArray<HTMLElement>('.step').forEach((step) => {
          ScrollTrigger.create({ trigger: step, start: 'top 65%', toggleClass: { targets: step, className: 'is-on' } })
          gsap.from(step.querySelector('.step-body'), {
            opacity: 0,
            y: offset.md,
            duration: duration.slow,
            ease: gsapEase.out,
            scrollTrigger: { trigger: step, start: 'top 80%' },
          })
        })
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.steps-fill', { scaleY: 1 })
        gsap.utils.toArray<HTMLElement>('.step').forEach((s) => s.classList.add('is-on'))
      })
    },
    { scope: root },
  )

  return (
    <section id="steps" ref={root} aria-labelledby="steps-title" className="bg-paper px-5 py-16">
      <div className="mx-auto max-w-screen-sm">
        <Reveal>
          <p className="text-small font-medium text-ink-60">{site.steps.eyebrow}</p>
          <h2 id="steps-title" className="mt-2 text-h1 font-bold">
            {site.steps.title}
          </h2>
        </Reveal>

        <div className="steps-list relative mt-10">
          <span className="absolute inset-y-2 start-[23px] w-0.5 bg-line" aria-hidden />
          <span className="steps-fill absolute inset-y-2 start-[23px] w-0.5 origin-top bg-forest" aria-hidden />
          <ol className="relative space-y-12 ps-16">
          {site.steps.items.map((s, i) => (
            <li key={i} className="step group relative">
              <span
                aria-hidden
                className="absolute -start-16 top-0 grid size-12 place-items-center rounded-full border-2 border-line bg-paper text-h2 font-bold text-ink-60 transition-colors duration-200 group-[.is-on]:border-forest group-[.is-on]:bg-volt group-[.is-on]:text-forest"
              >
                {formatNumber(i + 1)}
              </span>
              <div className="step-body pt-2">
                <h3 className="text-body font-bold">
                  <Bidi text={s.title} />
                </h3>
                <p className="mt-2 text-ink-60">
                  <Bidi text={s.body} />
                </p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
