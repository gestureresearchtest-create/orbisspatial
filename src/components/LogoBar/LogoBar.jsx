import { motion } from 'framer-motion'
import styles from './LogoBar.module.css'

// Placeholder client logos rendered as styled text marks
// Replace with actual <img> tags when you have real logo files
const clients = [
  { name: 'Putzmeister', industry: 'Manufacturing' },
  { name: 'Aster Hospitals', industry: 'Healthcare' },
  { name: 'Faber', industry: 'Kitchen Appliances' },
  { name: 'Blue Star', industry: 'Electronics' },
  { name: 'Gestures Research', industry: 'Technology' },
]

export default function LogoBar() {
  return (
    <section className={styles.section} aria-label="Clients">
      <div className="container">
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.label}>Trusted by forward-thinking companies worldwide</p>
          <div className={styles.logos}>
            {clients.map((client, i) => (
              <motion.div
                key={client.name}
                className={styles.logoItem}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <span className={styles.logoName}>{client.name}</span>
                <span className={styles.logoIndustry}>{client.industry}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
