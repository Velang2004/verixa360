import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckSquare,
  FileSearch,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import { EASE, fadeUp, viewport } from '../motion/variants'
import BackgroundMotion from './BackgroundMotion'

/* ── 3-step how-to-start process ── */
const HOW_STEPS = [
  {
    icon: FileSearch,
    step: '01',
    title: 'Tell Us Your Needs',
    desc: 'Share your organisation\'s screening requirements and the type of verification needed.',
  },
  {
    icon: CheckSquare,
    step: '02',
    title: 'We Match the Right Services',
    desc: 'Our team identifies the appropriate verification services and guides you through next steps.',
  },
  {
    icon: ShieldCheck,
    step: '03',
    title: 'Verification Begins',
    desc: 'We initiate structured, technology-enabled verification workflows on your behalf.',
  },
]

function HowStep({ icon: Icon, step, title, desc, index, isLast }) {
  return (
    <div className="cta-step-wrap">
      <motion.div
        className="cta-step"
        variants={fadeUp}
        custom={index}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {/* Animated icon circle */}
        <div className="cta-step__icon-wrap">
          <span className="cta-step__ring" aria-hidden="true" />
          <span className="cta-step__icon">
            <Icon size={22} strokeWidth={1.6} />
          </span>
          <span className="cta-step__num" aria-hidden="true">{step}</span>
        </div>
        <h3 className="cta-step__title">{title}</h3>
        <p className="cta-step__desc">{desc}</p>
      </motion.div>

      {/* Animated connector arrow between steps */}
      {!isLast && (
        <motion.span
          className="cta-step__connector"
          aria-hidden="true"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.5, ease: EASE, delay: 0.3 + index * 0.18 }}
        >
          <ArrowRight size={18} />
        </motion.span>
      )}
    </div>
  )
}

export default function CTA() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="cta" className="cta">
      <BackgroundMotion variant="dark" centerFeature="radar" />
      <span className="cta__line cta__line--top" aria-hidden="true" />
      <div className="container">

        {/* ── Section header ── */}
        <motion.div
          className="cta__header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <p className="eyebrow">What's Next?</p>
          <h2 className="cta__heading">
            Start Your Verification <em>Process</em>
          </h2>
          <p className="cta__sub">
            Tell us about your organisation's background verification requirements and our
            team can help identify the appropriate verification services.
          </p>
        </motion.div>

        {/* ── 3-Step process strip ── */}
        <div className="cta__steps">
          {HOW_STEPS.map((s, i) => (
            <HowStep
              key={s.step}
              index={i}
              isLast={i === HOW_STEPS.length - 1}
              {...s}
            />
          ))}
        </div>

        {/* ── CTA buttons row ── */}
        <motion.div
          className="cta__actions"
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {/* Primary */}
          {/* <button
            className="btn-anim btn-anim--red cta__btn-primary"
            onClick={() => goTo('contact')}
          >
            <svg className="btn-anim__svg" viewBox="0 0 230 50" preserveAspectRatio="none" aria-hidden="true">
              <rect x="1" y="1" width="228" height="48" rx="6" ry="6" />
            </svg>
            <span>Request a Verification</span>
            <span className="btn-anim__icon"><ArrowRight size={15} /></span>
          </button> */}

          {/* Secondary */}
          <button
            className="cta__btn-talk"
            onClick={() => window.dispatchEvent(new CustomEvent('verixa-open-enquiry'))}
          >
            <MessageCircle size={15} strokeWidth={1.8} />
            <span>Talk to Our Team</span>
          </button>

          {/* Ghost: Get Started */}
          {/* <button className="cta__btn-ghost" onClick={() => goTo('contact')}>
            <span>Get Started</span>
            <ArrowRight size={14} />
          </button> */}

          {/* Ghost: Contact Us */}
          {/* <button className="cta__btn-ghost" onClick={() => goTo('contact')}>
            <span>Contact Us</span>
            <ArrowRight size={14} />
          </button> */}
        </motion.div>

      </div>
      <span className="cta__line cta__line--bottom" aria-hidden="true" />
    </section>
  )
}
