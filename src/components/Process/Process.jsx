import { motion } from 'framer-motion'
import { ScanLine, Camera, Layers, Rocket } from 'lucide-react'
import styles from './Process.module.css'

const steps = [
  {
    num: '01',
    icon: ScanLine,
    title: 'Survey & Plan',
    when: 'Day 1',
    color: '#00B4D8',
    tagline: 'We visit, measure and lock every scan point, hotspot and deliverable before equipment moves.',
  },
  {
    num: '02',
    icon: Camera,
    title: 'Capture',
    when: 'Day 2 – 3',
    color: '#F97316',
    tagline: 'Our team arrives on the agreed date and captures every surface — working around your live schedule with zero disruption.',
  },
  {
    num: '03',
    icon: Layers,
    title: 'Process & Build',
    when: 'Day 4 – 10',
    color: '#8B5CF6',
    tagline: 'We build your environment — adding hotspots, floor plans and any links you need. You review and approve before anything goes live.',
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Deploy & Support',
    when: 'Day 11 – 14',
    color: '#059669',
    tagline: 'A unique URL live on every device. Team training and 30 days post-launch support included.',
  },
]

export default function Process() {
  return (
    <section className={`section ${styles.section}`} id="process">
      <div className="container">

        {/* Header — centred for this full-width visual */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="t-label section-label">How We Work</p>
          <h2 className={`t-lg ${styles.title}`}>
            From your space to the world —{' '}
            <em className={styles.titleItalic}>in 14 days.</em>
          </h2>
          <p className={`t-body-sm ${styles.sub}`}>
            A clear, predictable process. You know exactly what happens on every day from survey to launch.
          </p>
        </motion.div>

        {/* ── Track ── */}
        <div className={styles.track}>

          {/* Animated connector line */}
          <div className={styles.connectorWrap}>
            <div className={styles.connector} />
          </div>

          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.num}
                className={styles.step}
                style={{ '--sc': s.color }}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
              >
                {/* Big faded number — graphic bg element */}
                <span className={styles.bgNum} aria-hidden="true">{s.num}</span>

                {/* Icon circle */}
                <div className={styles.circle}>
                  <div className={styles.circlePulse} />
                  <Icon size={28} strokeWidth={1.4} className={styles.icon} />
                </div>

                {/* Day badge */}
                <span className={styles.dayBadge}>{s.when}</span>

                {/* Step title */}
                <h3 className={styles.stepTitle}>{s.title}</h3>

                {/* One-line tagline only */}
                <p className={styles.tagline}>{s.tagline}</p>
              </motion.div>
            )
          })}
        </div>



      </div>
    </section>
  )
}
