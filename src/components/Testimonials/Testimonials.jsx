import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import styles from './Testimonials.module.css'

const testimonials = [
  {
    quote: "The virtual tour of our ward reduced patient anxiety significantly. Families could walk the space before arriving. It genuinely changed how we communicate with international patients.",
    name: 'Dr. Kavitha Menon',
    title: 'Head of International Patient Services',
    company: 'Aster Hospitals',
    domain: 'Healthcare',
    color: '#00B4D8',
  },
  {
    quote: "Our procurement partners in Europe can now inspect our facility without flying in. The Apple Vision Pro scan matched our CAD drawings within millimetres — the accuracy is remarkable.",
    name: 'Klaus Weber',
    title: 'Head of Global Procurement',
    company: 'Putzmeister India',
    domain: 'Manufacturing',
    color: '#F97316',
  },
  {
    quote: "Our virtual showroom runs 24/7 now. Customers call us having already seen the products, compared models, and made their decision. The sales conversation starts at a completely different level.",
    name: 'Sangeeta Iyer',
    title: 'Regional Sales Head',
    company: 'Faber India',
    domain: 'Showrooms',
    color: '#FFAD00',
  },
]

export default function Testimonials() {
  return (
    <section className={`section-off ${styles.section}`} id="testimonials">
      <div className="container">
        <div className={styles.header}>
          <p className="t-label section-label">Client Testimonials</p>
          <div className={styles.headerRow}>
            <h2 className={`t-xl ${styles.title}`}>
              Trusted by the teams<br />
              <em className={styles.italic}>who demanded the best.</em>
            </h2>
            <p className={`t-body-lg ${styles.sub}`}>
              From hospital ICUs to factory floors to government digital twins — here is what our clients say.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className={styles.card}
              style={{ '--t-color': t.color }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className={styles.cardTop}>
                <Quote size={20} strokeWidth={1.5} className={styles.quoteIcon} />
                <span className={`t-label ${styles.domainBadge}`}>{t.domain}</span>
              </div>
              <p className={`t-body-lg ${styles.quote}`}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.authorDot} />
                <div>
                  <p className={styles.authorName}>{t.name}</p>
                  <p className={`t-label ${styles.authorRole}`}>{t.title}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
