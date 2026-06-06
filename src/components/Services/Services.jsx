import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { services } from '../Hero/Hero'
import styles from './Services.module.css'

export default function Services() {
  return (
    <section className={styles.section} id="services">
      {/* Decorative blobs */}
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Header only — cards are in the ServicesBridge above */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.eyebrow}>WHAT WE DELIVER</p>
          <h2 className={styles.title}>
            One scan. <em className={styles.titleItalic}>Five deliverables.</em>
          </h2>
          <a
            href="#contact"
            className="btn btn-holo"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
          >
            Start a project <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
