import { useEffect, useRef, useState } from 'react'
import { motion as fmMotion } from 'framer-motion'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import {
  ArrowRight,
  FileText,
  QrCode,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from 'lucide-react'
import { fadeUp, viewport, EASE } from '../motion/variants'
import BackgroundMotion from './BackgroundMotion'

const STEPS = [
  {
    icon: QrCode,
    title: 'Scan QR & Start Application',
    text: 'Begin your application with a simple QR scan.',
    tag: 'Initiation',
  },
  {
    icon: Smartphone,
    title: 'Mobile Verification',
    text: 'Verify your mobile number with OTP.',
    tag: 'Authentication',
  },
  {
    icon: FileText,
    title: 'Submit Details & Documents',
    text: 'Provide required information and documents.',
    tag: 'Ingestion',
  },
  {
    icon: ShieldCheck,
    title: 'Background Check',
    text: 'Our team completes verification checks.',
    tag: 'Screening',
  },
  {
    icon: UserCheck,
    title: 'Get Your Result',
    text: 'Receive your verification status.',
    tag: 'Verified ✓',
  },
]

const STEP_WINDOWS = [
  { enter: null, exit: [0.1, 0.24], isFirst: true, isFinal: false },
  { enter: [0.16, 0.28], exit: [0.36, 0.48], isFirst: false, isFinal: false },
  { enter: [0.4, 0.52], exit: [0.6, 0.72], isFirst: false, isFinal: false },
  { enter: [0.64, 0.76], exit: [0.82, 0.92], isFirst: false, isFinal: false },
  { enter: [0.84, 0.95], exit: null, isFirst: false, isFinal: true },
]

function ProcessStep({ icon: Icon, title, text, tag, index }) {
  const isFinal = index === STEPS.length - 1
  return (
    <fmMotion.div
      className={`process-step ${isFinal ? 'process-step--final' : ''}`}
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <span className="process-step__icon">
        <Icon size={23} strokeWidth={1.6} />
        <span className="process-step__num">{String(index + 1).padStart(2, '0')}</span>
        <span className="process-step__pulse" aria-hidden="true" />
      </span>
      {tag && (
        <span className={`process-step__tag ${isFinal ? 'process-step__tag--final' : ''}`}>
          {tag}
        </span>
      )}
      <h3>{title}</h3>
      <p>{text}</p>
    </fmMotion.div>
  )
}

function MobileScrollStep({ step, index, progress, reduceMotion }) {
  const { icon: Icon, title, text, tag } = step
  const { enter, exit, isFirst, isFinal } = STEP_WINDOWS[index]
  const stepNum = String(index + 1).padStart(2, '0')

  const inputRange =
    isFirst && exit
      ? [0, exit[0], exit[1], 1]
      : isFinal && enter
      ? [0, enter[0], enter[1], 1]
      : [0, enter[0], enter[1], exit[0], exit[1], 1]

  const yOutput =
    isFirst && exit
      ? [0, 0, -180, -180]
      : isFinal && enter
      ? [120, 120, 0, 0]
      : [120, 120, 0, 0, -180, -180]

  const scaleOutput =
    isFirst && exit
      ? [1, 1, 0.92, 0.92]
      : isFinal && enter
      ? [0.92, 0.92, 1, 1]
      : [0.92, 0.92, 1, 1, 0.92, 0.92]

  const rotateXOutput =
    isFirst && exit
      ? [0, 0, 15, 15]
      : isFinal && enter
      ? [-10, -10, 0, 0]
      : [-10, -10, 0, 0, 15, 15]

  const opacityOutput =
    isFirst && exit
      ? [1, 1, 0, 0]
      : isFinal && enter
      ? [0, 0, 1, 1]
      : [0, 0, 1, 1, 0, 0]

  const y = useTransform(
    progress,
    inputRange,
    reduceMotion ? inputRange.map(() => 0) : yOutput,
  )
  const scale = useTransform(
    progress,
    inputRange,
    reduceMotion ? inputRange.map(() => 1) : scaleOutput,
  )
  const rotateX = useTransform(
    progress,
    inputRange,
    reduceMotion ? inputRange.map(() => 0) : rotateXOutput,
  )
  const opacity = useTransform(progress, inputRange, opacityOutput)

  return (
    <div className="process-scroll__slot" style={{ zIndex: STEPS.length - index }}>
      <motion.div
        className={`process-step process-scroll__step ${
          isFinal ? 'process-step--final' : ''
        }`}
        style={{
          y,
          scale,
          rotateX,
          opacity,
          transformPerspective: 600,
          transformOrigin: '50% 60%',
        }}
      >
        <span className="process-step__icon">
          <Icon size={26} strokeWidth={1.6} />
          <span className="process-step__num">{stepNum}</span>
          <span className="process-step__pulse" aria-hidden="true" />
        </span>
        {tag && (
          <span
            className={`process-step__tag ${isFinal ? 'process-step__tag--final' : ''}`}
          >
            {tag}
          </span>
        )}
        <h3>{title}</h3>
        <p>{text}</p>

        <div className="process-scroll__dots" aria-hidden="true">
          {STEPS.map((s, dotIdx) => (
            <span
              key={s.title}
              className={`process-scroll__dot ${dotIdx === index ? 'is-current' : ''} ${
                isFinal && dotIdx === index ? 'is-final' : ''
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function MobileProcessScroll() {
  const trackRef = useRef(null)
  const reduceMotion = Boolean(useReducedMotion())
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  if (reduceMotion) {
    return (
      <div className="process-scroll__reduced">
        {STEPS.map((step, i) => (
          <ProcessStep key={step.title} index={i} {...step} />
        ))}
      </div>
    )
  }

  return (
    <div className="process-scroll">
      <div ref={trackRef} className="process-scroll__track">
        <div className="process-scroll__sticky">
          <div className="process-scroll__stage">
            {STEPS.map((step, i) => (
              <MobileScrollStep
                key={step.title}
                step={step}
                index={i}
                progress={scrollYProgress}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Process() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const onChange = (e) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="process"
      className="section section--light"
      style={{ background: 'var(--cream-2)' }}
    >
      <BackgroundMotion variant="light" centerFeature="beam" />
      <div className="container">
        <div className="process__head">
          <fmMotion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <p className="eyebrow">Our Process</p>
            <h2 className="section-title">How It Works</h2>
          </fmMotion.div>
          <fmMotion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <p className="lead">
              A simple, transparent and efficient process for background verification.
            </p>
            <button className="btn btn--outline-dark" onClick={() => goTo('services')}>
              View All Services <ArrowRight size={15} />
            </button>
          </fmMotion.div>
        </div>

        {/* Desktop: single-line 5-step horizontal layout */}
        {!isMobile && (
          <div className="process__steps">
            {STEPS.map((step, i) => (
              <div key={step.title} style={{ display: 'contents' }}>
                <ProcessStep index={i} {...step} />
                {i < STEPS.length - 1 && (
                  <fmMotion.span
                    className="process-connector"
                    aria-hidden="true"
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewport}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.35 + i * 0.14 }}
                  >
                    <ArrowRight size={17} />
                  </fmMotion.span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Mobile: cardless sticky scroll reveal showing next process step-by-step */}
        {isMobile && <MobileProcessScroll />}
      </div>
    </section>
  )
}
