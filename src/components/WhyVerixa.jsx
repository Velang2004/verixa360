import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  Eye,
  Lock,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react'
import { fadeUp, viewport } from '../motion/variants'

const REASONS = [
  {
    step: '01',
    icon: CheckCircle2,
    title: 'Reliable Verification',
    subtitle: 'Relevant & Reliable Sources',
    desc: 'Information is verified through appropriate and relevant sources to support accurate and dependable screening outcomes.',
  },
  {
    step: '02',
    icon: Workflow,
    title: 'Technology-Enabled Process',
    subtitle: 'Smart, Structured Workflows',
    desc: 'Technology-enabled workflows help organise verification activities and reduce unnecessary manual processes.',
  },
  {
    step: '03',
    icon: Database,
    title: 'Centralised Management',
    subtitle: 'Everything in One Workflow',
    desc: 'Candidate information, documents, verification activities, and reports can be managed through a centralised workflow.',
  },
  {
    step: '04',
    icon: Zap,
    title: 'Faster Processing',
    subtitle: 'Designed for Efficient Turnaround',
    desc: 'Structured processes help reduce unnecessary delays and keep verification activities moving efficiently.',
  },
  {
    step: '05',
    icon: Lock,
    title: 'Data Confidentiality',
    subtitle: 'Privacy & Confidentiality',
    desc: 'Candidate information and verification records are handled with appropriate confidentiality and security practices.',
  },
  {
    step: '06',
    icon: Eye,
    title: 'Transparent Status Tracking',
    subtitle: 'Visibility at Every Stage',
    desc: 'Organisations can track verification progress, monitor case status, and access completed reports through a structured workflow.',
  },
  {
    step: '07',
    icon: TrendingUp,
    title: 'Scalable for Businesses',
    subtitle: 'Built to Scale With You',
    desc: 'Our workflows can support individual verifications as well as larger-volume screening requirements.',
  },
]

function WhyCard({ step, icon: Icon, title, subtitle, desc, index, isLast }) {
  return (
    <motion.article
      className={`why-card${isLast ? ' why-card--last' : ''}`}
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {/* Ghost step number in background */}
      <span className="why-card__ghost" aria-hidden="true">{step}</span>

      <div className="why-card__inner">
        {/* Step label + icon row */}
        <div className="why-card__top">
          <span className="why-card__step">{step}</span>
          <span className="why-card__icon">
            <Icon size={19} strokeWidth={1.7} />
          </span>
        </div>

        <h3 className="why-card__title">{title}</h3>
        <p className="why-card__subtitle">{subtitle}</p>
        <p className="why-card__desc">{desc}</p>

        <span className="why-card__arrow" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      </div>
    </motion.article>
  )
}

export default function WhyVerixa() {
  return (
    <section id="why" className="section why-section">
      <div className="container">

        {/* ── Section Header — centered ── */}
        <motion.div
          className="why__head"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <p className="eyebrow eyebrow--on-dark">Why VERIXA</p>
          <h2 className="section-title why__heading">
            Verification Built Around<br />Trust, Technology &amp; Transparency
          </h2>
          <p className="why__sub">
            We combine structured verification processes with technology-enabled workflows
            to help organisations manage background screening with greater clarity,
            efficiency, and confidence.
          </p>
        </motion.div>

        {/* ── 7 Feature cards — 2-col grid, card 07 centred ── */}
        <div className="why__grid">
          {REASONS.map((r, i) => (
            <WhyCard
              key={r.step}
              index={i}
              isLast={i === REASONS.length - 1}
              {...r}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
