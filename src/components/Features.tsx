import { motion } from 'framer-motion'
import {
  Hammer,
  Feather,
  CloudRain,
  ShieldCheck,
  Leaf,
  Hand,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import Reveal from './Reveal'
import { FEATURES } from '../data/site'

const ICONS: Record<string, LucideIcon> = {
  Hammer,
  Feather,
  CloudRain,
  ShieldCheck,
  Leaf,
  Hand,
}

export default function Features() {
  return (
    <section className="relative bg-cream-100 py-24 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">
              <Sparkles size={14} /> Why Bamboo
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-bark-900 sm:text-5xl">
              Light to build. Built to last.
            </h2>
            <p className="mt-5 text-lg text-bark-600">
              The same qualities that make our roofing sheets easy to carry make the whole home
              resilient — through sun, storm and the years between.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon] ?? Sparkles
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-3xl border border-bark-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-bark-900/5"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-bamboo-50 transition-transform duration-500 group-hover:scale-150" />
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-bamboo-600 text-white shadow-lg shadow-bamboo-900/20">
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-bark-900">
                      {f.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-bark-600">{f.text}</p>
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
