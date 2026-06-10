import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Stethoscope, Factory, Building2, Landmark, ShoppingBag } from 'lucide-react'
import styles from './DomainShowcase.module.css'

const domains = [
  {
    id: 'healthcare',
    label: 'Healthcare',
    Icon: Stethoscope,
    headline: 'Let patients explore your hospital before they arrive.',
    body: 'Overseas patients, anxious families, and referral doctors can walk every ward, theatre, and bay — from any device, anywhere on Earth.',
    features: ['8K capture resolution', 'Full facility scanned', 'Zero app install'],
    client: 'Aster Hospitals · Dubai, UAE',
    image: '/images/domain_healthcare.png',
    color: '#00B4D8',
    size: 'large',  // occupies 2 rows
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    Icon: Factory,
    headline: 'Let global buyers inspect your factory without flying.',
    body: 'Procurement teams and auditors inspect every machine and production line from a desk — no flights, no delays.',
    features: ['<2mm scan accuracy', '100% remote access', 'Point cloud export'],
    client: 'Putzmeister · India',
    image: '/images/domain_manufacturing.png',
    color: '#F97316',
    size: 'medium',
  },
  {
    id: 'realestate',
    label: 'Real Estate',
    Icon: Building2,
    headline: 'Sell to buyers across the globe without a site visit.',
    body: 'NRI investors and remote buyers inspect finishes, feel the scale, and commit — without boarding a flight.',
    features: ['4 min avg. tour duration', '24/7 availability', 'Global buyer reach'],
    client: 'Premium developers · India & UAE',
    image: '/images/domain_realestate.png',
    color: '#8B5CF6',
    size: 'medium',
  },
  {
    id: 'public',
    label: 'Public Sector',
    Icon: Landmark,
    headline: 'Preserve heritage. Showcase cities. Attract investment.',
    body: 'City-scale digital environments that preserve heritage and give decision-makers spatial data they can actually use.',
    features: ['AR/VR mixed reality', 'AI trip planning', 'Freezone showcase'],
    client: 'RTA · Ministry of Investment · UAE',
    image: '/images/domain_publicsector.png',
    color: '#059669',
    size: 'medium',
  },
  {
    id: 'showrooms',
    label: 'Showrooms',
    Icon: ShoppingBag,
    headline: 'Let customers browse your showroom anytime, anywhere.',
    body: 'Interactive hotspots and pricing tags — every visitor browses at midnight if they want, then arrives ready to buy.',
    features: ['24/7 always open', '3× lead quality', 'Live product analytics'],
    client: 'Faber Kitchen · Blue Star · India',
    image: '/images/domain_showrooms.png',
    color: '#FFAD00',
    size: 'medium',
  },
]

export default function DomainShowcase() {
  const [hovered, setHovered] = useState(null)

  return (
    <section className={styles.section} id="domain-showcase" aria-label="Industries we serve">

      {/* Section header */}
      <div className={styles.header}>
        <p className="t-label section-label">Industries we serve</p>
        <h2 className={styles.title}>
          Every industry.<br />
          <em className={styles.titleItalic}>One platform.</em>
        </h2>
        <p className={styles.subtitle}>
          From hospital wards to factory floors — we turn any physical space into an immersive digital environment, delivered in days.
        </p>
      </div>

      {/* 5 equal vertical tiles in one row */}
      <div className={styles.bento}>
        <DomainTile domain={domains[0]} className={styles.tileCol} hovered={hovered} setHovered={setHovered} />
        <DomainTile domain={domains[1]} className={styles.tileCol} hovered={hovered} setHovered={setHovered} />
        <DomainTile domain={domains[2]} className={styles.tileCol} hovered={hovered} setHovered={setHovered} />
        <DomainTile domain={domains[3]} className={styles.tileCol} hovered={hovered} setHovered={setHovered} />
        <DomainTile domain={domains[4]} className={styles.tileCol} hovered={hovered} setHovered={setHovered} />
      </div>
    </section>
  )
}

function DomainTile({ domain, className, hovered, setHovered }) {
  const isHovered = hovered === domain.id

  return (
    <motion.div
      className={`${styles.tile} ${className}`}
      onMouseEnter={() => setHovered(domain.id)}
      onMouseLeave={() => setHovered(null)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background photo */}
      <div
        className={styles.tileBg}
        style={{ backgroundImage: `url(${domain.image})` }}
      />

      {/* Gradient overlay — always dark at bottom, lightens on hover */}
      <div
        className={styles.tileOverlay}
        style={{ '--tc': domain.color }}
      />

      {/* Content */}
      <div className={styles.tileContent}>

        {/* Bottom content — badge + headline + features + meta */}
        <div className={styles.tileBottom}>
          {/* Domain badge — above headline */}
          <div className={styles.tileBadge} style={{ '--tc': domain.color }}>
            <domain.Icon size={14} strokeWidth={1.6} />
            <span>{domain.label}</span>
          </div>

          <h3 className={styles.tileHeadline}>{domain.headline}</h3>

          {/* Features — show on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                className={styles.tileFeatures}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
              >
                {domain.features.map((f) => (
                  <span
                    key={f}
                    className={styles.tileFeature}
                    style={{ '--tc': domain.color }}
                  >
                    {f}
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Client proof + CTA row */}
          <div className={styles.tileMeta}>
            <span className={styles.tileClient}>
              <span className={styles.tileClientDot} style={{ background: domain.color }} />
              {domain.client}
            </span>
            <div className={styles.tileCta} style={{ '--tc': domain.color }} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
