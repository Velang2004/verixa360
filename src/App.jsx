import { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Solutions from './components/Solutions'
import Platform from './components/Platform'
import Industries from './components/Industries'
import WhyVerixa from './components/WhyVerixa'
import Process from './components/Process'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import EnquiryModal from './components/EnquiryModal'
import MouseEffects from './components/MouseEffects'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.1,
    })
    let frame = 0
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <MouseEffects
        color="#d4af6a"
        interactionMode="sniper"
        duration={0.3}
        strokeWidth={2}
        effectSize={90}
        showLabel={false}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Solutions />
        <Platform />
        <Industries />
        <WhyVerixa />
        <Process />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <EnquiryModal />
    </>
  )
}
