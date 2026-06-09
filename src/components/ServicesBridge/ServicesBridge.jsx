import { services } from '../Hero/Hero'
import styles from './ServicesBridge.module.css'

function ServiceCard({ s }) {
  return (
    <div className={styles.card} style={{ '--s-color': s.color, '--s-grad': s.gradient }}>
      <div className={styles.topBar} />

      {/* Icon */}
      <div className={styles.iconWrap} style={{ background: `color-mix(in srgb, ${s.color} 12%, transparent)` }}>
        <s.Icon size={18} strokeWidth={1.6} style={{ color: s.color }} />
      </div>

      {/* Text */}
      <h3 className={styles.title}>{s.title}</h3>
      <p className={styles.sub}>{s.sub}</p>
      <p className={styles.body}>{s.body}</p>

      {/* Tags */}
      <div className={styles.tags}>
        {s.details.map((d, j) => (
          <span key={j} className={styles.tag} style={{ color: s.color, borderColor: `color-mix(in srgb, ${s.color} 30%, transparent)`, background: `color-mix(in srgb, ${s.color} 8%, transparent)` }}>
            {d}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function ServicesBridge() {
  return (
    <section className={`section-off ${styles.section}`} id="services-bridge">
      <div className="container">

        {/* Heading — 2-col split: left "One scan." / right italic line */}
        <div className={styles.sectionHead}>
          <div className={styles.headLeft}>
            <p className="t-label section-label">What we deliver</p>
            <h2 className={`t-lg ${styles.title}`}>One scan.</h2>
          </div>
          <div className={styles.headRight}>
            <p className={`t-lg ${styles.titleAlt}`}>
              <em className={styles.titleItalic}>Five deliverables.</em>
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <ServiceCard key={s.num} s={s} />
          ))}
        </div>

      </div>
    </section>
  )
}
