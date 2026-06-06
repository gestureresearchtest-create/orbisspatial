import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Stethoscope, Factory, Building2, Landmark, ShoppingBag } from 'lucide-react'
import styles from './DomainShowcase.module.css'

const domains = [
  {
    id: 'healthcare',
    tab: 'Healthcare',
    abbr: 'HC',
    Icon: Stethoscope,
    eyebrow: 'The problem: patients choose before they visit',
    headline: ['Your patients decide', 'without ever', 'walking your halls.'],
    body: 'Overseas referrals, anxious patients, and remote decision-makers cannot fly just to assess your facility. We 360°-scan your entire hospital and deliver a navigable virtual environment — so they walk every ward, theatre, and ward before committing.',
    stats: [{ n: '8K', l: 'Capture resolution' }, { n: '360°', l: 'Full facility scanned' }, { n: '0', l: 'App install needed' }],
    client: 'Aster Hospitals — Dubai, UAE',
    image: '/images/domain_healthcare.png',
    color: '#00B4D8',
    scanId: 'OSC-HC-0041',
    tech: 'Spatial 360° Capture · 8K/360°',
  },
  {
    id: 'manufacturing',
    tab: 'Manufacturing',
    abbr: 'MFG',
    Icon: Factory,
    eyebrow: "The problem: buyers won't commit without seeing the floor",
    headline: ['Your best buyers', 'won\'t fly just', 'to inspect you.'],
    body: 'International procurement teams, auditors, and engineering partners need to see your plant before signing. We create a complete, walkable digital version of your production floor — so they inspect every machine, line, and bay from their desk, without a single flight.',
    stats: [{ n: '<2mm', l: 'Scan accuracy' }, { n: '100%', l: 'Remote access' }, { n: '0', l: 'Site visits needed' }],
    client: 'Putzmeister — India',
    image: '/images/domain_manufacturing.png',
    color: '#F97316',
    scanId: 'OSC-MF-0019',
    tech: '3D Spatial Capture · Point Cloud · E57',
  },
  {
    id: 'realestate',
    tab: 'Real Estate',
    abbr: 'RE',
    Icon: Building2,
    eyebrow: "The problem: overseas investors won't commit unseen",
    headline: ['Your best buyers', 'are in cities you', 'cannot reach.'],
    body: "NRI investors, overseas buyers, and remote decision-makers won't transfer funds for a space they haven't walked. We turn every property into an interactive digital tour — they inspect finishes, feel the scale, and commit, without boarding a flight.",
    stats: [{ n: '4 min', l: 'Avg. tour duration' }, { n: '24/7', l: 'Tour availability' }, { n: 'Global', l: 'Buyer reach' }],
    client: 'Premium developers — India & UAE',
    image: '/images/domain_realestate.png',
    color: '#8B5CF6',
    scanId: 'OSC-RE-0073',
    tech: '8K 360° Capture · Interactive Hotspots',
  },
  {
    id: 'public',
    tab: 'Public Sector',
    abbr: 'GOV',
    Icon: Landmark,
    eyebrow: 'The problem: governance decisions lack spatial data',
    headline: ['Heritage crumbles.', 'Investors need proof.', 'Data is missing.'],
    body: 'Physical deterioration, inaccessible archives, and investor scepticism cost governments credibility and capital. We create city-scale digital environments — preserving heritage, showcasing free zones, and equipping decision-makers with spatial data they can actually use.',
    stats: [{ n: 'AR/VR', l: 'Mixed reality ready' }, { n: 'AI', l: 'Trip planning built-in' }, { n: '360°', l: 'Freezone showcase' }],
    client: 'RTA · Ministry of Investment — UAE',
    image: '/images/domain_publicsector.png',
    color: '#059669',
    scanId: 'OSC-PS-0008',
    tech: 'AR · AI · Digital Twin Engine',
  },
  {
    id: 'showrooms',
    tab: 'Showrooms',
    abbr: 'SHOW',
    Icon: ShoppingBag,
    eyebrow: 'The problem: your showroom closes at 8pm',
    headline: ['Your competitors', 'sell while you', 'are closed.'],
    body: 'Every evening, weekend, and public holiday your showroom is dark while buying intent is at its peak. We capture your full product range with interactive hotspots and pricing tags — every visitor browses at midnight if they want, then arrives ready to buy.',
    stats: [{ n: '24/7', l: 'Always open' }, { n: '↑ 3×', l: 'Lead quality' }, { n: 'Live', l: 'Product analytics' }],
    client: 'Faber Kitchen · Blue Star — India',
    image: '/images/domain_showrooms.png',
    color: '#FFAD00',
    scanId: 'OSC-SR-0055',
    tech: '360° Capture · Hotspot CMS',
  },
]

