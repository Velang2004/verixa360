/* eslint-disable */
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { HugeiconsIcon } from '@hugeicons/react'
import useMeasure from 'react-use-measure'
import {
  Building03Icon,
  Cancel01Icon,
  DashboardSquare01Icon,
  Home01Icon,
  InformationCircleIcon,
  Layers01Icon,
  Mail01Icon,
  Message01Icon,
  MoreHorizontalCircle01Icon,
  Shield01Icon,
  WorkflowSquare06Icon,
} from '@hugeicons/core-free-icons'

const MENU_ITEMS = [
  { id: 'home', label: 'Home', icon: Home01Icon },
  { id: 'about', label: 'About Us', icon: InformationCircleIcon },
  { id: 'services', label: 'Services', icon: Shield01Icon },
  { id: 'solutions', label: 'Solutions', icon: Layers01Icon },
  { id: 'platform', label: 'Platform', icon: DashboardSquare01Icon },
  { id: 'industries', label: 'Industries', icon: Building03Icon },
  { id: 'process', label: 'Our Process', icon: WorkflowSquare06Icon },
  { id: 'contact', label: 'Contact', icon: Mail01Icon },
  { id: 'divider', label: '', icon: null },
  { id: 'enquire', label: 'Enquire Now', icon: Message01Icon, isAction: true },
]

const easeOutQuint = [0.23, 1, 0.32, 1]

export default function SmoothSidebar({ activeSection = 'home', scrolled = false, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeItem, setActiveItem] = useState(activeSection)
  const [hoveredItem, setHoveredItem] = useState(null)
  const [viewportSize, setViewportSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  }))
  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const [contentRef, contentBounds] = useMeasure()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setActiveItem(activeSection)
  }, [activeSection])

  useEffect(() => {
    const handleResize = () => {
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('touchstart', handleClickOutside, { passive: true })
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const closedSize = 42
  const isMobile = viewportSize.width <= 1080
  const openWidth = isMobile
    ? Math.min(264, Math.max(210, viewportSize.width - 32))
    : 248
  const maxOpenHeight = Math.max(240, viewportSize.height - (isMobile ? 84 : 96))
  const measuredHeight = Math.max(closedSize, Math.ceil(contentBounds.height))
  const openHeight = Math.min(measuredHeight, maxOpenHeight)

  const handleSelect = (item) => {
    setActiveItem(item.id)
    setIsOpen(false)
    if (item.isAction) {
      window.dispatchEvent(new CustomEvent('verixa-open-enquiry'))
      return
    }
    if (onNavigate) {
      onNavigate(item.id)
    } else {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div ref={containerRef} className="smooth-sidebar">
      <motion.div
        layout={!shouldReduceMotion}
        initial={false}
        animate={{
          width: isOpen ? openWidth : closedSize,
          height: isOpen ? openHeight : closedSize,
          borderRadius: isOpen ? 14 : 12,
        }}
        transition={
          shouldReduceMotion
            ? { duration: 0.01 }
            : {
                type: 'spring',
                damping: 34,
                stiffness: 380,
                mass: 0.8,
              }
        }
        className={`smooth-sidebar__shell ${scrolled ? 'is-scrolled' : ''} ${
          isOpen ? 'is-open' : ''
        }`}
      >
        {/* Closed Trigger */}
        <motion.button
          ref={triggerRef}
          type="button"
          className="smooth-sidebar__trigger"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="smooth-sidebar-menu"
          onClick={() => setIsOpen(true)}
          initial={false}
          animate={{
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0.8 : 1,
          }}
          transition={{ duration: 0.15 }}
          style={{
            pointerEvents: isOpen ? 'none' : 'auto',
          }}
          tabIndex={isOpen ? -1 : 0}
        >
          <HugeiconsIcon
            icon={MoreHorizontalCircle01Icon}
            size={22}
            strokeWidth={1.8}
            className="smooth-sidebar__trigger-icon"
          />
        </motion.button>

        {/* Menu Content - visible when open */}
        <div
          id="smooth-sidebar-menu"
          ref={contentRef}
          className="smooth-sidebar__content-wrap"
          style={{ maxHeight: maxOpenHeight }}
          aria-hidden={!isOpen}
        >
          <motion.div
            layout={!shouldReduceMotion}
            initial={false}
            animate={{
              opacity: isOpen ? 1 : 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.2,
              delay: isOpen && !shouldReduceMotion ? 0.08 : 0,
            }}
            className="smooth-sidebar__content"
            style={{
              pointerEvents: isOpen ? 'auto' : 'none',
            }}
          >
            <div className="smooth-sidebar__head">
              <span className="smooth-sidebar__head-label">Navigation</span>
              <button
                type="button"
                className="smooth-sidebar__close-btn"
                aria-label="Close navigation menu"
                onClick={() => {
                  setIsOpen(false)
                  triggerRef.current?.focus()
                }}
                tabIndex={isOpen ? 0 : -1}
              >
                <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
              </button>
            </div>

            <ul className="smooth-sidebar__list" role="menu" aria-label="Site sections">
              {MENU_ITEMS.map((item, index) => {
                if (item.id === 'divider') {
                  return (
                    <motion.hr
                      key={item.id}
                      initial={false}
                      animate={{ opacity: isOpen ? 1 : 0 }}
                      transition={{
                        delay: isOpen && !shouldReduceMotion ? 0.12 + index * 0.015 : 0,
                      }}
                      className="smooth-sidebar__divider"
                    />
                  )
                }

                const isActive = activeItem === item.id
                const isAction = Boolean(item.isAction)
                const showIndicator = hoveredItem ? hoveredItem === item.id : isActive
                const itemDuration = isAction ? 0.12 : 0.15
                const itemDelay = isOpen && !shouldReduceMotion ? 0.06 + index * 0.02 : 0

                return (
                  <motion.li
                    key={item.id}
                    role="none"
                    initial={false}
                    animate={{
                      opacity: isOpen ? 1 : 0,
                      x: isOpen ? 0 : 8,
                    }}
                    transition={{
                      delay: itemDelay,
                      duration: shouldReduceMotion ? 0.01 : itemDuration,
                      ease: easeOutQuint,
                    }}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="smooth-sidebar__li"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => handleSelect(item)}
                      className={`smooth-sidebar__item ${
                        isAction && showIndicator
                          ? 'is-action-active'
                          : isActive
                          ? 'is-active'
                          : isAction
                          ? 'is-action'
                          : ''
                      }`}
                    >
                      {showIndicator && (
                        <motion.div
                          layoutId="smoothSidebarActiveIndicator"
                          className={`smooth-sidebar__active-bg ${
                            isAction ? 'is-action' : ''
                          }`}
                          transition={{
                            type: 'spring',
                            damping: 30,
                            stiffness: 520,
                            mass: 0.8,
                          }}
                        />
                      )}
                      {showIndicator && (
                        <motion.div
                          layoutId="smoothSidebarLeftBar"
                          className={`smooth-sidebar__left-bar ${
                            isAction ? 'is-action' : ''
                          }`}
                          transition={{
                            type: 'spring',
                            damping: 30,
                            stiffness: 520,
                            mass: 0.8,
                          }}
                        />
                      )}
                      <HugeiconsIcon
                        icon={item.icon}
                        size={18}
                        strokeWidth={1.8}
                        className="smooth-sidebar__item-icon"
                      />
                      <span className="smooth-sidebar__item-label">{item.label}</span>
                    </button>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
