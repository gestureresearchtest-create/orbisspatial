import { motion } from 'framer-motion'
import { services } from '../Hero/Hero'
import styles from './ServicesBridge.module.css'

export default function ServicesBridge() {
  return (
    <div className={styles.bridge} id="services-bridge">
      {services.map((s, i) => (
        <motion.div
          key={s.num}
          className={styles.card}
          style={{ '--s-color': s.color, '--s-grad': s.gradient }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -6, transition: { duration: 0.25 } }}
        >
          {/* Colour top bar */}
          <div className={styles.topBar} />

          {/* ── Icon pin — half outside card top edge, centred ── */}
          <div className={styles.iconPin}>
            <s.Icon size={20} strokeWidth={1.5} style={{ color: s.color }} />
          </div>

          {/* Number — top-right */}
          <span className={styles.num}>{s.num}</span>

          {/* Title */}
          <h3 className={styles.title}>{s.title}</h3>

          {/* Sub-label */}
          <p className={styles.sub}>{s.sub}</p>

          {/* Body */}
          <p className={styles.body}>{s.body}</p>

          {/* Tags */}
          <div className={styles.tags}>
            {s.details.map((d, j) => (
              <span key={j} className={styles.tag}>{d}</span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
