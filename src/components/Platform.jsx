import { useEffect, useRef, useState } from 'react'
import { motion as fmMotion } from 'framer-motion'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import {
  Activity,
  ChevronRight,
  Cpu,
  Download,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Lock,
  Sparkles,
} from 'lucide-react'
import { fadeUp, scaleReveal, viewport } from '../motion/variants'
import BackgroundMotion from './BackgroundMotion'

import imgDashboard from '../Assets/platform/01_client_dashboard_consolidated_verification_view.png'
import imgCaseMgmt from '../Assets/platform/02_case_management_workflow_infographic.png'
import imgDocuments from '../Assets/platform/03_secure_document_management.png'
import imgTracking from '../Assets/platform/04_status_tracking_progress_dashboard.png'
import imgReports from '../Assets/platform/05_report_downloads_verified_and_centralised_access.png'
import imgIntegrations from '../Assets/platform/06_integrations_workflow_infographic.png'

const CAPABILITIES = [
  {
    index: '01',
    icon: LayoutDashboard,
    title: 'Client Dashboard',
    desc: 'A centralised view of verification activities, cases, progress, and available reports.',
    tags: ['Consolidated View', 'Case Overview', 'Summary Metrics'],
    image: imgDashboard,
  },
  {
    index: '02',
    icon: FolderKanban,
    title: 'Case Management',
    desc: 'Manage candidate verification cases and monitor them throughout the verification lifecycle.',
    tags: ['Lifecycle Tracking', 'Batch Processing', 'Priority Queues'],
    image: imgCaseMgmt,
  },
  {
    index: '03',
    icon: FileText,
    title: 'Document Management',
    desc: 'Organise and manage documents associated with individual verification cases.',
    tags: ['Structured Uploads', 'Secure Files', 'Record Organisation'],
    image: imgDocuments,
  },
  {
    index: '04',
    icon: Activity,
    title: 'Status Tracking',
    desc: 'Monitor verification progress and identify completed, ongoing, and pending activities.',
    tags: ['Real-time Milestones', 'Pending Alerts', 'Clear Visibility'],
    image: imgTracking,
  },
  {
    index: '05',
    icon: Download,
    title: 'Report Downloads',
    desc: 'Access and download completed verification reports through the centralised workflow.',
    tags: ['Centralised Access', 'Verified Reports', 'Instant Retrieval'],
    image: imgReports,
  },
  {
    index: '06',
    icon: Cpu,
    title: 'Integrations',
    desc: 'Connect verification workflows with relevant organisational systems where applicable.',
    tags: ['HRMS Ready', 'System Connectivity', 'Automated Triggers'],
    image: imgIntegrations,
  },
]

const WORKFLOW_STEPS = [
  {
    step: '01',
    label: 'Case Intake',
    detail: 'Candidate details & verification requests submitted to the workflow.',
  },
  {
    step: '02',
    label: 'Document Sorting',
    detail: 'Structured collection and allocation of verified record files.',
  },
  {
    step: '03',
    label: 'Live Tracking',
    detail: 'Real-time visibility into completed, ongoing, and pending checks.',
  },
  {
    step: '04',
    label: 'Report Delivery',
    detail: 'Final verified background reports accessible in one workspace.',
  },
]

const PEEL_Y_DESKTOP = -740
const PEEL_Y_MOBILE = -520
const PEEL_RX = 15
const PEEK = 16
const REST_Y = [0, PEEK, PEEK * 2, PEEK * 3, PEEK * 4, PEEK * 5]
const REST_SCALE = [1, 0.965, 0.93, 0.895, 0.86, 0.825]
const WINDOWS = [
  { peel: [0.05, 0.21], isFinal: false },
  { peel: [0.22, 0.38], isFinal: false },
  { peel: [0.39, 0.55], isFinal: false },
  { peel: [0.56, 0.72], isFinal: false },
  { peel: [0.73, 0.89], isFinal: false },
  { peel: [0.89, 1.0], isFinal: true },
]

