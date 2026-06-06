import { useRef, useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import styles from './CompareSlider.module.css'

export default function CompareSlider() {
  const [pct, setPct]         = useState(40)
  const [dragging, setDragging] = useState(false)
  const containerRef           = useRef(null)

  const getPct = useCallback((clientX) => {
    const rect = containerRef.current.getBoundingClientRect()
    return Math.min(98, Math.max(2, ((clientX - rect.left) / rect.width) * 100))
  }, [])

  const onMouseDown = useCallback((e) => { e.preventDefault(); setDragging(true) }, [])
  const onMouseUp   = useCallback(() => setDragging(false), [])
  const onMouseMove = useCallback((e) => { if (dragging) setPct(getPct(e.clientX)) }, [dragging, getPct])

  const onTouchStart = useCallback((e) => setPct(getPct(e.touches[0].clientX)), [getPct])
  const onTouchMove  = useCallback((e) => setPct(getPct(e.touches[0].clientX)), [getPct])

  useEffect(() => {
    if (!dragging) return
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [dragging, onMouseMove, onMouseUp])

  // Opacity helpers — fade labels as they get covered
  const leftLabelOpacity  = Math.min(1, Math.max(0, (pct - 8)  / 18)) // fades when handle < 26%
  const rightLabelOpacity = Math.min(1, Math.max(0, (88 - pct) / 18)) // fades when handle > 70%

  return (
    <section className={`section ${styles.section}`} id="compare">
      <div className="container">
        <div className={styles.header}>
          <p className="t-label section-label">See the Difference</p>
          <div className={styles.headerRow}>
            <h2 className={`t-xl ${styles.title}`}>
              A photo shows a moment.<br />
              <em className={styles.italic}>360° shows a world.</em>
            </h2>
            <p className={`t-body-lg ${styles.sub}`}>
              Drag the handle to see exactly what you're missing with traditional photography.
              Your clients deserve to see the whole space — not just the corner you chose to photograph.
            </p>
          </div>
        </div>
      </div>

      {/* Full-width slider */}
      <div
        ref={containerRef}
        className={`${styles.slider} ${dragging ? styles.dragging : ''}`}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
      >
        {/* ——— LEFT: Standard flat photo ——— */}
        <div className={styles.sideLeft}>
          <img
            src="/images/compare_flat.png"
            alt="Standard 2D photography — limited field of view"
            className={styles.imgLeft}
            draggable="false"
          />
          {/* Vignette to show limitation */}
          <div className={styles.flatVignette} />
          {/* Narrow FOV indicator box */}
          <div className={styles.fovBox} />
          <div
            className={`${styles.sideLabel} ${styles.labelLeft}`}
            style={{ opacity: leftLabelOpacity, transition: 'opacity 0.15s' }}
          >
            <span className={styles.labelDot} style={{ background: '#888' }} />
            <span className={`t-label`}>Standard Photography</span>
          </div>
          <div
            className={styles.fovTag}
            style={{ left: 20, bottom: 20, opacity: leftLabelOpacity, transition: 'opacity 0.15s' }}
          >
            <span className={`t-label ${styles.fovNum}`}>~90°</span>
            <span className={`t-label ${styles.fovLbl}`}>Field of view</span>
          </div>
        </div>

        {/* ——— RIGHT: 360° capture ——— */}
        <div className={styles.sideRight} style={{ clipPath: `inset(0 0 0 ${pct}%)` }}>
          <img
            src="/images/compare_360.png"
            alt="360° immersive capture — full spherical view"
            className={styles.imgRight}
            draggable="false"
          />
          {/* Tech overlays */}
          <div className={styles.scanH} />
          <div className={styles.compassGrid} />
          {/* Animated hotspot */}
          <div className={styles.hotspot}>
            <div className={styles.hotRing} />
            <div className={styles.hotDot} />
            <div className={styles.hotCard}>
              <p className={`t-label ${styles.hotTag}`}>Interactive</p>
              <p className={styles.hotTitle}>Click for product info</p>
            </div>
          </div>
          <div
            className={`${styles.sideLabel} ${styles.labelRight}`}
            style={{ opacity: rightLabelOpacity, transition: 'opacity 0.15s' }}
          >
            <span className={styles.labelDot} style={{ background: 'var(--teal)' }} />
            <span className={`t-label`}>360° Capture</span>
          </div>
          <div
            className={styles.fovTag}
            style={{ right: 20, bottom: 20, opacity: rightLabelOpacity, transition: 'opacity 0.15s' }}
          >
            <span className={`t-label ${styles.fovNum}`} style={{ color: 'var(--teal)' }}>360°</span>
            <span className={`t-label ${styles.fovLbl}`}>Full sphere</span>
          </div>
        </div>

        {/* ——— HANDLE ——— */}
        <div
          className={styles.handle}
          style={{ left: `${pct}%` }}
          onMouseDown={onMouseDown}
        >
          <div className={styles.handleLine} />
          <div className={styles.handleBtn}>
            <span>‹</span>
            <span>›</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="container">
        <div className={styles.statsRow}>
          {[
            { left: '~4 photos', right: '1 tour', label: 'Average listing' },
            { left: '90°', right: '360°', label: 'Coverage' },
            { left: 'Static', right: 'Interactive', label: 'Experience type' },
            { left: 'One angle', right: 'Every angle', label: 'What the client sees' },
          ].map(s => (
            <div key={s.label} className={styles.statCol}>
              <div className={styles.statCompare}>
                <span className={styles.statBad}>{s.left}</span>
                <span className={styles.statArrow}>→</span>
                <span className={styles.statGood}>{s.right}</span>
              </div>
              <p className={`t-label ${styles.statLabel}`}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
