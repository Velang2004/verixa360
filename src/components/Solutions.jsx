import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, LayoutGrid, ShieldCheck, UserCheck, UserPlus, Users } from 'lucide-react'
import { fadeUp, viewport } from '../motion/variants'
import { Bookshelf } from './SolutionsBook'

export const WORKFORCE_CONFIG = {
  blue: {
    id: 'blue',
    badge: 'BLUE CATEGORY',
    title: 'BLUE-COLLAR VERIFICATION',
    subtitle: 'Operational, frontline and support workforce',
    rolesHeading: 'Operational Workforce Roles',
    roles: [
      {
        title: 'Security & Watchman',
        desc: 'Security personnel responsible for protecting people, premises and assets.',
      },
      {
        title: 'Housekeeping & Cleaning',
        desc: 'Staff responsible for maintaining workplace cleanliness and hygiene.',
      },
      {
        title: 'Maintenance',
        desc: 'Staff responsible for facility, equipment and infrastructure maintenance.',
      },
      {
        title: 'Drivers',
        desc: 'Personnel responsible for transportation and operational mobility.',
      },
      {
        title: 'Facility Staff',
        desc: 'Personnel supporting day-to-day workplace operations.',
      },
      {
        title: 'Technicians',
        desc: 'Technical and operational support personnel.',
      },
    ],
    verificationAreas: [
      'Identity verification',
      'Address verification',
      'Employment history',
      'Reference verification',
      'Document verification',
      'Criminal / court record checks where applicable',
    ],
    disclaimer:
      'Verification areas may vary depending on the role, organization and client requirements.',
  },
  white: {
    id: 'white',
    badge: 'WHITE CATEGORY',
    title: 'WHITE-COLLAR VERIFICATION',
    subtitle: 'Professional, administrative and corporate workforce',
    rolesHeading: 'Professional Workforce Roles',
    roles: [
      {
        title: 'Software & Technology',
        desc: 'Engineers, developers and technical professionals working on technology and product development.',
      },
      {
        title: 'Management',
        desc: 'Managers and team leaders responsible for organizational and operational leadership.',
      },
      {
        title: 'HR & People Operations',
        desc: 'Professionals responsible for recruitment, people operations and workforce management.',
      },
      {
        title: 'Finance & Administration',
        desc: 'Professionals handling financial, administrative and business operations.',
      },
      {
        title: 'Analysts & Professionals',
        desc: 'Specialists supporting business decisions, operations and organizational functions.',
      },
      {
        title: 'Executives',
        desc: 'Senior professionals involved in organizational leadership and strategic responsibilities.',
      },
    ],
    verificationAreas: [
      'Identity verification',
      'Address verification',
      'Employment history',
      'Education verification',
      'Professional references',
      'Professional credentials',
      'Document verification',
      'Criminal / court record checks where applicable',
    ],
    disclaimer:
      'Verification areas may vary depending on the role, organization and client requirements.',
  },
}