function PlatformStackCard({ card, index, progress, peelY, reduceMotion }) {
  const Icon = card.icon
  const { peel, isFinal } = WINDOWS[index]
  const restY = REST_Y[index]
  const restScale = REST_SCALE[index]
  const prevStart = index > 0 ? WINDOWS[index - 1].peel[0] : 0

  const wrapY = useTransform(
    progress,
    index === 0 ? [0, 1] : [0, prevStart, peel[0], 1],
    index === 0 ? [0, 0] : [restY, restY, 0, 0],
  )
  const wrapScale = useTransform(
    progress,
    index === 0 ? [0, 1] : [0, prevStart, peel[0], 1],
    index === 0 ? [1, 1] : [restScale, restScale, 1, 1],
  )
  const innerY = useTransform(
    progress,
    [0, peel[0], peel[1], 1],
    reduceMotion || isFinal ? [0, 0, 0, 0] : [0, 0, peelY, peelY],
  )
  const innerRx = useTransform(
    progress,
    [0, peel[0], peel[1], 1],
    reduceMotion || isFinal ? [0, 0, 0, 0] : [0, 0, PEEL_RX, PEEL_RX],
  )
  const innerOpacity = useTransform(
    progress,
    [0, Math.max(0, peel[1] - 0.05), peel[1], 1],
    reduceMotion || isFinal ? [1, 1, 1, 1] : [1, 1, 0, 0],
  )

  return (
    <div
      className="platform-stack__slot"
      style={{ zIndex: CAPABILITIES.length - index }}
    >
      <motion.div
        className="platform-stack__motion-wrap"
        style={{ y: wrapY, scale: wrapScale, transformOrigin: '50% 100%' }}
      >
        <motion.article
          className="platform-stack__card"
          style={{
            y: innerY,
            rotateX: innerRx,
            opacity: innerOpacity,
            transformPerspective: 500,
            transformOrigin: '50% 100%',
          }}
        >
          <img
            src={card.image}
            alt={`${card.title} — ${card.desc}`}
            draggable={false}
            className="platform-stack__img"
          />
        </motion.article>
      </motion.div>
    </div>
  )
}

export default function Platform() {
  const trackRef = useRef(null)
  const [peelY, setPeelY] = useState(PEEL_Y_DESKTOP)
  const reduceMotion = Boolean(useReducedMotion())
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const update = () => {
      setPeelY(window.innerWidth < 768 ? PEEL_Y_MOBILE : PEEL_Y_DESKTOP)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <section id="platform" className="platform section--dark">
      <BackgroundMotion variant="dark" centerFeature="waves" />
      <div className="container">
        {/* Section Header */}
        <fmMotion.div
          className="platform__header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="eyebrow eyebrow--on-dark">TECHNOLOGY / PLATFORM</div>
          <h2 className="platform__title serif">One Platform. Every Verification.</h2>
          <p className="platform__subtitle">
            A technology-enabled workflow that helps organisations submit verification cases,
            manage documents, monitor progress, and access reports through a centralised platform.
          </p>
          <div className="platform__tag-pill">
            <Sparkles size={13} className="platform__tag-icon" />
            <span>Structured, Technology-Enabled Workflow Architecture</span>
          </div>
        </fmMotion.div>

        {/* 6 Capabilities Interactive Stack Scroll Reveal */}
        {reduceMotion ? (
          <div className="platform-stack__reduced">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon
              return (
                <article key={cap.title} className="platform-stack__card platform-stack__card--static">
                  <img
                    src={cap.image}
                    alt={`${cap.title} — ${cap.desc}`}
                    className="platform-stack__img"
                  />
                </article>
              )
            })}
          </div>
        ) : (
          <div ref={trackRef} className="platform-stack__track">
            <div className="platform-stack__sticky">
              <div className="platform-stack__stage">
                {CAPABILITIES.map((cap, i) => (
                  <PlatformStackCard
                    key={cap.title}
                    card={cap}
                    index={i}
                    progress={scrollYProgress}
                    peelY={peelY}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Technology Workflow Preview Strip */}
        <fmMotion.div
          className="platform__workflow"
          variants={scaleReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="platform__workflow-head">
            <div>
              <span className="platform__workflow-eyebrow">WORKFLOW ARCHITECTURE</span>
              <h3 className="platform__workflow-title">
                Centralised Case Lifecycle Across Every Touchpoint
              </h3>
            </div>
            <span className="platform__workflow-badge">
              <Lock size={12} /> Secure &amp; Structured Flow
            </span>
          </div>

          <div className="platform__workflow-steps">
            {WORKFLOW_STEPS.map((ws, index) => (
              <div key={ws.step} className="platform__workflow-step">
                <div className="platform__workflow-step-num">{ws.step}</div>
                <h4 className="platform__workflow-step-label">{ws.label}</h4>
                <p className="platform__workflow-step-detail">{ws.detail}</p>
                {index < WORKFLOW_STEPS.length - 1 && (
                  <ChevronRight size={18} className="platform__workflow-step-arrow" />
                )}
              </div>
            ))}
          </div>
        </fmMotion.div>
      </div>
    </section>
  )
}
