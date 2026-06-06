import { motion } from 'framer-motion'
import { Scan, Camera, Video, MousePointer, Globe, HardDrive } from 'lucide-react'
import styles from './ServiceStrip.module.css'

const services = [
  {
    Icon: Scan,
    title: '3D Scanning & Digital Twins',
    desc: 'Millimetre-precise replicas of any space — powered by Apple Vision Pro.',
    color: '#F97316',
  },
  {
    Icon: Camera,
    title: '360° Photography',
    desc: '8K full-sphere panoramic capture for web, mobile, and VR.',
    color: '#00C8E8',
  },
  {
    Icon: Video,
    title: 'VR & Metaverse',
    desc: 'Multi-user avatar collaboration inside any captured space.',
    color: '#8B5CF6',
  },
  {
    Icon: MousePointer,
    title: 'Interactive Hotspots',
    desc: 'Clickable product tags, pricing, specs — inside every tour.',
    color: '#FFAD00',
  },
  {
    Icon: Globe,
    title: 'Web-Deployed Tours',
    desc: 'One link, any device, no app download. Accessible globally.',
    color: '#059669',
  },
  {
    Icon: HardDrive,
    title: 'BIM-Ready Deliverables',
    desc: 'E57, OBJ, RCP outputs — compatible with AutoCAD, Revit, NX.',
    color: '#EC4899',
  },
]

export default function ServiceStrip() {
  return (
    <section className={styles.section} id="services-overview">
      <div className={styles.inner}>
        {/* Section header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className={`t-label ${styles.label}`}>What We Deliver</p>
          <h2 className={styles.heading}>
            Everything you need. <em className={styles.italic}>One partner.</em>
          </h2>
        </motion.div>

        {/* Service cards grid */}
        <div className={styles.grid}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className={styles.card}
              style={{ '--card-color': s.color }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <div className={styles.iconWrap}>
                <s.Icon size={20} strokeWidth={1.5} className={styles.icon} />
              </div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