export const SOLUTIONS_DATA = [
  {
    id: 'hiring-screening',
    num: '01',
    title: 'Hiring Screening',
    navSubtitle: 'Structured pre-employment screening',
    tagline: 'Build Confidence Before You Hire',
    label: 'Pre-Hire',
    cloth: '#141d2e',
    foil: '#d4af6a',
    height: 332,
    width: 56,
    desc: 'A structured pre-employment screening solution designed to help organisations verify relevant candidate information before making hiring and onboarding decisions.',
    icon: UserCheck,
    canInclude: [
      'Employment verification',
      'Education verification',
      'Identity verification',
      'Address verification',
      'Reference verification',
      'Document verification',
      'Professional and credential verification',
      'Applicable record checks',
    ],
    bestSuitedFor:
      'HR teams, recruitment teams, corporate organisations, and businesses hiring new employees.',
  },
  {
    id: 'bulk-verification',
    num: '02',
    title: 'Bulk Verification',
    navSubtitle: 'High-volume candidate verification',
    tagline: 'Built for High-Volume Screening',
    label: 'Batch',
    cloth: '#3a2d1b',
    foil: '#eae5d9',
    height: 312,
    width: 52,
    desc: 'A structured solution for organisations that need to manage verification for multiple candidates or employees while maintaining organised case tracking, documentation, and reporting.',
    icon: Users,
    canInclude: [
      'Multiple candidate submissions',
      'Batch verification workflows',
      'Document collection and management',
      'Verification status tracking',
      'Case-level progress monitoring',
      'Centralised report access',
    ],
    bestSuitedFor:
      'Large organisations, staffing agencies, recruitment companies, BPO/KPO organisations, and high-volume hiring programmes.',
  },
  {
    id: 'employee-onboarding',
    num: '03',
    title: 'Employee Onboarding',
    navSubtitle: 'Verification integrated with onboarding',
    tagline: 'Verification as Part of the Onboarding Journey',
    label: 'Onboard',
    cloth: '#1d362f',
    foil: '#e6d9b2',
    height: 344,
    width: 54,
    desc: 'A structured screening solution that supports organisations in managing required background checks and documentation as candidates move through the onboarding process.',
    icon: UserPlus,
    canInclude: [
      'Candidate information collection',
      'Identity and document verification',
      'Employment verification',
      'Education verification',
      'Address verification',
      'Professional credential verification',
      'Verification status tracking',
      'Report management',
    ],
    bestSuitedFor:
      'Organisations looking to integrate background verification into their employee onboarding workflow.',
  },
  {
    id: 'centralised-verification',
    num: '04',
    title: 'Centralised Verification',
    navSubtitle: 'Manage verification through one workflow',
    tagline: 'One Workflow for Verification Management',
    label: 'Unified',
    cloth: '#233153',
    foil: '#e9d7a8',
    height: 320,
    width: 50,
    desc: 'A centralised solution that brings candidate information, verification activities, documents, case status, and reports together within an organised workflow.',
    icon: LayoutGrid,
    canInclude: [
      'Candidate and case management',
      'Document management',
      'Verification tracking',
      'Status monitoring',
      'Report management',
      'Centralised access to verification information',
    ],
    bestSuitedFor:
      'Organisations managing verification across multiple teams, locations, candidates, or business units.',
  },
  {
    id: 'blue-collar',
    num: '05',
    title: 'Blue-Collar Verification',
    navSubtitle: 'Operational, frontline & support workforce',
    tagline: 'Operational, Frontline & Support Screening',
    label: 'Frontline',
    cloth: '#1b3563',
    foil: '#dbeafe',
    height: 336,
    width: 56,
    desc: 'Dedicated screening architecture tailored for operational, frontline, security, and facility staff where reliable identity, address, and reference checks are paramount.',
    icon: ShieldCheck,
    isWorkforce: true,
    workforceType: 'blue',
    bestSuitedFor:
      'Facility management, logistics, security agencies, hospitality, construction, and operational teams.',
  },
  {
    id: 'white-collar',
    num: '06',
    title: 'White-Collar Verification',
    navSubtitle: 'Professional, administrative & corporate workforce',
    tagline: 'Professional, Corporate & Executive Screening',
    label: 'Corporate',
    cloth: '#e4d9c1',
    foil: '#233153',
    height: 348,
    width: 58,
    desc: 'Comprehensive screening solution for corporate, technical, financial, and executive talent requiring in-depth credential, education, and tenure authentication.',
    icon: Briefcase,
    isWorkforce: true,
    workforceType: 'white',
    bestSuitedFor:
      'Enterprises, tech companies, financial institutions, consultancies, and corporate recruitment teams.',
  },
]

function buildBookContent(item) {
  const wf = item.isWorkforce ? WORKFORCE_CONFIG[item.workforceType] : null

  return (
    <>
      <p className="solutions-book__para is-first">{item.desc}</p>

      {wf ? (
        <>
          <h4 className="solutions-book__h">{wf.rolesHeading}</h4>
          <ul className="solutions-book__list">
            {wf.roles.map((r) => (
              <li key={r.title}>
                <strong>{r.title}:</strong> {r.desc}
              </li>
            ))}
          </ul>

          <h4 className="solutions-book__h">Verification Areas</h4>
          <ul className="solutions-book__list">
            {wf.verificationAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <p className="solutions-book__note">{wf.disclaimer}</p>
        </>
      ) : (
        <>
          <h4 className="solutions-book__h">Included Screening Scope</h4>
          <ul className="solutions-book__list">
            {item.canInclude.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </>
      )}

      <h4 className="solutions-book__h">Best Suited For</h4>
      <p className="solutions-book__para">{item.bestSuitedFor}</p>
    </>
  )
}

const SHELF_BOOKS = SOLUTIONS_DATA.map((item) => ({
  id: item.id,
  num: item.num,
  title: item.title,
  author: item.tagline,
  label: item.label,
  cloth: item.cloth,
  foil: item.foil,
  height: item.height,
  width: item.width,
  blurb: item.desc,
  content: buildBookContent(item),
}))

export default function Solutions() {
  const [externalBookId, setExternalBookId] = useState(null)

  useEffect(() => {
    const handleSelect = (e) => {
      if (e.detail) {
        setExternalBookId(e.detail)
      }
    }
    window.addEventListener('verixa-select-solution', handleSelect)
    return () => window.removeEventListener('verixa-select-solution', handleSelect)
  }, [])

  return (
    <section id="solutions" className="solutions section--dark">
      <div className="container">
        <motion.div
          className="solutions__header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="eyebrow eyebrow--on-dark">SOLUTIONS</div>
          <h2 className="solutions__title serif">
            How VERIXA Helps Organisations Manage Verification &amp; Screening Requirements
          </h2>
          <p className="solutions__subtitle">
            VERIXA provides structured, business-focused solutions across six core frameworks.
            Pull any volume from the shelf below to inspect its complete verification process.
          </p>
        </motion.div>

        <Bookshelf
          books={SHELF_BOOKS}
          series="VERIXA SOLUTIONS"
          externalBookId={externalBookId}
          onClearExternalBook={() => setExternalBookId(null)}
        />
      </div>
    </section>
  )
}
