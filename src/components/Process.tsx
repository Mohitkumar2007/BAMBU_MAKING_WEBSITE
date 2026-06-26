import { motion } from 'framer-motion'
import { Workflow } from 'lucide-react'
import Reveal from './Reveal'
import { PROCESS } from '../data/site'

export default function Process() {
  return (
    <section id="process" className="relative bg-cream-200/60 py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">
                <Workflow size={14} /> How We Work
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-bark-900 sm:text-5xl">
                From a sketch on site to keys in hand
              </h2>
              <p className="mt-5 text-lg text-bark-600">
                A simple, transparent path — the very same one we followed to draft the 15×15
                reception cottage in our portfolio.
              </p>
            </div>
          </Reveal>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-bamboo-400 via-bark-200 to-transparent" />
            <div className="space-y-6">
              {PROCESS.map((p, i) => (
                <Reveal key={p.step} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="relative flex gap-6 rounded-3xl border border-bark-100 bg-white p-6 shadow-sm lg:p-7"
                  >
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-bamboo-600 font-display text-xl font-semibold text-white shadow-lg shadow-bamboo-900/20">
                      {p.step}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-bark-900">{p.title}</h3>
                      <p className="mt-2 leading-relaxed text-bark-600">{p.text}</p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
