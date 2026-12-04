import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileCheck,
  FolderGit2,
  HelpCircle,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react'
import { fadeUp, scaleReveal, viewport } from '../motion/variants'

const CASE_STUDIES = [
  {
    id: 'it-tech',
    industry: 'Confidential Client — IT & Technology',
    category: 'IT & Technology',
    title: 'High-Volume Hiring Verification',
    headline: 'Employee Hiring & Screening',
    summary:
      'A growing organisation needed to manage background verification for a high volume of new candidates while maintaining visibility across individual verification cases.',
    checks: ['Employment', 'Education', 'Identity', 'Address', 'Documents'],
    challenge:
      'The organisation was managing a growing volume of new hires and required a structured approach to verify employment, education, identity, and address information before onboarding.',
    requirement:
      'Employment, education, identity, address and document verification were required as part of the screening process across candidate cohorts.',
    approach:
      "VERIXA structured the verification workflow around the organisation's requirements, helping manage candidate information, documents, verification activities and case progress through an organised process.",
    outcome:
      'The organisation gained a more structured approach to verification with improved visibility into case progress and access to completed verification information.',
    metrics: [
      { value: '500+', label: 'Candidates Screened' },
      { value: '95%', label: 'Cases Completed Within Defined Process' },
      { value: '40%', label: 'Reduction in Manual Coordination' },
    ],
  },
  {
    id: 'logistics',
    industry: 'Logistics & Transport Company',
    category: 'Logistics & Transport',
    title: 'Workforce Screening',
    headline: 'Operational & Field Workforce Screening',
    summary:
      'Managing ongoing background verification across distributed field personnel, drivers, and operational teams with zero operational delays.',
    checks: ['Identity', 'Address', 'Documents', 'Credentials', 'Records'],
    challenge:
      'A growing logistics organisation needed to manage background screening across distributed field personnel and drivers with prompt turnarounds and zero disruption to operational schedules.',
    requirement:
      'Identity validation, physical residential address verification, driving credentials, and background record checks prior to field deployment.',
    approach:
      'VERIXA organised candidate information and supporting documents into a structured mobile-ready workflow, tracking verification activities in real time across regional hubs.',
    outcome:
      'The organisation achieved dependable turnaround times, 100% audit-ready verification records, and enhanced workforce confidence across operational hubs.',
    metrics: [
      { value: '1,200+', label: 'Personnel Verified' },
      { value: '48-72h', label: 'Average Case Turnaround' },
      { value: '100%', label: 'Audit-Ready Records' },
    ],
  },
  {
    id: 'staffing',
    industry: 'Staffing & Recruitment Agency',
    category: 'Staffing & Recruitment',
    title: 'Bulk Candidate Verification',
    headline: 'Multi-Client Candidate Screening',
    summary:
      'Managing verification for multiple candidates or employees while maintaining organised case tracking, documentation, and reporting.',
    checks: ['Multiple Candidates', 'Structured Workflow', 'Centralised Reports'],
    challenge:
      'The agency needed to manage concurrent background verification requests for multiple corporate clients while adhering to strict onboarding deadlines and distinct client criteria.',
    requirement:
      'Batch candidate submissions, employment verification, education credentials, reference checks, and consolidated case reporting segmented by hiring client.',
    approach:
      'VERIXA enabled batch case management and multi-client reporting through a centralised workflow, providing clear case-level milestones and tamper-evident completed reports.',
    outcome:
      'The agency delivered faster, transparent verification to their corporate clients with centralised report access and predictable onboarding timelines.',
    metrics: [
      { value: '800+', label: 'Monthly Cases Processed' },
      { value: '98%', label: 'Verification Accuracy' },
      { value: '3x', label: 'Faster Report Delivery' },
    ],
  },
]

