import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import styles from './Navbar.module.css'

const links = [
  { label: 'Services',   href: '#services-bridge'  },  // 2nd on page
  { label: 'Industries', href: '#domain-showcase'  },  // 5th on page
  { label: 'Work',       href: '#case-studies'     },  // 7th on page
  { label: 'Process',    href: '#process'          },  // 8th on page
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Single unified pill — logo mark inline on the left */}
      <motion.nav
        className={`${styles.pill} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Full Orbis logo — planet ring mark + ORBIS wordmark in one SVG */}
        <a href="#hero" className={styles.logo} onClick={e => go(e, '#hero')}>
          <img src="/images/orbis_logo_light.svg" alt="Orbis" className={styles.orbImg} />
        </a>

        <span className={styles.divider} />

        {/* Desktop links */}
        <ul className={styles.links}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className={styles.link} onClick={e => go(e, l.href)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.right}>
          {/* CTA hidden on mobile via CSS — desktop only */}
          <a
            href="#contact"
            className={`btn btn-holo ${styles.cta}`}
            onClick={e => go(e, '#contact')}
          >
            Start a Project →
          </a>
          <button
            className={styles.burger}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.drawer}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                className={styles.drawerLink}
                onClick={e => go(e, l.href)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
