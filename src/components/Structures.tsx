import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Home } from 'lucide-react'
import Reveal from './Reveal'
import { STRUCTURES } from '../data/site'
import { CottageArt, DuplexArt, TreeHouseArt, ElevatedArt, AFrameArt } from './art/Illustrations'

const ART: Record<string, () => JSX.Element> = {
  cottage: CottageArt,
  duplex: DuplexArt,
  treehouse: TreeHouseArt,
  elevated: ElevatedArt,
  'a-shape': AFrameArt,
}

export default function Structures() {
  return (
    <section id="structures" className="relative bg-cream-200/60 py-24 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">
              <Home size={14} /> What We Build
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-bark-900 sm:text-5xl">
              Five ways to live with bamboo
            </h2>
            <p className="mt-5 text-lg text-bark-600">
              From a compact reception cottage to a soaring A-frame duplex — pick a form and we'll
              tailor it to your plot.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {STRUCTURES.map((s, i) => {
            const Art = ART[s.id] ?? CottageArt
            return (
            <Reveal key={s.id} delay={(i % 3) * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-bark-100 bg-white shadow-sm hover:shadow-xl hover:shadow-bark-900/10 ${
                  i === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-bamboo-100 ${
                    i === 0 ? 'aspect-[16/9]' : 'aspect-[3/2]'
                  }`}
                >
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                    <Art />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-bark-900/55 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-bark-800 backdrop-blur">
                    {s.span}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">{s.name}</h3>
                      <p className="text-sm text-cream-200/90">{s.blurb}</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bamboo-500 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-bark-600">{s.description}</p>
                  <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-bark-700">
                        <Check size={15} className="shrink-0 text-bamboo-600" /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between border-t border-bark-100 pt-5">
                    <div>
                      <div className="text-xs uppercase tracking-wide text-bark-400">Starting from</div>
                      <div className="font-display text-xl font-semibold text-bamboo-700">
                        {s.starting}
                      </div>
                    </div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-bark-800 transition-colors hover:text-bamboo-700"
                    >
                      Enquire <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
