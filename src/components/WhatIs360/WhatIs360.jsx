import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import styles from './WhatIs360.module.css'

const comparisons = [
  {
    label: 'Standard Photo',
    before: 'A single frame. One angle. Context stripped away.',
    image: '/images/hero_sphere.png',
    type: 'flat',
  },
  {
    label: '360° Capture',
    before: 'Every direction. Every detail. The full truth of a space.',
    image: '/images/hero_sphere.png',
    type: 'immersive',
  },
]

const pillars = [
  { icon: '◉', title: 'Full spherical capture', desc: 'Every wall, floor, ceiling — a complete spatial record.' },
  { icon: '⊕', title: 'Interactive navigation', desc: 'Walk through a space virtually, moving freely between viewpoints.' },
  { icon: '◈', title: 'Information layers', desc: 'Hotspots embed product data, prices, context — inside the space.' },
  { icon: '◎', title: 'Global distribution', desc: 'One link. Any device. No download. Immediate access, worldwide.' },
]

export default function WhatIs360() {
  const [ref, isInView] = useInView({ threshold: 0.15 })
  const prefersReduced = useReducedMotion()

  return (
    <section className={styles.section} id="what-is-360">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`label muted ${styles.sectionLabel}`}>
            <span className="teal-line" />
            The Difference
          </p>
          <h2 className={`d-xl ${styles.title}`}>
            Not a photo.<br />
            <em>A presence.</em>
          </h2>
          <p className={`b-lg ${styles.body}`}>
            A photograph shows a moment. A 360° capture shows a world. You can turn, walk, pause, and look in any direction — exactly as you would if you were standing there.
          </p>
        </motion.div>

        {/* Side-by-side contrast */}
        <div ref={ref} className={styles.contrast}>
          {comparisons.map((c, i) => (
            <motion.div
              key={c.label}
              className={`${styles.contrastPane} ${c.type === 'immersive' ? styles.immersive : styles.flat}`}
              initial={{ opacity: 0, y: prefersReduced ? 0 : 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.paneImgWrap}>
                <img
                  src={c.image}
                  alt={c.label}
                  className={styles.paneImg}
                  style={{
                    filter: c.type === 'flat' ? 'grayscale(100%) brightness(0.6)' : 'none',
                  }}
                />
                {c.type === 'immersive' && (
                  <div className={styles.compassRose}>
                    <div className={styles.hLine} />
                    <div className={styles.vLine} />
                    <div className={styles.dot} />
                  </div>
                )}
              </div>
              <div className={styles.paneLabel}>
                <p className={`label ${styles.paneLabelTag} ${c.type === 'immersive' ? styles.tealTag : styles.grayTag}`}>
                  {c.label}
                </p>
                <p className={`b-sm ${styles.paneDesc}`}>{c.before}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pillars */}
        <div className={styles.pillars}>
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className={styles.pillar}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <span className={styles.pillarIcon}>{p.icon}</span>
              <div>
                <p className={styles.pillarTitle}>{p.title}</p>
                <p className={`b-sm ${styles.pillarDesc}`}>{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
