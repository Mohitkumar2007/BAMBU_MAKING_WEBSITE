import { motion } from 'framer-motion'
import { Leaf, Hammer, Sprout } from 'lucide-react'
import Reveal from './Reveal'
import { BRAND } from '../data/site'
import { CraftArt } from './art/Illustrations'

export default function About() {
  return (
    <section id="about" className="relative bg-cream-100 py-24 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        {/* Image collage */}
        <Reveal className="relative">
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              className="aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl shadow-bark-900/20"
            >
              <CraftArt className="h-full w-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -bottom-8 -right-6 w-48 rounded-2xl bg-bamboo-600 p-5 text-white shadow-xl sm:-right-8"
            >
              <Sprout className="mb-2" size={28} />
              <div className="font-display text-3xl font-semibold leading-none">15 yrs</div>
              <div className="mt-1 text-sm text-bamboo-100">of building with bamboo</div>
            </motion.div>
            <div className="absolute -left-4 -top-4 -z-10 h-40 w-40 rounded-3xl bg-bamboo-200/60 blur-2xl" />
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow">
              <Leaf size={14} /> Our Story
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-bark-900 sm:text-5xl">
              A family that builds with what the earth provides
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-bark-700">
              {BRAND.fullName} began in {BRAND.location} as a father's craft — a belief that a home
              should be strong, breathable and kind to the land it stands on. Today we raise
              cottages, duplexes, tree houses and elevated homes across Karnataka using engineered
              bamboo board and warm pinewood.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-bark-700">
              Every structure is drawn by our architect, hand-fitted by craftspeople, and finished to
              last generations — without leaning on concrete or steel.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Leaf, title: 'Sustainable by nature', text: 'Bamboo regrows in years, not decades.' },
                { icon: Hammer, title: 'Hand-crafted', text: 'Fitted by builders of a generation.' },
              ].map((c) => (
                <div
                  key={c.title}
                  className="flex gap-4 rounded-2xl border border-bark-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bamboo-100 text-bamboo-700">
                    <c.icon size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-bark-900">{c.title}</div>
                    <div className="mt-0.5 text-sm text-bark-600">{c.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
