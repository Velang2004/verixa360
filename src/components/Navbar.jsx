import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { SOLUTIONS_DATA } from './Solutions'
import SmoothSidebar from './SmoothSidebar'
import logoImg from '../Assets/logo-below.png'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'solutions', label: 'Solutions', hasDropdown: true },
  { id: 'platform', label: 'Platform' },
  { id: 'industries', label: 'Industries' },
  { id: 'process', label: 'Our Process' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownTimeoutRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the nav item of the section currently in view.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const goTo = (id) => {
    setDropdownOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSolutionSelect = (solutionId) => {
    setDropdownOpen(false)
    goTo('solutions')
    window.dispatchEvent(
      new CustomEvent('verixa-select-solution', { detail: solutionId }),
    )
  }

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current)
    setDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false)
    }, 180)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          aria-label="Verixa Technologies — Home"
          onClick={(e) => {
            e.preventDefault()
            goTo('home')
          }}
        >
          <img src={logoImg} alt="Verixa Technologies logo" style={{ width: '6rem' }} />
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {LINKS.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.id}
                  className="navbar__item-with-dropdown"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={`navbar__link-btn ${
                      active === link.id || dropdownOpen ? 'active' : ''
                    }`}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() => {
                      goTo('solutions')
                      setDropdownOpen((prev) => !prev)
                    }}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={14}
                      className={`navbar__dropdown-arrow ${
                        dropdownOpen ? 'is-rotated' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        className="navbar__dropdown"
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="navbar__dropdown-header">
                          <span className="navbar__dropdown-eyebrow">
                            Verification &amp; Screening
                          </span>
                          <span className="navbar__dropdown-count">
                            {SOLUTIONS_DATA.length} Solutions
                          </span>
                        </div>
                        <div className="navbar__dropdown-divider" />
                        <div className="navbar__dropdown-grid">
                          {SOLUTIONS_DATA.map((solution) => {
                            const Icon = solution.icon
                            return (
                              <button
                                key={solution.id}
                                className="navbar__dropdown-item"
                                onClick={() => handleSolutionSelect(solution.id)}
                              >
                                <div className="navbar__dropdown-icon">
                                  <Icon size={16} strokeWidth={1.7} />
                                </div>
                                <div className="navbar__dropdown-item-text">
                                  <span className="navbar__dropdown-item-title">
                                    {solution.title}
                                  </span>
                                  <span className="navbar__dropdown-item-desc">
                                    {solution.navSubtitle}
                                  </span>
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            }

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  goTo(link.id)
                }}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="navbar__actions">
          <SmoothSidebar activeSection={active} scrolled={scrolled} onNavigate={goTo} />
        </div>
      </div>
    </header>
  )
}
