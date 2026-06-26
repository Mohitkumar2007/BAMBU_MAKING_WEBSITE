import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'
import Reveal from './Reveal'
import { MATERIALS } from '../data/site'
import { BambooBoardArt, PinewoodArt } from './art/Illustrations'

const ART: Record<string, () => JSX.Element> = {
  'Bamboo Board': BambooBoardArt,
  Pinewood: PinewoodArt,
}

export default function Materials() {
  return (
    <section id="materials" className="relative overflow-hidden bg-bark-900 py-24 text-cream-100 lg:py-32">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-bamboo-700/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-bark-700/40 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow text-bamboo-400">
              <Layers size={14} /> Our Materials
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Two materials. Endless warmth.
            </h2>
            <p className="mt-5 text-lg text-cream-200/70">
              We build with just two honest materials — and let their natural strength and grain do
              the talking.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-7 lg:grid-cols-2">
          {MATERIALS.map((m, i) => {
            const Art = ART[m.name] ?? BambooBoardArt
            return (
            <Reveal key={m.name} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="h-full w-full opacity-90 transition-transform duration-700 group-hover:scale-105">
                    <Art />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-bark-900 via-bark-900/40 to-transparent" />
                  <div className="absolute bottom-5 left-6">
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-bamboo-400">
                      {m.tag}
                    </div>
                    <h3 className="font-display text-3xl font-semibold text-white">{m.name}</h3>
                  </div>
                </div>
                <div className="p-6 lg:p-8">
                  <p className="text-cream-200/80">{m.description}</p>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {m.stats.map((st) => (
                      <div key={st.label} className="rounded-2xl bg-white/[0.05] p-4 text-center">
                        <div className="text-sm font-semibold leading-tight text-bamboo-300">
                          {st.value}
                        </div>
                        <div className="mt-1.5 text-[11px] uppercase tracking-wide text-cream-200/50">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
            )
          })}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-6 text-center text-xs text-cream-200/40">
            *Comparisons refer to strength-to-weight ratio of engineered bamboo.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
