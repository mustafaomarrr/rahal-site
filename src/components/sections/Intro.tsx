import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { site } from '../../content/site'
import { Bidi } from '../ui/Bidi'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * "Who we are" statement. Story beat: the words light up in reading order as you
 * scroll, pacing the one sentence that explains Rahal. Reduced motion: fully lit, static.
 * Words stay real inline text (no letter splitting, nothing hidden from screen readers).
 */
export function Intro() {
  const root = useRef<HTMLElement>(null)
  const words = site.intro.statement.split(' ')

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.intro-word',
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: '.intro-text', start: 'top 80%', end: 'bottom 50%', scrub: 0.4 },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="about" ref={root} aria-labelledby="intro-title" className="px-5 pb-6 pt-16">
      <div className="mx-auto max-w-screen-sm">
        <h2 id="intro-title" className="text-small font-medium text-ink-60">
          {site.intro.eyebrow}
        </h2>
        <p className="intro-text mt-4 text-statement font-bold">
          {words.map((w, i) => (
            <span key={i} className="intro-word">
              <Bidi text={w} />
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
