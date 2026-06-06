import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { CheckCircle, AlertCircle, Mail, ArrowRight } from 'lucide-react'
import styles from './ContactCTA.module.css'

const SERVICE_ID  = 'service_360capture'
const TEMPLATE_ID = 'template_contact'
const PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY'

const projectTypes = [
  'Healthcare — Hospital / Clinic',
  'Manufacturing — Factory / Facility',
  'Real Estate — Property / Development',
  'Public Sector — Government / Heritage',
  'Showroom — Retail / Product Display',
  'Other',
]

const blank = { name: '', company: '', email: '', phone: '', type: '', message: '' }

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const now    = new Date()
const urgencyDate = `${MONTHS[now.getMonth()]} ${now.getFullYear()}`

const nextSteps = [
  { num: '01', label: 'We reply within 24 hours' },
  { num: '02', label: 'Fixed-price quote sent' },
  { num: '03', label: 'Project starts on agreed date' },
]

export default function ContactCTA() {
  const [form, setForm]     = useState(blank)
  const [errs, setErrs]     = useState({})
  const [status, setStatus] = useState('idle')

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Required'
    if (!form.email.trim())   e.email   = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.type)           e.type    = 'Select a type'
    if (!form.message.trim()) e.message = 'Required'
    return e
  }

  const onChange = e => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    if (errs[name]) setErrs(p => ({ ...p, [name]: '' }))
  }

  const onSubmit = async e => {
    e.preventDefault()
    const v = validate()
    if (Object.keys(v).length) { setErrs(v); return }
    setStatus('sending')
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        from_name:    form.name,
        company:      form.company,
        reply_to:     form.email,
        phone:        form.phone,
        project_type: form.type,
        message:      form.message,
        to_email:     'Info@gestureresearch.com',
      }, PUBLIC_KEY)
      setStatus('success')
      setForm(blank)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className={styles.section} id="contact">
      {/* Ambient orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.gridLines} aria-hidden="true" />

      <div className="container">
        <div className={styles.layout}>

          {/* ── LEFT ── */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.headlineWrap}>
              <p className={styles.eyebrow}>Start a Project</p>
              <h2 className={styles.headline}>
                Your space.<br />
                The world.<br />
                <em className={styles.headlineItalic}>One conversation.</em>
              </h2>
            </div>

            <p className={styles.sub}>
              Tell us what you're working on. We'll tell you exactly
              what's possible — and what it costs — within 24 hours.
            </p>

            {/* What happens next */}
            <div className={styles.steps}>
              {nextSteps.map((s, i) => (
                <motion.div
                  key={s.num}
                  className={styles.step}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                >
                  <span className={styles.stepNum}>{s.num}</span>
                  <span className={styles.stepLabel}>{s.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Contact shortcuts */}
            <div className={styles.contacts}>
              <a href="mailto:Info@gestureresearch.com" className={styles.contactCard}>
                <div className={styles.contactIcon}>
                  <Mail size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <p className={styles.contactType}>Email</p>
                  <p className={styles.contactVal}>Info@gestureresearch.com</p>
                </div>
                <ArrowRight size={14} strokeWidth={1.5} className={styles.contactArrow} />
              </a>
              <a
                href="https://wa.me/919990322337"
                target="_blank" rel="noopener noreferrer"
                className={styles.contactCard}
              >
                <div className={styles.contactIcon} style={{ borderColor: '#25D36640', color: '#25D366' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <p className={styles.contactType}>WhatsApp</p>
                  <p className={styles.contactVal}>+91 99903 22337</p>
                </div>
                <ArrowRight size={14} strokeWidth={1.5} className={styles.contactArrow} />
              </a>
            </div>
          </motion.div>

          {/* ── RIGHT — Form ── */}
          <motion.div
            className={styles.formWrap}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  className={styles.success}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <CheckCircle size={52} strokeWidth={1} className={styles.checkIcon} />
                  <h3 className={styles.successTitle}>Message received.</h3>
                  <p className={styles.successSub}>We will be in touch within 24 hours.</p>
                  <button className="btn btn-ghost" onClick={() => setStatus('idle')}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={onSubmit}
                  noValidate
                >
                  <p className={styles.formTitle}>Send us a message</p>

                  <div className={styles.row2}>
                    <Field label="Full name *" err={errs.name} id="c-name">
                      <input name="name" id="c-name" type="text" placeholder="Your name"
                        value={form.name} onChange={onChange} className={styles.input} />
                    </Field>
                    <Field label="Company" err="" id="c-company">
                      <input name="company" id="c-company" type="text" placeholder="Organisation"
                        value={form.company} onChange={onChange} className={styles.input} />
                    </Field>
                  </div>

                  <div className={styles.row2}>
                    <Field label="Email *" err={errs.email} id="c-email">
                      <input name="email" id="c-email" type="email" placeholder="you@company.com"
                        value={form.email} onChange={onChange} className={styles.input} />
                    </Field>
                    <Field label="Phone" err="" id="c-phone">
                      <input name="phone" id="c-phone" type="tel" placeholder="+91 or +971…"
                        value={form.phone} onChange={onChange} className={styles.input} />
                    </Field>
                  </div>

                  <Field label="Project type *" err={errs.type} id="c-type">
                    <select name="type" id="c-type" value={form.type} onChange={onChange} className={styles.input}>
                      <option value="">Select your industry…</option>
                      {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </Field>

                  <Field label="Tell us about your project *" err={errs.message} id="c-msg">
                    <textarea name="message" id="c-msg" rows={4}
                      placeholder="Describe the space, your goal, and any timeline constraints…"
                      value={form.message} onChange={onChange}
                      className={`${styles.input} ${styles.textarea}`} />
                  </Field>

                  {status === 'error' && (
                    <div className={styles.errorBanner}>
                      <AlertCircle size={14} />
                      Something went wrong. Email us: Info@gestureresearch.com
                    </div>
                  )}

                  <button
                    type="submit"
                    id="submit-contact"
                    className={`btn btn-holo ${styles.submit}`}
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? 'Sending…' : 'Send message →'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

function Field({ label, err, id, children }) {
  return (
    <div className={`${styles.field} ${err ? styles.fieldErr : ''}`}>
      <label htmlFor={id} className={styles.fieldLabel}>{label}</label>
      {children}
      {err && <span className={styles.errMsg}>{err}</span>}
    </div>
  )
}
