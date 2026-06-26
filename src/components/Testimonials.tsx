import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import { TESTIMONIALS } from '../data/site'

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-bamboo-700 py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.04]" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-bamboo-500/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-bamboo-900/40 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow text-bamboo-200">Kind Words</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Families who chose to live with bamboo
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <motion.figure
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex h-full flex-col rounded-3xl bg-white/10 p-7 backdrop-blur-sm ring-1 ring-white/15"
              >
                <Quote className="text-bamboo-200" size={32} />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-cream-100">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-white/15 pt-5">
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-sm text-bamboo-200">{t.role}</div>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
