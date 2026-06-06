import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import styles from './Technology.module.css'

const devices = [
  {
    name: 'TrueVision Pro',
    label: 'Full room-scale 3D scanning',
    desc: 'Captures sub-millimeter point clouds of any environment, producing navigable digital twins with photorealistic accuracy.',
    icon: '🔭',
    color: '#0D9488',
  },
  {
    name: 'Insta360 Pro 2',
    label: 'Professional 360° stills & video',
    desc: '8K spherical capture with optical flow stabilisation — industry gold standard for immersive content production.',
    icon: '📷',
    color: '#D4A853',
  },
  {
    name: 'Ricoh Theta Z1',
    label: 'Compact precision shooting',
    desc: '1-inch sensor panoramic capture for tight spaces — hotel rooms, cabins, aircraft interiors, and compact showrooms.',
    icon: '🎯',
    color: '#0D9488',
  },
  {
    name: 'Matterport Pro3',
    label: 'Architectural-grade capture',
    desc: 'Spatial scanning for floor plans, spatial data, and BIM-ready 3D models trusted by architects worldwide.',
    icon: '🏛️',
    color: '#D4A853',
  },
  {
    name: 'DJI Aerial 360',
    label: 'Aerial panoramic capture',
    desc: 'Sky-high 360° perspectives — factories, campuses, resorts, and large outdoor venues from a cinematic aerial vantage.',
    icon: '🚁',
    color: '#0D9488',
  },
  {
    name: 'Custom VR SDK',
    label: 'Remote avatar collaboration',
    desc: 'Our proprietary multi-user VR framework enabling real-time avatar-based meetings inside any 360° captured space.',
    icon: '🤝',
    color: '#D4A853',
  },
]

function DeviceCard({ device, index }) {
  const [ref, isInView] = useInView({ threshold: 0.2 })
  const prefersReduced = useReducedMotion()
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      ref={ref}
      className={styles.cardWrap}
      initial={{ opacity: 0, y: prefersReduced ? 0 : 40, scale: prefersReduced ? 1 : 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.4, 0, 0.2, 1] }}
      onHoverStart={() => setFlipped(true)}
      onHoverEnd={() => setFlipped(false)}
    >
      <motion.div
        className={styles.cardInner}
        animate={{ rotateY: flipped && !prefersReduced ? 180 : 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div className={styles.cardFront} style={{ borderTopColor: device.color }}>
          <div className={styles.deviceIcon}>{device.icon}</div>
          <h3 className={styles.deviceName}>{device.name}</h3>
          <p className={styles.deviceLabel} style={{ color: device.color }}>{device.label}</p>
          <div className={styles.flipHint}>Hover to learn more</div>
        </div>

        {/* Back */}
        <div className={styles.cardBack} style={{ background: device.color }}>
          <div className={styles.deviceIcon} style={{ filter: 'brightness(0) invert(1)' }}>{device.icon}</div>
          <h3 className={styles.deviceNameBack}>{device.name}</h3>
          <p className={styles.deviceDesc}>{device.desc}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Technology() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <section className={`section ${styles.section}`} id="technology">
      {/* Floating geometric shapes */}
      <div className={styles.geomShape1} />
      <div className={styles.geomShape2} />
      <div className={styles.geomShape3} />

      <div className="container">
        <div ref={ref} className="section-header centered">
          <motion.p
            className="label section-label"
            style={{ justifyContent: 'center' }}
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Our Tools
          </motion.p>
          <motion.h2
            className="display-md"
            style={{ textAlign: 'center' }}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            The tools behind<br />
            <span className="gradient-text">the magic</span>
          </motion.h2>
          <motion.p
            className="body-lg"
            style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: 16 }}
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Professional-grade equipment. Custom-built software. World-class results.
          </motion.p>
        </div>

        <div className={styles.grid}>
          {devices.map((device, i) => (
            <DeviceCard key={device.name} device={device} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
