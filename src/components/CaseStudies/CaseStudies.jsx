import { motion } from 'framer-motion'
import styles from './CaseStudies.module.css'

const cases = [
  {
    id: 'putzmeister',
    client: 'Putzmeister',
    domain: 'Manufacturing',
    country: 'India',
    color: '#F97316',
    headline: 'A factory floor the whole world can walk.',
    result: 'International procurement partners access the facility virtually — eliminating expensive stakeholder visits.',
    image: '/images/case_study_factory.png',
    tags: ['3D Digital Twin', 'Spatial Scan', 'Industrial'],
  },
  {
    id: 'aster',
    client: 'Aster Hospitals',
    domain: 'Healthcare',
    country: 'UAE & India',
    color: '#00B4D8',
    headline: 'A hospital tour transformed into a VR Metaverse.',
    result: 'Prospects walk the 360° facility together as virtual avatars, establishing trust before any physical travel.',
    image: '/images/case_study_hospital.png',
    tags: ['VR Metaverse', 'Avatar Collaboration', 'Healthcare'],
  },
  {
    id: 'realestate',
    client: 'Premium Developer',
    domain: 'Real Estate',
    country: 'India & UAE',
    color: '#8B5CF6',
    headline: 'Sell properties no one has visited yet.',
    result: 'Buyers arrive having fully toured the property virtually — significantly higher enquiry quality reported.',
    image: '/images/case_study_realestate.png',
    tags: ['Virtual Tour', 'Floor Plan Overlay', 'Property'],
  },
  {
    id: 'publicsector',
    client: 'Public Heritage',
    domain: 'Public Sector',
    country: 'India',
    color: '#059669',
    headline: 'Preserve national heritage for the world to see.',
    result: 'Permanent digital archive of heritage interiors, accessible globally regardless of physical condition.',
    image: '/images/case_study_publicsector.png',
    tags: ['Heritage Archive', 'Digital Preservation', 'Smart City'],
  },
  {
    id: 'faber',
    client: 'Faber Kitchen',
    domain: 'Showrooms',
    country: 'India',
    color: '#FFAD00',
    headline: 'Shop the showroom from your sofa.',
    result: 'Visitors who toured virtually arrived ready to purchase. Customer pre-qualification improved significantly.',
    image: '/images/case_study_kitchen.png',
    tags: ['Virtual Showroom', 'Product Hotspots', 'E-Commerce'],
  },
  {
    id: 'bluestar',
    client: 'Blue Star',
    domain: 'Showrooms',
    country: 'India',
    color: '#FFAD00',
    headline: 'An entire catalogue, inside one room.',
    result: 'Virtual visitors self-qualify online. Showroom staff report higher-intent walk-ins across all locations.',
    image: '/images/case_study_electronics.png',
    tags: ['Product Tags', 'Virtual Showroom', 'Retail'],
  },
]

function CaseCard({ c, index }) {
  return (
    <motion.article
      id={c.id}
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Holographic top bar in domain colour */}
      <div className={styles.cardBar} style={{ background: c.color }} />

      {/* Image */}
      <div className={styles.imgWrap}>
        <img src={c.image} alt={`${c.client} — ${c.domain}`} className={styles.img} loading="lazy" />
        {/* Domain pill */}
        <span className={styles.domainBadge} style={{ borderColor: `${c.color}55`, color: c.color }}>
          {c.domain}
        </span>
        {/* Country */}
        <span className={styles.countryTag}>{c.country}</span>
      </div>

      {/* Content */}
      <div className={styles.cardContent}>
        <span className={styles.clientLabel} style={{ color: c.color }}>{c.client}</span>
        <h3 className={styles.cardTitle}>{c.headline}</h3>
        <p className={styles.result}>{c.result}</p>

        <div className={styles.tags}>
          {c.tags.map(t => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function CaseStudies() {
  return (
    <section className={`section ${styles.section}`} id="case-studies">
      <div className="container">

        {/* ── Section header — 2-col matching About Us / TourDemo ── */}
        <div className={styles.header}>
          <motion.div
            className={styles.headerLeft}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="t-label section-label">Results</p>
            <h2 className={`t-lg ${styles.title}`}>
              Real clients.<br />
              <em className={styles.titleItalic}>Measurable results.</em>
            </h2>
          </motion.div>

          <motion.p
            className={`t-body ${styles.titleSub}`}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Not portfolio pieces — documented outcomes. Buyers who committed
            remotely. Procurement teams who signed without flying.
            Showrooms that close deals at midnight.
          </motion.p>
        </div>

        {/* ── 3-col equal grid ── */}
        <div className={styles.grid}>
          {cases.map((c, i) => <CaseCard key={c.id} c={c} index={i} />)}
        </div>

      </div>
    </section>
  )
}
