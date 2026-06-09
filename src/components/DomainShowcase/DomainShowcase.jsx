import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Stethoscope, Factory, Building2, Landmark, ShoppingBag, XCircle, CheckCircle2 } from 'lucide-react'
import styles from './DomainShowcase.module.css'

const domains = [
  {
    id: 'healthcare',
    tab: 'Healthcare',
    Icon: Stethoscope,
    challenge: 'Overseas patients, anxious families, and referral doctors cannot fly just to assess your facility before committing.',
    fix: 'We 360°-scan your entire hospital into a navigable virtual environment — every ward, theatre, and bay explorable from any device, anywhere on Earth.',
    stats: [{ n: '8K', l: 'Capture resolution' }, { n: '360°', l: 'Full facility scanned' }, { n: '0', l: 'App install needed' }],
    client: 'Aster Hospitals — Dubai, UAE',
    image: '/images/domain_healthcare.png',
    color: '#00B4D8',
    tech: 'Spatial 360° Capture · 8K/360°',
    headline: 'Let patients explore your hospital before they arrive.',
  },
  {
    id: 'manufacturing',
    tab: 'Manufacturing',
    Icon: Factory,
    challenge: 'International procurement teams, auditors, and engineering partners need to see your plant before signing — but will not fly for a pre-deal visit.',
    fix: 'We create a complete, walkable digital version of your production floor — every machine, line, and bay inspectable from a desk, without a single flight.',
    stats: [{ n: '<2mm', l: 'Scan accuracy' }, { n: '100%', l: 'Remote access' }, { n: '0', l: 'Site visits needed' }],
    client: 'Putzmeister — India',
    image: '/images/domain_manufacturing.png',
    color: '#F97316',
    tech: '3D Spatial Capture · Point Cloud · E57',
    headline: 'Let global buyers inspect your factory without flying.',
  },
  {
    id: 'realestate',
    tab: 'Real Estate',
    Icon: Building2,
    challenge: "NRI investors, overseas buyers, and remote decision-makers won't transfer funds for a space they haven't physically walked.",
    fix: 'We turn every property into an interactive digital tour — buyers inspect finishes, feel the scale, and commit without boarding a flight.',
    stats: [{ n: '4 min', l: 'Avg. tour duration' }, { n: '24/7', l: 'Tour availability' }, { n: 'Global', l: 'Buyer reach' }],
    client: 'Premium developers — India & UAE',
    image: '/images/domain_realestate.png',
    color: '#8B5CF6',
    tech: '8K 360° Capture · Interactive Hotspots',
    headline: 'Sell to buyers across the globe without a site visit.',
  },
  {
    id: 'public',
    tab: 'Public Sector',
    Icon: Landmark,
    challenge: 'Physical deterioration, inaccessible archives, and investor scepticism cost governments credibility and capital.',
    fix: 'We create city-scale digital environments — preserving heritage, showcasing free zones, and giving decision-makers spatial data they can actually use.',
    stats: [{ n: 'AR/VR', l: 'Mixed reality ready' }, { n: 'AI', l: 'Trip planning built-in' }, { n: '360°', l: 'Freezone showcase' }],
    client: 'RTA · Ministry of Investment — UAE',
    image: '/images/domain_publicsector.png',
    color: '#059669',
    tech: 'AR · AI · Digital Twin Engine',
    headline: 'Preserve heritage. Showcase cities. Attract investment.',
  },
  {
    id: 'showrooms',
    tab: 'Showrooms',
    Icon: ShoppingBag,
    challenge: 'Every evening, weekend, and public holiday your showroom is dark while buying intent is at its peak.',
    fix: 'We capture your full product range with interactive hotspots and pricing tags — every visitor browses at midnight if they want, then arrives ready to buy.',
    stats: [{ n: '24/7', l: 'Always open' }, { n: '↑ 3×', l: 'Lead quality' }, { n: 'Live', l: 'Product analytics' }],
    client: 'Faber Kitchen · Blue Star — India',
    image: '/images/domain_showrooms.png',
    color: '#FFAD00',
    tech: '360° Capture · Hotspot CMS',
    headline: 'Let customers browse your showroom anytime, anywhere.',
  },
]

