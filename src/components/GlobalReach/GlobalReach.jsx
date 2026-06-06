import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useCountUp } from '../../hooks/useCountUp'
import styles from './GlobalReach.module.css'

const stats = [
  { value: 50,  suffix: '+',  label: 'Projects Delivered' },
  { value: 6,   suffix: '+',  label: 'Industries Served' },
  { value: 2,   suffix: '',   label: 'Countries' },
  { value: 360, suffix: '°',  label: 'Degree Capture' },
]

const regions = [
  { name: 'India',              detail: 'Headquarters — comprehensive captures across manufacturing, real estate & showrooms' },
  { name: 'UAE',                detail: 'Government & Healthcare — RTA, Ministry of Investment, Aster Hospitals' },
]

function Stat({ s, isInView }) {
  const n = useCountUp(s.value, 2000, isInView)
  return (
    <div className={styles.stat}>
      <div className={styles.statNum}>
        <span className={`t-stat ${styles.n}`}>{n}</span>
        <span className={`t-stat ${styles.suffix}`}>{s.suffix}</span>
      </div>
      <p className={`t-label ${styles.statLabel}`}>{s.label}</p>
    </div>
  )
}

export default function GlobalReach() {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  return (
    <section className={`section ${styles.section}`} id="global-reach">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <p className="t-label section-label">Global Footprint</p>
          <div className={styles.headerRow}>
            <h2 className={`t-xl ${styles.title}`}>
              Based in India.<br />
              <em className={styles.italic}>Built for the world.</em>
            </h2>
            <p className={`t-body-lg ${styles.sub}`}>
              Our operations are focused across India and the UAE, partnering with healthcare systems,
              global manufacturers, luxury property developers, government bodies and leading retailers.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div ref={ref} className={styles.statsRow}>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Stat s={s} isInView={isInView} />
            </motion.div>
          ))}
        </div>

        {/* Regions */}
        <div className={styles.regionBlock}>
          <p className={`t-label ${styles.regionHead}`}>Where we operate</p>
          <div className={styles.regions}>
            {regions.map((r, i) => (
              <motion.div
                key={r.name}
                className={styles.region}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <span className={`t-label ${styles.regionNum}`}>0{i + 1}</span>
                <p className={styles.regionName}>{r.name}</p>
                <p className={`t-body-sm ${styles.regionDetail}`}>{r.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <div className={styles.ctaLeft}>
            <p className={`t-body-lg ${styles.ctaText}`}>
              Wherever your space is, we can capture it.
            </p>
            <p className={`t-body ${styles.ctaSub}`}>
              Contact us to discuss your location and project requirements.
            </p>
          </div>
          <div className={styles.ctaRight}>
            <a href="mailto:Info@gestureresearch.com" className={`btn btn-holo`}>
              Email us directly
            </a>
            <a
              href="#contact"
              className={`btn btn-ghost-l`}
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              Get a quote
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
