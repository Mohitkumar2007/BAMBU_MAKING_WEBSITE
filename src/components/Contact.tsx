import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { BRAND, STRUCTURES } from '../data/site'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="relative bg-cream-200/60 py-24 lg:py-32">
      <div className="container-x">
        <div className="overflow-hidden rounded-[2rem] border border-bark-100 bg-white shadow-2xl shadow-bark-900/10">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            {/* Left — info panel */}
            <div className="relative overflow-hidden bg-bark-900 p-8 text-cream-100 sm:p-12">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-bamboo-700/30 blur-3xl" />
              <div className="relative">
                <span className="eyebrow text-bamboo-400">Get in touch</span>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white">
                  Let's build your bamboo home
                </h2>
                <p className="mt-4 max-w-sm text-cream-200/70">
                  Tell us about your plot and what you'd love to build. We'll get back within a day
                  with ideas and an estimate.
                </p>

                <div className="mt-10 space-y-5">
                  {[
                    { icon: Phone, label: 'Call us', value: BRAND.phone, href: `tel:${BRAND.phone.replace(/\s/g, '')}` },
                    { icon: Mail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
                    { icon: MapPin, label: 'Workshop', value: BRAND.location, href: '#' },
                  ].map((c) => (
                    <a key={c.label} href={c.href} className="group flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-bamboo-300 transition-colors group-hover:bg-bamboo-600 group-hover:text-white">
                        <c.icon size={20} />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wide text-cream-200/50">
                          {c.label}
                        </div>
                        <div className="font-semibold text-white">{c.value}</div>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-10 flex items-center gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <img src="/bambu-logo.jpg" alt="BAMBU" className="h-10 w-auto rounded-md" />
                  <p className="text-sm text-cream-200/70">
                    Architect on staff —{' '}
                    <span className="font-semibold text-white">{BRAND.architect}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="p-8 sm:p-12">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-bamboo-100 text-bamboo-600"
                  >
                    <CheckCircle2 size={44} />
                  </motion.div>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-bark-900">
                    Thank you!
                  </h3>
                  <p className="mt-3 max-w-xs text-bark-600">
                    Your enquiry is in. The BAMBU team will reach out within one working day.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-semibold text-bamboo-700 hover:text-bamboo-800"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" name="name" placeholder="Your name" required />
                    <Field label="Phone" name="phone" type="tel" placeholder="+91 …" required />
                  </div>
                  <Field label="Email" name="email" type="email" placeholder="you@email.com" />

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-bark-700">
                      What would you like to build?
                    </label>
                    <select
                      name="structure"
                      defaultValue=""
                      className="w-full rounded-xl border border-bark-200 bg-cream-50 px-4 py-3 text-bark-900 outline-none transition focus:border-bamboo-500 focus:ring-2 focus:ring-bamboo-500/20"
                    >
                      <option value="" disabled>
                        Select a structure
                      </option>
                      {STRUCTURES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                      <option value="other">Something else</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-bark-700">
                      Tell us more
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Plot size, location, timeline, any ideas…"
                      className="w-full resize-none rounded-xl border border-bark-200 bg-cream-50 px-4 py-3 text-bark-900 outline-none transition focus:border-bamboo-500 focus:ring-2 focus:ring-bamboo-500/20"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full"
                  >
                    Send enquiry <Send size={16} />
                  </motion.button>
                  <p className="text-center text-xs text-bark-400">
                    We respect your privacy — your details stay with BAMBU.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-bark-700">
        {label}
        {required && <span className="text-bamboo-600"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-bark-200 bg-cream-50 px-4 py-3 text-bark-900 outline-none transition placeholder:text-bark-300 focus:border-bamboo-500 focus:ring-2 focus:ring-bamboo-500/20"
      />
    </div>
  )
}
