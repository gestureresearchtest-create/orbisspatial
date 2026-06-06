import styles from './ClientStrip.module.css'

/*
  Real client logos from /public/images/logos/
  All rendered white via  filter: brightness(0) invert(1)
  so they look crisp on the dark strip — standard technique used by
  Linear, Vercel, Stripe, etc.
*/
const logos = [
  { name: 'Aster Hospitals',      src: '/images/logos/aster.png'       },
  { name: 'RTA Dubai',            src: '/images/logos/RTA.png'         },
  { name: 'Ministry of Investment', src: '/images/logos/moi.png'       },
  { name: 'Putzmeister',          src: '/images/logos/Putzmeister.png' },
  { name: 'Faber',                src: '/images/logos/Faber.png'       },
  { name: 'Blue Star',            src: '/images/logos/Bluestar.png'    },
  { name: 'Max Healthcare',       src: '/images/logos/Max.png'         },
]

/* Triple for seamless infinite loop */
const ticker = [...logos, ...logos, ...logos]

export default function ClientStrip() {
  return (
    <div className={styles.strip}>
      <span className={styles.label}>Trusted by</span>
      <div className={styles.track}>
        <div className={styles.ticker}>
          {ticker.map((c, i) => (
            <div key={i} className={styles.item} title={c.name}>
              <div className={styles.logoWrap}>
                <img
                  src={c.src}
                  alt={c.name}
                  className={styles.logoImg}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
