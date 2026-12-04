import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

import logoImg from '../Assets/logo-below.png'

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Our Process' },
  { id: 'industries', label: 'Industries' },
  { id: 'contact', label: 'Contact' },
]

const SOCIAL = [
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Facebook, label: 'Facebook' },
  { icon: Instagram, label: 'Instagram' },
]

export default function Footer() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className='brand-container' style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <img src={logoImg} alt="Verixa Technologies logo" style={{ width: '6rem' }} />
            <p style={{ color: '#6d543dff', textAlign: 'center', fontSize: '11px' ,opacity: '0.7',letterSpacing: '0.15rem', position:'relative',left:'25px',bottom:'20px'}}>Technology</p>
            <p style={{ color: '#725941ff', textAlign: 'center' , fontSize: '9px' ,opacity: '0.7',letterSpacing: '0.15rem', position:'relative',left:'35px',bottom:'30px'}}>People | Process | A Safer Tommorow</p>
          </div>  
          <nav className="footer__nav" aria-label="Footer">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  goTo(item.id)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Verixa Technologies. All rights reserved.
          </p>
          <div className="footer__social">
            {SOCIAL.map(({ icon: Icon, label }) => (
              <a key={label} href="#" aria-label={label} onClick={(e) => e.preventDefault()}>
                <Icon size={15} strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