const AUTO_MS = 6000

export default function DomainShowcase() {
  const [active, setActive] = useState(0)
  const touchX = useRef(null)
  const d = domains[active]

  const goTo = useCallback((idx) => setActive(idx), [])
  const next = useCallback(() => goTo((active + 1) % domains.length), [active, goTo])
  const prev = useCallback(() => goTo((active - 1 + domains.length) % domains.length), [active, goTo])

  // Always-running auto-scroll — never pauses
  useEffect(() => {
    const t = setInterval(next, AUTO_MS)
    return () => clearInterval(t)
  }, [next])

  return (
    <section
      className={styles.section}
      id="domain-showcase"
      aria-label="Industry showcase"
      onTouchStart={e => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={e => {
        if (!touchX.current) return
        const dx = touchX.current - e.changedTouches[0].clientX
        if (Math.abs(dx) > 50) dx > 0 ? next() : prev()
        touchX.current = null
      }}
    >
      {/* ── Main split panel — no extra strip ── */}
      <div className={styles.split}>

        {/* LEFT — domain photo */}
        <div className={styles.photoSide}>
          <AnimatePresence mode="sync">
            <motion.div
              key={`photo-${d.id}`}
              className={styles.photoWrap}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <img src={d.image} alt={d.tab} className={styles.photo} loading="lazy" decoding="async" />
              <div className={styles.photoOverlay} />
              {/* Domain name badge */}
              <div className={styles.domainBadge}>
                <d.Icon size={20} strokeWidth={1.4} style={{ color: d.color }} />
                <span style={{ color: d.color }}>{d.tab}</span>
              </div>
              {/* Client proof badge */}
              <div className={styles.clientBadge}>
                <span className={styles.clientDot} style={{ background: d.color }} />
                <span>{d.client}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT — content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`panel-${d.id}`}
            className={styles.panel}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Eyebrow — same pattern as every section on the site */}
            <p className={`t-label ${styles.eyebrow}`}>
              Industries we serve
            </p>

            {/* Headline — display font, light weight, matching t-lg */}
            <h2 className={styles.headline}>
              {d.headline}
            </h2>

            {/* Challenge */}
            <div className={styles.block}>
              <p className={`t-label ${styles.blockLabel}`}>
                <XCircle size={13} strokeWidth={2} style={{ color: '#EF4444', flexShrink: 0 }} />
                The challenge
              </p>
              <p className={`t-body ${styles.blockText}`}>{d.challenge}</p>
            </div>

            {/* Fix */}
            <div className={styles.block}>
              <p className={`t-label ${styles.blockLabel}`} style={{ color: d.color }}>
                <CheckCircle2 size={13} strokeWidth={2} style={{ color: d.color, flexShrink: 0 }} />
                How we fix it
              </p>
              <p className={`t-body ${styles.blockText}`}>{d.fix}</p>
            </div>

            {/* Stats */}
            <div className={styles.stats}>
              {d.stats.map((s, i) => (
                <div key={i} className={styles.stat}>
                  <span className={styles.statN} style={{ color: d.color }}>{s.n}</span>
                  <span className={`t-label ${styles.statL}`}>{s.l}</span>
                </div>
              ))}
            </div>

            {/* Footer: tech tag + dots + CTA */}
            <div className={styles.footer}>
              <div className={styles.footerLeft}>
                <span className={styles.tech}>{d.tech}</span>
                {/* Passive dots — position indicator */}
                <div className={styles.dots}>
                  {domains.map((dom, i) => (
                    <span
                      key={dom.id}
                      className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                      style={i === active ? { background: dom.color } : {}}
                    />
                  ))}
                </div>
              </div>
              <a href="#contact" className={styles.cta} style={{ '--tc': d.color }}>
                Get a quote <ArrowRight size={14} strokeWidth={2} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Progress bar */}
      <motion.div
        key={`prog-${active}`}
        className={styles.progress}
        style={{ background: d.color }}
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: AUTO_MS / 1000, ease: 'linear' }}
      />
    </section>
  )
}