export default function CaseStudies() {
  const [activeModal, setActiveModal] = useState(null)

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="case-studies" className="case-studies section--dark">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="case-studies__header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="eyebrow eyebrow--on-dark">CASE STUDIES</div>
          <h2 className="case-studies__title serif">Verification in Practice</h2>
          <p className="case-studies__subtitle">
            Real Requirements. Structured Verification. Measurable Outcomes.
          </p>
          <p className="case-studies__desc">
            Explore how VERIXA's verification services and structured workflows can be applied
            to real organisational screening requirements, from hiring and onboarding to
            workforce and high-volume verification.
          </p>
          <div className="case-studies__pill">
            <Sparkles size={13} className="case-studies__pill-icon" />
            <span>Illustrative Use Cases & Practice Engagements</span>
          </div>
        </motion.div>

        {/* 3 Case Study Cards Grid */}
        <div className="case-studies__grid">
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.id}
              className="case-card"
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <div className="case-card__top">
                <span className="case-card__industry">{cs.category}</span>
                <span className="case-card__num">0{i + 1}</span>
              </div>

              <h3 className="case-card__title">{cs.title}</h3>
              <p className="case-card__headline">{cs.headline}</p>

              <div className="case-card__divider" />

              <p className="case-card__summary">{cs.summary}</p>

              <div className="case-card__checks">
                {cs.checks.map((check) => (
                  <span key={check} className="case-card__check-pill">
                    {check}
                  </span>
                ))}
              </div>

              {/* Metrics preview */}
              <div className="case-card__metrics">
                {cs.metrics.slice(0, 2).map((m) => (
                  <div key={m.label} className="case-card__metric">
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Trigger Button */}
              <button
                className="case-card__btn"
                onClick={() => setActiveModal(cs)}
              >
                <span>View Case Study</span>
                <ArrowRight size={15} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          className="case-studies__bottom"
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="case-studies__bottom-text">
            <h4>Have a unique verification or workforce screening requirement?</h4>
            <p>Our team tailors verification workflows around your organization's specific compliance needs.</p>
          </div>
          <button className="btn btn--red" onClick={() => goTo('contact')}>
            <span>Discuss Your Screening Requirements</span>
            <ArrowRight size={15} />
          </button>
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeModal && (
          <div className="case-modal__backdrop" onClick={() => setActiveModal(null)}>
            <motion.div
              className="case-modal__content"
              variants={scaleReveal}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Close Button */}
              <button
                className="case-modal__close"
                onClick={() => setActiveModal(null)}
                aria-label="Close Case Study"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className="case-modal__header">
                <span className="case-modal__eyebrow">{activeModal.industry}</span>
                <h3 className="case-modal__title serif">{activeModal.title}</h3>
                <p className="case-modal__subtitle">{activeModal.headline}</p>
              </div>

              {/* 5-Part Case Study Breakdown */}
              <div className="case-modal__body">
                {/* 01: Client / Industry */}
                <div className="case-modal__section">
                  <div className="case-modal__section-head">
                    <span className="case-modal__step">01</span>
                    <Briefcase size={17} className="case-modal__icon" />
                    <h4>Client / Industry</h4>
                  </div>
                  <p className="case-modal__text">{activeModal.industry}</p>
                </div>

                {/* 02: The Challenge */}
                <div className="case-modal__section">
                  <div className="case-modal__section-head">
                    <span className="case-modal__step">02</span>
                    <HelpCircle size={17} className="case-modal__icon" />
                    <h4>The Challenge</h4>
                  </div>
                  <p className="case-modal__text">{activeModal.challenge}</p>
                </div>

                {/* 03: Verification Requirement */}
                <div className="case-modal__section">
                  <div className="case-modal__section-head">
                    <span className="case-modal__step">03</span>
                    <FileCheck size={17} className="case-modal__icon" />
                    <h4>Verification Requirement</h4>
                  </div>
                  <p className="case-modal__text">{activeModal.requirement}</p>
                  <div className="case-modal__pills">
                    {activeModal.checks.map((c) => (
                      <span key={c} className="case-modal__pill">
                        <CheckCircle2 size={13} /> {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 04: Our Approach */}
                <div className="case-modal__section">
                  <div className="case-modal__section-head">
                    <span className="case-modal__step">04</span>
                    <FolderGit2 size={17} className="case-modal__icon" />
                    <h4>Our Approach</h4>
                  </div>
                  <p className="case-modal__text">{activeModal.approach}</p>
                </div>

                {/* 05: The Outcome */}
                <div className="case-modal__section">
                  <div className="case-modal__section-head">
                    <span className="case-modal__step">05</span>
                    <TrendingUp size={17} className="case-modal__icon" />
                    <h4>The Outcome</h4>
                  </div>
                  <p className="case-modal__text">{activeModal.outcome}</p>
                  <div className="case-modal__metrics-grid">
                    {activeModal.metrics.map((m) => (
                      <div key={m.label} className="case-modal__metric-card">
                        <span className="case-modal__metric-val">{m.value}</span>
                        <span className="case-modal__metric-lbl">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="case-modal__footer">
                <button
                  className="btn btn--red"
                  onClick={() => {
                    setActiveModal(null)
                    goTo('contact')
                  }}
                >
                  <span>Request a Verification For Your Organisation</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
