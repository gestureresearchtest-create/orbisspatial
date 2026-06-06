import { motion } from 'framer-motion'
import styles from './Team.module.css'

const team = [
  {
    name: 'Rohan Mehta',
    title: 'Co-Founder & Operations Director',
    bio: '12 years in architectural documentation and spatial capture. Has led projects across India and the UAE. Specialist in large-scale industrial and healthcare environments.',
    image: '/images/team_ops.png',
    credentials: ['Apple Vision Pro Certified Operator', 'Matterport Pro Partner', 'B.Arch — IIT Roorkee'],
    linkedin: '#',
  },
  {
    name: 'Priya Nair',
    title: 'Lead 360° Photographer & VR Specialist',
    bio: 'Expert in high-resolution panoramic photography and immersive content creation. Specialises in retail, real estate, and luxury hospitality environments.',
    image: '/images/team_photo.png',
    credentials: ['360° Photography Expert', 'VR Content Specialist', 'M.Design — NID Ahmedabad'],
    linkedin: '#',
  },
  {
    name: 'Anil Sharma',
    title: 'Founder & Technical Director',
    bio: '18 years in 3D scanning and digital twin technology. Leads all technical deliverable quality. Previously worked with global engineering firms on industrial digital twin projects.',
    image: '/images/team_tech.png',
    credentials: ['FARO Certified Specialist', '3D Digital Twin Expert', 'M.Tech — IIT Bombay'],
    linkedin: '#',
  },
]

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
    quote: "Our procurement partners in Europe can now inspect our facility without flying in. The accuracy of the 3D scan matched our CAD drawings within millimetres.",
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

export default function Team() {
  return (
    <section className={`section-off ${styles.section}`} id="team">
      <div className="container">
        {/* Team header */}
        <div className={styles.header}>
          <p className="t-label section-label">The Team</p>
          <div className={styles.headerRow}>
            <h2 className={`t-xl ${styles.title}`}>
              The people behind<br />
              <em className={styles.italic}>every capture.</em>
            </h2>
            <p className={`t-body-lg ${styles.sub}`}>
              You are not buying software. You are working with certified operators who have
              captured spaces across India and the UAE for six industries.
            </p>
          </div>
        </div>

        {/* Team cards */}
        <div className={styles.teamGrid}>
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              className={styles.memberCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={styles.photoWrap}>
                <img src={m.image} alt={m.name} className={styles.photo} loading="lazy" />
              </div>
              <div className={styles.memberInfo}>
                <div className={styles.nameRow}>
                  <div>
                    <p className={styles.name}>{m.name}</p>
                    <p className={`t-label ${styles.memberTitle}`}>{m.title}</p>
                  </div>
                </div>
                <p className={`t-body-sm ${styles.bio}`}>{m.bio}</p>
                <div className={styles.credentials}>
                  {m.credentials.map(c => (
                    <span key={c} className={`t-label ${styles.cred}`}>✓ {c}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Testimonials */}
        <div className={styles.testimonialsHeader}>
          <p className="t-label section-label">Client Testimonials</p>
          <h3 className={`t-lg ${styles.tTitle}`}>What our clients say.</h3>
        </div>

        <div className={styles.testimonials}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className={styles.testimonial}
              style={{ '--t-color': t.color }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={styles.quoteBar} />
              <p className={`t-body-lg ${styles.quote}`}>"{t.quote}"</p>
              <div className={styles.quoteAuthor}>
                <div className={styles.authorDot} style={{ background: t.color }} />
                <div>
                  <p className={styles.authorName}>{t.name}</p>
                  <p className={`t-label ${styles.authorRole}`}>{t.title}, {t.company}</p>
                </div>
                <span className={`t-label ${styles.domainBadge}`} style={{ color: t.color, borderColor: t.color }}>
                  {t.domain}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
