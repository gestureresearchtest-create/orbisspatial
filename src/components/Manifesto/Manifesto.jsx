import { motion } from 'framer-motion'
import styles from './Manifesto.module.css'

export default function Manifesto() {
  return (
    <section className={`s-section-lg ${styles.section}`} id="manifesto">
      <div className="container">
        <div className={styles.inner}>
          <motion.p
            className={`label section-eyebrow ${styles.eyebrow}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Our Belief
          </motion.p>

          <div className={styles.layout}>
            <motion.h2
              className={`display-2 ${styles.statement}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              The world is full of incredible spaces.{' '}
              <em className={styles.accent}>Most people will never see them.</em>
            </motion.h2>

            <motion.div
              className={styles.right}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <p className={`body-lg ${styles.body}`}>
                A factory floor in India. A hospital ward in Dubai. A showroom in Abu Dhabi.
                These spaces hold decisions, relationships, and commerce — but distance keeps
                people away.
              </p>
              <p className={`body-lg ${styles.body}`}>
                We close that distance. We capture reality and make it traversable — for anyone,
                on any device, from anywhere on Earth.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
