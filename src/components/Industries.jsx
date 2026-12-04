import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Banknote,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  Factory,
  Headphones,
  Heart,
  Hotel,
  Laptop2,
  Rocket,
  ShoppingBag,
  Truck,
  UserCheck,
  Users,
} from 'lucide-react'
import { fadeUp, viewport } from '../motion/variants'

const INDUSTRIES = [
  { icon: Laptop2,     label: 'IT & Technology' },
  { icon: Rocket,      label: 'Startups' },
  { icon: Banknote,    label: 'Banking & Financial Services' },
  { icon: Heart,       label: 'Healthcare' },
  { icon: Headphones,  label: 'BPO & KPO' },
  { icon: Truck,       label: 'Logistics & Transportation' },
  { icon: Factory,     label: 'Manufacturing' },
  { icon: ShoppingBag, label: 'Retail & E-commerce' },
  { icon: BookOpen,    label: 'Education' },
  { icon: Hotel,       label: 'Hospitality' },
  { icon: Users,       label: 'Staffing & Recruitment' },
  { icon: Building2,   label: 'Corporate Organisations' },
  { icon: BadgeCheck,  label: 'Other Businesses' },
]

const KEY_USERS = [
  {
    icon: UserCheck,
    role: 'HR Teams',
    desc: 'Employee background screening and onboarding verification for every new hire.',
  },
  {
    icon: BriefcaseBusiness,
    role: 'Recruitment Teams',
    desc: 'Candidate verification before hiring to ensure only qualified, credible talent joins.',
  },
  {
    icon: Users,
    role: 'Staffing Companies',
    desc: 'Efficient verification management across multiple candidates and client organisations.',
  },
  {
    icon: ClipboardList,
    role: 'Compliance Teams',
    desc: 'Support for internal screening, documentation, and regulatory compliance requirements.',
  },
  {
    icon: BarChart3,
    role: 'Business Owners',
    desc: 'Make informed, confident hiring decisions backed by structured verification data.',
  },
]

export default function Industries() {
  return (
    <section id="industries" className="section section--dark industries">
      <div className="container">

        {/* ── Header ── */}
        <div className="industries__head">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <p className="eyebrow eyebrow--on-dark">Who Is It For?</p>
            <h2 className="section-title">Built for Every Industry,<br />Trusted Across Sectors</h2>
          </motion.div>
          <motion.p
            className="industries__sub"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            VERIXA's services are designed for any organisation that needs reliable
            background screening during hiring, onboarding, or workforce management.
          </motion.p>
        </div>

        {/* ── Industries pill grid ── */}
        <div className="industries__grid">
          {INDUSTRIES.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              className="industry-pill"
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <span className="industry-pill__icon">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <span>{label}</span>
            </motion.div>
          ))}
        </div>

        {/* ── Divider ── */}
        <motion.div
          className="industries__divider"
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        />

        {/* ── Key Users ── */}
        <motion.div
          className="industries__users-head"
          variants={fadeUp}
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <p className="eyebrow eyebrow--on-dark">Key Users</p>
          <h3 className="industries__users-title">Who Uses VERIXA?</h3>
        </motion.div>

        <div className="industries__users">
          {KEY_USERS.map(({ icon: Icon, role, desc }, i) => (
            <motion.div
              key={role}
              className="user-card"
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <span className="user-card__icon">
                <Icon size={20} strokeWidth={1.7} />
              </span>
              <strong className="user-card__role">{role}</strong>
              <p className="user-card__desc">{desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
