import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import AnimatedCounter from './AnimatedCounter'
import { fadeUp, viewport } from '../motion/variants'
import BackgroundMotion from './BackgroundMotion'

const IMPACT_IMAGE = 'https://sspark.genspark.ai/i/2ZRc5iui1xt1IZtP?width=2560'

const STATS = [
  { value: 500, suffix: '+', decimals: 0, label: 'Happy Clients' },
  { value: 1, suffix: 'M+', decimals: 0, label: 'Verifications Completed' },
  { value: 99.5, suffix: '%', decimals: 1, label: 'Accuracy Rate' },
  { value: 10, suffix: '+', decimals: 0, label: 'Years of Experience' },
]

export default function Impact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="impact" className="impact" ref={ref}>
      <motion.div className="impact__bg" style={{ y }}>
        <img src={IMPACT_IMAGE} alt="Verixa Technologies team delivering verification services" loading="lazy" aria-hidden="true" />
      </motion.div>
      <div className="impact__overlay" aria-hidden="true" />
      <BackgroundMotion variant="dark" centerFeature="waves" />

      <div className="container impact__inner">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <p className="eyebrow eyebrow--on-dark">Our Impact</p>
          <h2 className="impact__title">
            Trusted by Businesses
            <br />
            Across Industries
          </h2>
        </motion.div>

        <div className="impact__stats">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="impact-stat"
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <div className="impact-stat__num">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>
              <div className="impact-stat__label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
