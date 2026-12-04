import { MotionConfig } from 'motion/react'
import { useCallback, useState } from 'react'
import { site, type ServiceId } from './content/site'
import type { HandoffSource } from './lib/config'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Header } from './components/sections/Header'
import { Hero } from './components/sections/Hero'
import { Intro } from './components/sections/Intro'
import { Services } from './components/sections/Services'
import { Steps } from './components/sections/Steps'
import { Why } from './components/sections/Why'
import { Stats } from './components/sections/Stats'
import { Faq } from './components/sections/Faq'
import { AppHandoff } from './components/sections/AppHandoff'
import { Footer } from './components/sections/Footer'
import { HandoffSheet, type HandoffState } from './components/ui/HandoffSheet'
import { StickyCta } from './components/ui/StickyCta'

/**
 * Page story (rahal-ui §5, "trust before asking"):
 * who Rahal is → what it offers (eSIM included) → how booking works → why trust it
 * → questions → the ask. Every CTA leads to the same handoff sheet → SuperQi.
 */
export default function App() {
  const [handoff, setHandoff] = useState<HandoffState>({ open: false, source: 'hero' })
  useSmoothScroll()

  const openApp = useCallback((source: HandoffSource) => setHandoff({ open: true, source }), [])
  const openService = useCallback(
    (id: ServiceId) => setHandoff({ open: true, source: `service_${id}`, service: site.services.items.find((s) => s.id === id) }),
    [],
  )
  const close = useCallback(() => setHandoff((h) => ({ ...h, open: false })), [])

  return (
    // reducedMotion="user": Motion respects the OS "reduce motion" setting everywhere.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[60] rounded-pill bg-volt px-5 py-3 font-medium focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {site.a11y.skip}
      </a>
      <Header onOpenApp={openApp} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero onOpenApp={openApp} />
        <Intro />
        <Services onOpenService={openService} />
        <Steps />
        <Why />
        <Stats />
        <Faq />
        <AppHandoff onOpenApp={openApp} />
      </main>
      <Footer />
      <StickyCta onOpenApp={openApp} />
      <HandoffSheet state={handoff} onClose={close} />
    </MotionConfig>
  )
}
