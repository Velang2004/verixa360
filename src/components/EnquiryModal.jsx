import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Building,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { EASE, scaleReveal } from '../motion/variants'

const INITIAL_FORM = {
  name: '',
  mobile: '',
  email: '',
  company: '',
  requirements: '',
}

export default function EnquiryModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Listen for global open event
  useEffect(() => {
    const handleOpen = (e) => {
      setIsOpen(true)
      setIsSubmitted(false)
      setErrors({})
      if (e?.detail && typeof e.detail === 'object') {
        setFormData((prev) => ({ ...prev, ...e.detail }))
      }
    }

    window.addEventListener('verixa-open-enquiry', handleOpen)
    return () => window.removeEventListener('verixa-open-enquiry', handleOpen)
  }, [])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeModal()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const closeModal = () => {
    setIsOpen(false)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData(INITIAL_FORM)
      setErrors({})
    }, 300)
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'mobile') {
      // Only allow numbers
      const digitsOnly = value.replace(/\D/g, '')

      if (value !== '' && !/^\d*$/.test(value)) {
        setErrors((prev) => ({ ...prev, mobile: 'Only numeric digits (0-9) are allowed' }))
      } else if (digitsOnly.length > 10) {
        setErrors((prev) => ({ ...prev, mobile: 'Mobile number must be exactly 10 digits' }))
      } else if (digitsOnly.length > 0 && digitsOnly.length < 10) {
        setErrors((prev) => ({ ...prev, mobile: 'Mobile number must be exactly 10 digits' }))
      } else {
        setErrors((prev) => ({ ...prev, mobile: '' }))
      }

      setFormData((prev) => ({ ...prev, mobile: digitsOnly.slice(0, 10) }))
      return
    }

    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required'
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required'
    } else if (!/^\d{10}$/.test(formData.mobile.trim())) {
      newErrors.mobile = 'Mobile number must be exactly 10 digits'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.requirements.trim()) {
      newErrors.requirements = 'Please tell us about your verification requirements'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    // Simulate API dispatch to company inbox info@verixa.in
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 700)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="enquiry-modal__backdrop" onClick={closeModal}>
          <motion.div
            className="enquiry-modal__dialog"
            variants={scaleReveal}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
          >
            {/* Close button */}
            <button
              className="enquiry-modal__close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              /* ── Form View ── */
              <div className="enquiry-modal__body">
                <div className="enquiry-modal__head">
                  <span className="enquiry-modal__pill">
                    <Sparkles size={13} />
                    <span>Talk to Our Team</span>
                  </span>
                  <h3 id="enquiry-modal-title" className="enquiry-modal__title serif">
                    Start Your Verification Requirement
                  </h3>
                  <p className="enquiry-modal__subtitle">
                    Share your organisation's screening scope and requirements. Our background verification specialists will guide you through the process.
                  </p>
                </div>

                <form className="enquiry-modal__form" onSubmit={handleSubmit} noValidate>
                  {/* Row 1: Name & Mobile */}
                  <div className="enquiry-modal__row">
                    <div className="enquiry-modal__field">
                      <label htmlFor="enquiry-name">
                        Full Name <span className="enquiry-modal__req">*</span>
                      </label>
                      <div className="enquiry-modal__input-wrap">
                        <User size={16} className="enquiry-modal__input-icon" />
                        <input
                          id="enquiry-name"
                          name="name"
                          type="text"
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={handleChange}
                          className={errors.name ? 'has-error' : ''}
                        />
                      </div>
                      {errors.name && (
                        <span className="enquiry-modal__error">{errors.name}</span>
                      )}
                    </div>

                    <div className="enquiry-modal__field">
                      <div className="enquiry-modal__label-row">
                        <label htmlFor="enquiry-mobile">
                          Mobile Number <span className="enquiry-modal__req">*</span>
                        </label>
                        <span className={`enquiry-modal__char-count ${formData.mobile.length === 10 ? 'is-complete' : ''}`}>
                          {formData.mobile.length}/10 digits
                        </span>
                      </div>
                      <div className="enquiry-modal__input-wrap">
                        <Phone size={16} className="enquiry-modal__input-icon" />
                        <input
                          id="enquiry-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="numeric"
                          pattern="[0-9]{10}"
                          maxLength={10}
                          placeholder="10-digit mobile number"
                          value={formData.mobile}
                          onChange={handleChange}
                          onKeyDown={(e) => {
                            if (
                              formData.mobile.length >= 10 &&
                              !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key) &&
                              !e.ctrlKey &&
                              !e.metaKey
                            ) {
                              setErrors((prev) => ({ ...prev, mobile: 'Mobile number must be exactly 10 digits' }))
                            }
                          }}
                          className={errors.mobile ? 'has-error' : ''}
                        />
                      </div>
                      {errors.mobile && (
                        <span className="enquiry-modal__error">{errors.mobile}</span>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Email & Organisation */}
                  <div className="enquiry-modal__row">
                    <div className="enquiry-modal__field">
                      <label htmlFor="enquiry-email">
                        Work Email Address <span className="enquiry-modal__req">*</span>
                      </label>
                      <div className="enquiry-modal__input-wrap">
                        <Mail size={16} className="enquiry-modal__input-icon" />
                        <input
                          id="enquiry-email"
                          name="email"
                          type="email"
                          placeholder="name@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          className={errors.email ? 'has-error' : ''}
                        />
                      </div>
                      {errors.email && (
                        <span className="enquiry-modal__error">{errors.email}</span>
                      )}
                    </div>

                    <div className="enquiry-modal__field">
                      <label htmlFor="enquiry-company">
                        Organisation / Company Name
                      </label>
                      <div className="enquiry-modal__input-wrap">
                        <Building size={16} className="enquiry-modal__input-icon" />
                        <input
                          id="enquiry-company"
                          name="company"
                          type="text"
                          placeholder="e.g. Acme Technologies"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Requirements Description Box */}
                  <div className="enquiry-modal__field">
                    <label htmlFor="enquiry-requirements">
                      Verification Requirements &amp; Description <span className="enquiry-modal__req">*</span>
                    </label>
                    <div className="enquiry-modal__textarea-wrap">
                      <MessageSquare size={16} className="enquiry-modal__textarea-icon" />
                      <textarea
                        id="enquiry-requirements"
                        name="requirements"
                        rows={4}
                        placeholder="Tell us about the candidate volume, specific checks needed (employment, education, criminal, address, medical), or timeline requirements..."
                        value={formData.requirements}
                        onChange={handleChange}
                        className={errors.requirements ? 'has-error' : ''}
                      />
                    </div>
                    {errors.requirements && (
                      <span className="enquiry-modal__error">{errors.requirements}</span>
                    )}
                  </div>

                  {/* Footer / Submit */}
                  <div className="enquiry-modal__footer">
                    <div className="enquiry-modal__dispatch-hint">
                      <span className="enquiry-modal__dot" />
                      <span>Forwarded directly to VERIXA verification desk</span>
                    </div>

                    <button
                      type="submit"
                      className="enquiry-modal__submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span>Sending Enquiry...</span>
                      ) : (
                        <>
                          <span>Submit Requirement</span>
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* ── Success / Thank You Popup View ── */
              <div className="enquiry-modal__success">
                <div className="enquiry-modal__success-badge">
                  <CheckCircle2 size={46} strokeWidth={1.8} />
                </div>

                <h3 className="enquiry-modal__success-title serif">
                  Thank You for Visiting VERIXA
                </h3>

                <p className="enquiry-modal__success-msg">
                  We have received your verification requirements. Our screening specialists will review your requirements and get in touch with you soon.
                </p>

                <div className="enquiry-modal__success-card">
                  <div className="enquiry-modal__success-row">
                    <span>Contact Name:</span>
                    <strong>{formData.name}</strong>
                  </div>
                  <div className="enquiry-modal__success-row">
                    <span>Contact Email:</span>
                    <strong>{formData.email}</strong>
                  </div>
                  <div className="enquiry-modal__success-row">
                    <span>Mobile:</span>
                    <strong>{formData.mobile}</strong>
                  </div>
                  <div className="enquiry-modal__success-row">
                    <span>Dispatched To:</span>
                    <strong className="enquiry-modal__email-tag">info@verixa.in</strong>
                  </div>
                </div>

                <div className="enquiry-modal__success-actions">
                  <button
                    type="button"
                    className="enquiry-modal__done-btn"
                    onClick={closeModal}
                  >
                    <span>Done / Return to Site</span>
                  </button>

                  <a
                    href={`mailto:info@verixa.in?subject=Verification Requirement Inquiry - ${encodeURIComponent(formData.name)}&body=Hello Verixa Team,%0D%0A%0D%0AMy Name: ${encodeURIComponent(formData.name)}%0D%0AMobile: ${encodeURIComponent(formData.mobile)}%0D%0AEmail: ${encodeURIComponent(formData.email)}%0D%0ACompany: ${encodeURIComponent(formData.company)}%0D%0A%0D%0ARequirements:%0D%0A${encodeURIComponent(formData.requirements)}`}
                    className="enquiry-modal__mailto-link"
                  >
                    <Send size={14} />
                    <span>Send via Direct Email App</span>
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
