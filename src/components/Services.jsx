import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase,
  FileCheck2,
  Fingerprint,
  GraduationCap,
  MapPin,
  Microscope,
  Scale,
  ShieldCheck,
  Stethoscope,
  Users,
  Workflow,
} from 'lucide-react'
import { fadeUp, viewport } from '../motion/variants'
import BackgroundMotion from './BackgroundMotion'
import RollingCardStack from './RollingCardStack'

const CATEGORY_LABELS = {
  workforce: 'Workforce & Education',
  identity: 'Identity & Records',
  specialized: 'Health & Specialized',
}

const CATEGORIES = [
  { id: 'all', label: 'All Services (11)' },
  { id: 'workforce', label: 'Workforce & Education' },
  { id: 'identity', label: 'Identity & Records' },
  { id: 'specialized', label: 'Health & Specialized' },
]

const SERVICES = [
  {
    category: 'workforce',
    icon: Briefcase,
    title: 'Employment Verification',
    text: "Verification of previous employment, designation, tenure, and other relevant employment details to validate a candidate's professional history.",
  },
  {
    category: 'workforce',
    icon: GraduationCap,
    title: 'Education Verification',
    text: 'Verification of educational qualifications, institutions, courses, and credentials to confirm the academic background of candidates.',
  },
  {
    category: 'identity',
    icon: MapPin,
    title: 'Address Verification',
    text: 'Verification of current or permanent residential addresses through appropriate on-ground and digital verification processes.',
  },
  {
    category: 'identity',
    icon: Fingerprint,
    title: 'Identity Verification',
    text: 'Verification of candidate identity and submitted identification information to confirm authenticity and prevent impersonation.',
  },
  {
    category: 'identity',
    icon: Scale,
    title: 'Court / Criminal Record Checks',
    text: 'Checks against relevant court and criminal-record sources to identify records relevant to screening requirements and workplace safety.',
  },
  {
    category: 'workforce',
    icon: Users,
    title: 'Reference Verification',
    text: 'Verification of professional references and candidate-provided information to assess character, conduct, and past performance.',
  },
  {
    category: 'identity',
    icon: FileCheck2,
    title: 'Document Verification',
    text: 'Review and verification of documents submitted during hiring or onboarding to detect fraud and ensure compliance.',
  },
  {
    category: 'identity',
    icon: ShieldCheck,
    title: 'Professional / Credential Verification',
    text: "Verification of professional qualifications, certifications, licences, or other credentials where applicable to a candidate's role.",
  },
  {
    category: 'specialized',
    icon: Stethoscope,
    title: 'Medical Screening',
    text: 'Role-appropriate pre-employment and workforce medical assessments coordinated through authorised medical practitioners to support fitness-for-work requirements.',
  },
  {
    category: 'specialized',
    icon: Microscope,
    title: 'Pathological Testing',
    text: 'Laboratory-based testing and diagnostic screening coordinated through appropriate providers to support pre-employment, onboarding, and workforce verification requirements.',
  },
  {
    category: 'workforce',
    icon: Workflow,
    title: 'Technology-Enabled Workflow',
    text: 'A centralised platform where organisations can submit candidate information, track verification progress, manage documents, and access reports seamlessly.',
  },
]

export default function Services() {
  const [activeFilter, setActiveFilter] = useState('all')

  const stackCards = useMemo(() => {
    const filtered =
      activeFilter === 'all'
        ? SERVICES
        : SERVICES.filter((s) => s.category === activeFilter)

    return filtered.map((service) => ({
      id: service.title,
      caption: CATEGORY_LABELS[service.category] || 'Verification Service',
      title: service.title,
      description: service.text,
      icon: service.icon,
    }))
  }, [activeFilter])

  return (
    <section id="services" className="section section--light">
      <BackgroundMotion variant="light" centerFeature="beam" />
      <div className="container">
        <div className="services__head">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <p className="eyebrow">Our Services</p>
            <h2 className="section-title">Comprehensive Verification Solutions</h2>
          </motion.div>
          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            We provide end-to-end background verification services for a wide range of
            industries — helping organisations make informed, confident, and compliant
            hiring decisions.
          </motion.p>
        </div>

        {/* Center Interactive Category Filter */}
        <div className="services__filters-wrap">
          <div className="services__filters" role="tablist" aria-label="Services filter">
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  className={`services__filter-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  {cat.label}
                  {isActive && (
                    <motion.div
                      layoutId="services-filter-pill"
                      className="services__filter-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Rolling Card Stack (No Images) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <RollingCardStack cards={stackCards} />
        </motion.div>
      </div>
    </section>
  )
}
