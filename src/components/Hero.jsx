import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { EASE } from '../motion/variants'

import heroImg from '../Assets/Original-Logo.png'

const HERO_IMAGE = heroImg

export default function Hero() {
  const { scrollY } = useScroll()
  // Subtle cinematic parallax on the background image.
  const y = useTransform(scrollY, [0, 900], [0, 140])
  const scale = useTransform(scrollY, [0, 900], [1, 1.08])

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      <motion.div className="hero__bg" style={{ y, scale }}>
        <img src={HERO_IMAGE} alt="Verixa Technologies background verification solutions" fetchpriority="high" />
      </motion.div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container">
        <div className="hero__content">
          <motion.p
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          >
            Professional Background Verification &amp; Screening
          </motion.p>



          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          >
            Professional Verification for a <em className="hero__highlight-safer">Safer</em> Tomorrow
          </motion.h1>

          <motion.p
            className="hero__text"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.48 }}
          >
            VERIXA is a professional background verification and screening company that
            helps organisations make informed hiring and business decisions through
            reliable, structured, and technology-enabled verification services — covering
            employment history, education, identity, address, court records, and more.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.66 }}
          >
            {/* ── Primary CTA: animated golden border traces on hover ── */}
            <button
              className="btn-anim btn-anim--red"
              onClick={() => goTo('cta')}
            >
              <svg
                className="btn-anim__svg"
                viewBox="0 0 200 48"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="198" height="46" rx="6" ry="6" />
              </svg>
              <span>Enquire</span>
              <span className="btn-anim__icon"><ArrowRight size={15} /></span>
            </button>

            {/* ── Secondary: animated white border traces on hover ── */}
            <button className="btn-anim btn-anim--ghost" onClick={() => goTo('about')}>
              <svg
                className="btn-anim__svg"
                viewBox="0 0 180 48"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="178" height="46" rx="6" ry="6" />
              </svg>
              <span className="btn-anim__icon"><Play size={14} /></span>
              <span>Know More About Us</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
