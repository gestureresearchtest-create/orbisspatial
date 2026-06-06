import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import styles from './FAQ.module.css'

const faqs = [
  {
    num: '01',
    q: 'How long does a capture take on-site?',
    a: 'Most single-space captures take 2–4 hours. Large facilities like factory floors may take 1–2 days. We confirm the exact timeline after a site survey — before any booking commitment.',
    tag: 'Timeline',
    color: '#00B4D8',
  },
  {
    num: '02',
    q: 'Do I need to close my space during capture?',
    a: 'In most cases, no. Our equipment is compact and operators are trained to work around live environments. For sensitive spaces we coordinate off-hours sessions at no extra cost.',
    tag: 'Operations',
    color: '#F97316',
  },
  {
    num: '03',
    q: 'What scanning equipment do you use?',
    a: 'Apple Vision Pro for spatial LiDAR (±2mm accuracy), Matterport Pro3 for guided virtual tours, and Insta360 Pro 2 for 360° photography. Equipment is specified in your project quote.',
    tag: 'Technology',
    color: '#8B5CF6',
  },
  {
    num: '04',
    q: 'What formats are final deliverables provided in?',
    a: '360° tours are delivered as a browser link — no app needed. 3D scans output as E57, LAS, OBJ, RCP, compatible with AutoCAD, Revit and Siemens NX. All deliverables are yours to host.',
    tag: 'Deliverables',
    color: '#EC4899',
  },
  {
    num: '05',
    q: 'Can I update the tour after it goes live?',
    a: 'Yes. Product tags, pricing and hotspot content can be updated by your team via our dashboard — no re-capture required. Structural changes need a partial re-capture at a reduced rate.',
    tag: 'Ongoing',
    color: '#059669',
  },
  {
    num: '06',
    q: 'How is our data stored and who has access?',
    a: 'All data is stored under NDA. Government and healthcare clients get on-premise or region-specific server deployment. We never share scan data. Ownership transfers fully to you on completion.',
    tag: 'Security',
    color: '#6366F1',
  },
  {
    num: '07',
    q: 'Do you work outside India?',
    a: 'Yes — we operate across India and the UAE. For international projects we deploy a local certified operator from our partner network or travel with our core team.',
    tag: 'Geographies',
    color: '#0EA5E9',
  },
  {
    num: '08',
    q: 'How much does a project cost?',
    a: 'Projects start from ₹25,000 for a single-space 360° tour and range up to ₹5,00,000+ for full-facility digital twins. Fixed-price quote within 24 hours — no hidden costs.',
    tag: 'Pricing',
    color: '#FFAD00',
  },
]

export default function FAQ() {
  const [active, setActive] = useState(null)

  return (
    <section className={`section ${styles.section}`} id="faq">
      <div className="container">

        {/* Header — 2 col */}
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="t-label section-label">FAQ</p>
            <h2 className={`t-lg ${styles.title}`}>
              Questions every<br />
              <em className={styles.titleItalic}>client asks.</em>
            </h2>
          </motion.div>

          <motion.div
            className={styles.headerRight}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className={`t-body-sm ${styles.sub}`}>
              From first enquiry to final delivery — everything you need before deciding.
            </p>
            <a
              href="#contact"
              className="btn btn-holo"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              Ask us directly
            </a>
          </motion.div>
        </div>

        {/* 2-col card grid */}
        <div className={styles.grid}>
          {faqs.map((item, i) => {
            const isOpen = active === i
            return (
              <motion.div
                key={item.num}
                className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}
                style={{ '--fc': item.color }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.07 }}
              >
                {/* Top colour bar */}
                <div className={styles.cardBar} />

                {/* Card header row */}
                <div className={styles.cardHead}>
                  <span className={styles.cardTag}>{item.tag}</span>
                  <button
                    className={styles.cardToggle}
                    onClick={() => setActive(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-label={item.q}
                  >
                    {isOpen
                      ? <X size={15} strokeWidth={2} />
                      : <Plus size={15} strokeWidth={2} />
                    }
                  </button>
                </div>

                {/* Big background number */}
                <span className={styles.bgNum} aria-hidden="true">{item.num}</span>

                {/* Question */}
                <p className={styles.question}>{item.q}</p>

                {/* Answer — expands */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className={styles.answerWrap}
                    >
                      <div className={styles.answerInner}>
                        <div className={styles.answerRule} />
                        <p className={styles.answer}>{item.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
