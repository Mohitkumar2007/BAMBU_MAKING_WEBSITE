import { motion } from 'framer-motion'
import { Ruler, DoorOpen, Wind, LayoutGrid } from 'lucide-react'
import Reveal from './Reveal'
import { BRAND } from '../data/site'

const SPECS = [
  { icon: Ruler, label: 'Footprint', value: "15' × 15'" },
  { icon: DoorOpen, label: 'Doors', value: "1 × 7'×7' + toilet" },
  { icon: Wind, label: 'Windows', value: "4 × 4'×4'" },
  { icon: LayoutGrid, label: 'Ventilators', value: "1 × 1'6\"" },
]

export default function FeaturedProject() {
  return (
    <section id="project" className="relative bg-cream-100 py-24 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Imagery */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <motion.div
                whileHover={{ rotate: -1, scale: 1.01 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden rounded-3xl border border-bark-100 bg-white p-3 shadow-2xl shadow-bark-900/15"
              >
                <img
                  src="/floorplan.jpg"
                  alt="15x15 reception cottage floor plan by BAMBU"
                  className="w-full rounded-2xl"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="absolute -bottom-8 -right-4 w-40 overflow-hidden rounded-2xl border-4 border-cream-100 shadow-xl sm:w-52"
              >
                <img src="/roof-tiles.jpg" alt="UPVC roofing tiles" className="aspect-square w-full object-cover" />
              </motion.div>

              <div className="absolute -left-3 -top-3 -z-10 h-32 w-32 rounded-3xl bg-bamboo-200/70 blur-2xl" />
            </div>
          </Reveal>

          {/* Detail */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="eyebrow">Featured Project · B-2</span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-bark-900 sm:text-5xl">
                The 15×15 Reception Cottage
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-bark-700">
                A compact, hard-working bamboo cottage drawn up by {BRAND.architect} for a reception
                space — complete with an attached toilet, cross-ventilating windows and our
                lightweight, water-tight roofing. Proof that a small footprint can still feel open
                and bright.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {SPECS.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 rounded-2xl border border-bark-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bamboo-100 text-bamboo-700">
                      <s.icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wide text-bark-400">{s.label}</div>
                      <div className="truncate font-semibold text-bark-900">{s.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#contact" className="btn-primary">
                  Build something like this
                </a>
                <div className="text-sm text-bark-500">
                  Designed by <span className="font-semibold text-bark-800">{BRAND.architect}</span> ·{' '}
                  {BRAND.location}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
