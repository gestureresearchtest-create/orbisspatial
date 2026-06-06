import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import styles from './ManifestoStrip.module.css'

const stats = [
  { n: '50+',        l: 'Projects delivered' },
  { n: 'India & UAE', l: 'Active operations' },
  { n: '5',          l: 'Industry domains' },
  { n: '360°',       l: 'Spatial coverage' },
]

export default function ManifestoStrip() {
  return (
    <div className={styles.strip} id="manifesto">
      <div className={styles.inner}>

        {/* Left — statement */}
        <motion.div
          className={styles.statement}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.line}>We turn any physical space</span>
          <span className={styles.lineAccent}>into an immersive digital world.</span>
        </motion.div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Right — stats */}
        <div className={styles.stats}>
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              className={styles.stat}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className={styles.statN}>{s.n}</span>
              <span className={styles.statL}>{s.l}</span>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Animated teal scan line */}
      <motion.div
        className={styles.scanLine}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      />
    </div>
  )
}
