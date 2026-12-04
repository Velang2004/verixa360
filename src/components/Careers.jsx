import { motion } from 'framer-motion'
import { ArrowRight, HeartHandshake, LineChart, Target } from 'lucide-react'
import { fadeUp, scaleReveal, viewport } from '../motion/variants'

const CAREERS_IMAGE = 'https://sspark.genspark.ai/i/qrcGilgNMIheKZTK?width=2560'

const BENEFITS = [
  {
    icon: LineChart,
    title: 'Learning & Growth',
    text: 'Build your skills with real-world exposure.',
  },
  {
    icon: HeartHandshake,
    title: 'Supportive Culture',
    text: 'Work with a team that values you.',
  },
  {
    icon: Target,
    title: 'Meaningful Impact',
    text: 'Help create safer workplaces worldwide.',
  },
]

export default function Careers() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="careers" className="section section--light">
      <div className="container">
        <div className="careers__grid">
          <motion.div
            className="careers__image" 
            variants={scaleReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport} 
          >
            <img src={CAREERS_IMAGE} alt="Verixa Technologies modern office lounge" loading="lazy" />
          </motion.div>

          <div>
            <motion.p
              className="eyebrow"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              Why Choose Us
            </motion.p>
            <motion.h2
              className="section-title"
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              A Great Place to Build
              <br />
              Your Career
            </motion.h2>
            <motion.p
              className="careers__body"
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              At Verixa, we value people, ideas and impact. We foster a culture of
              collaboration, continuous learning and growth.
            </motion.p>

            <motion.div
              className="careers__benefits"
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <div className="careers-benefit" key={title}>
                  <span className="careers-benefit__icon">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <button className="btn btn--outline-dark" onClick={() => goTo('cta')}>
                Explore Careers <ArrowRight size={15} />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
