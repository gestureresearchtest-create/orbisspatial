import { useReducedMotion } from 'framer-motion'
import styles from './Marquee.module.css'

const items = [
  'Putzmeister', '·', 'Aster Hospitals', '·',
  'Faber Kitchen', '·', 'Blue Star', '·',
  'Manufacturing', '·', 'Healthcare', '·',
  'Retail', '·', 'Hospitality', '·',
  '360° Capture', '·', 'VR Collaboration', '·',
  'Industrial Scanning', '·', 'Virtual Showrooms', '·',
]

export default function Marquee() {
  const prefersReduced = useReducedMotion()

  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.track} style={{ animationPlayState: prefersReduced ? 'paused' : 'running' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className={item === '·' ? styles.dot : styles.item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
