import { motion } from 'framer-motion'
import { Building2, FileText, Globe, MapPin } from 'lucide-react'
import { fadeUp, viewport } from '../motion/variants'

const DETAILS = [
  {
    icon: Globe,
    title: 'Operational Network',
    lines: ['Delhi NCR · Pan India'],
  },
  {
    icon: Building2 ,
    title: 'Registered Office',
    lines: [
      'No. 92, Kalena Agrahara, Phase 1,',
      'BN Communication, Classical Orchids Layout,',
      'Bangalore, Karnataka 560076, India',
    ],
  },
  {
    icon: FileText,
    title: 'GSTIN',
    lines: ['29AHXPM9539J1Z5'],
  },
]

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <span className="contact__line contact__line--top" aria-hidden="true" />

      <div className="container contact__inner">
        {/* Header */}
        <motion.div
          className="contact__header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="eyebrow">
            <span className="eyebrow__line" />
            <span style={{ color: '#80671dff' }}>Get in Touch</span>
          </div>
          <h2 className="contact__heading">
            Contact <em style={{ color: '#c38f2eff' }}>Verixa</em>
          </h2>
          <p className="contact__sub">
            Reach out to us for partnerships, inquiries, or to learn more about
            our verification services across India.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="contact__grid">
          {DETAILS.map(({ icon: Icon, title, lines }, i) => (
            <motion.div
              key={title}
              className="contact-card"
              variants={fadeUp}
              custom={i + 1}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <div className="contact-card__icon">
                <Icon size={22} strokeWidth={1.6} color='rgb(192, 141, 4)' />
              </div>
              <h3 className="contact-card__title">{title}</h3>
              <address className="contact-card__address">
                {lines.map((line, j) => (
                  <span key={j}>{line}</span>
                ))}
              </address>
            </motion.div>
          ))}
        </div>

        {/* Email strip */}
        <motion.div
          className="contact__email-strip"
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <MapPin size={16} strokeWidth={1.8} className="contact__pin-icon" />
          <p>
            Serving clients across{' '}
            <strong>Delhi NCR, Bangalore &amp; Pan India</strong> — reach us at{' '}
            <a href="mailto:info@verixa.in" className="contact__email-link">
              info@verixa.in
            </a>
          </p>
        </motion.div>
      </div>

      <span className="contact__line contact__line--bottom" aria-hidden="true" />
    </section>
  )
}
