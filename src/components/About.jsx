import { motion } from 'framer-motion'
import { ArrowRight, Check, Cog, Fingerprint, ShieldCheck, Users } from 'lucide-react'
import { fadeUp, scaleReveal, viewport } from '../motion/variants'
import BackgroundMotion from './BackgroundMotion'

const ABOUT_IMAGE = 'https://sspark.genspark.ai/i/vxaUf67uW7UNNNmD?width=2560'

const VALUES = [
  { icon: ShieldCheck, label: 'Trusted & Reliable' },
  { icon: Users, label: 'Experienced Field Teams' },
  { icon: Cog, label: 'Technology Driven' },
  { icon: ShieldCheck, label: 'Compliance Focused' },
]

const CHECKS = [
  { label: 'Identity Verification', status: 'VERIFIED' },
  { label: 'Employment History', status: 'VERIFIED' },
  { label: 'Address & Physical Check', status: 'VERIFIED' },
  { label: 'Court & Criminal Records', status: 'CLEARED' },
  { label: 'Risk Assessment', status: 'ACTIVE' },
]

export default function About() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="about" className="section section--light">
      <BackgroundMotion variant="light" centerFeature="radar" />
      <div className="container">
        <div className="about__grid">
          {/* Left — copy */}
          <div>
            <motion.p
              className="eyebrow"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              About VERIXA
            </motion.p>
            <motion.h2
              className="about__lead"
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              More than verification.
              <br />
              We build safer, more informed workplaces.
            </motion.h2>
            <motion.p
              className="about__body"
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              VERIXA is a professional background verification and screening company
              that helps organisations make informed hiring and business decisions
              through reliable, structured, and technology-enabled verification
              services. We verify critical candidate and professional information,
              including employment history, education, identity, address, court records,
              and other relevant credentials.
            </motion.p>

            <motion.div
              className="about__values"
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {VALUES.map(({ icon: Icon, label }) => (
                <motion.div
                  className="about__value"
                  key={label}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                  <span className="about__value-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <span>{label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <button className="btn btn--dark" onClick={() => goTo('process')}>
                Know More About Us <ArrowRight size={15} />
              </button>
            </motion.div>
          </div>

          {/* Right — visual composition */}
          <div className="about__visual">
            <motion.div
              className="about__image"
              variants={scaleReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <img
                src={ABOUT_IMAGE}
                alt="Biometric fingerprint verification on a digital tablet"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              className="about__float"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              viewport={viewport}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            >
              <div className="about__scan-beam" aria-hidden="true" />
              <div className="about__float-head">
                <span className="about__float-icon">
                  <Fingerprint size={20} strokeWidth={1.7} />
                </span>
                <div>
                  <div className="about__float-title-wrap">
                    <strong>VERIXA SYSTEM</strong>
                    <span className="live-status-dot" aria-label="System active" />
                  </div>
                  <small>Real-time Verification Status</small>
                </div>
              </div>
              <ul className="about__float-list">
                {CHECKS.map((item) => (
                  <li key={item.label}>
                    <span className="about__float-item-left">
                      <Check size={13} strokeWidth={2.6} />
                      <span>{item.label}</span>
                    </span>
                    <span className={`status-pill status-pill--${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="about__mission"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
            >
              <strong>Our mission is simple</strong>
              <p>
                To make background verification simpler, faster, more reliable, and
                transparent for businesses — while maintaining confidentiality and
                responsible handling of information.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