const AUTO_MS = 5500

export default function DomainShowcase() {
  const [active, setActive]   = useState(0)
  const [dir, setDir]         = useState(1)
  const [paused, setPaused]   = useState(false)
  const touchX                = useRef(null)
  const d                     = domains[active]

  const goTo = useCallback((idx, direction) => {
    setDir(direction)
    setActive(idx)
  }, [])

  const next = useCallback(() => goTo((active + 1) % domains.length,  1), [active, goTo])
  const prev = useCallback(() => goTo((active - 1 + domains.length) % domains.length, -1), [active, goTo])

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, AUTO_MS)
    return () => clearInterval(t)
  }, [paused, next])

  const slide = {
    enter:  () => ({ opacity: 0, y: 24 }),
    center: { opacity: 1, y: 0 },
    exit:   () => ({ opacity: 0, y: -16 }),
  }

  return (
    <section
      className={styles.section}
      id="domain-showcase"
      aria-label="Industry showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; setPaused(true) }}
      onTouchEnd={e => {
        if (!touchX.current) return
        const dx = touchX.current - e.changedTouches[0].clientX
        if (Math.abs(dx) > 50) dx > 0 ? next() : prev()
        touchX.current = null
        setPaused(false)
      }}
    >
      {/* ── Full-bleed background image ── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${d.id}`}
          className={styles.bg}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <img src={d.image} alt={d.tab} className={styles.bgImg} loading="lazy" decoding="async" />
          <div className={styles.vignette} />
          <div className={styles.bottomGrad} />
          <div className={styles.sideGrad} />
          {/* Scan grid overlay — signals this is a captured space */}
          <div className={styles.scanGrid} aria-hidden="true" />
        </motion.div>
      </AnimatePresence>


      {/* ── Main content — frosted glass panel ── */}
      <div className={styles.stage}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={`content-${d.id}`}
            className={styles.glassPanel}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Eyebrow */}
            <p className={styles.eyebrow} style={{ color: d.color }}>
              <d.Icon size={12} strokeWidth={1.5} style={{ display:'inline', marginRight: 7, verticalAlign:'middle' }} />
              {d.eyebrow}
            </p>

            {/* Headline — h2, not h1 (h1 already in Hero) */}
            <h2 className={styles.headline}>
              {d.headline.map((line, i) => (
                <span key={i} className={styles.hLine}>{line}</span>
              ))}
            </h2>

            {/* Body */}
            <p className={styles.body}>{d.body}</p>

            {/* Stats row */}
            <div className={styles.statsRow}>
              {d.stats.map((s, i) => (
                <div key={i} className={styles.statItem}>
                  <span className={styles.statN} style={{ color: d.color }}>{s.n}</span>
                  <span className={styles.statL}>{s.l}</span>
                </div>
              ))}
            </div>

            {/* Client */}
            <div className={styles.clientLine}>
              <span className={styles.clientDot} style={{ background: d.color }} />
              <span className={styles.clientName}>{d.client}</span>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Bottom tab nav ── */}
      <div className={styles.navBar}>
        <div className={styles.tabs}>
          {domains.map((dom, i) => (
            <button
              key={dom.id}
              className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
              style={{ '--tc': dom.color }}
              onClick={() => goTo(i, i > active ? 1 : -1)}
            >
              <dom.Icon size={18} strokeWidth={1.5} className={styles.tabIcon} />
              <span className={styles.tabLabel}>{dom.tab}</span>
              <span className={styles.tabLabelShort}>{dom.abbr}</span>
              {i === active && (
                <motion.div
                  className={styles.tabBar}
                  style={{ background: dom.color }}
                  layoutId="tab-bar"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </button>
          ))}
        </div>
        <motion.div
          key={`prog-${active}`}
          className={styles.progress}
          style={{ background: d.color }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: AUTO_MS / 1000, ease: 'linear' }}
        />
      </div>
    </section>
  )
}
