import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Leaf, MapPin, Star } from 'lucide-react'
import { BRAND, STATS } from '../data/site'
import { HeroScene } from './art/Illustrations'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <section id="top" ref={ref} className="relative min-h-screen overflow-hidden">
      {/* Background scene with parallax */}
      <motion.div style={{ y: yImg, scale: scaleImg }} className="absolute inset-0">
        <HeroScene className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-bark-900/70 via-bark-900/55 to-bark-900/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-bark-900/60 to-transparent" />
      </motion.div>

      {/* Floating leaf accents */}
      <motion.div
        aria-hidden
        className="absolute right-[8%] top-[22%] hidden text-bamboo-300/40 lg:block"
        animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Leaf size={90} />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute left-[6%] bottom-[24%] hidden text-bamboo-200/30 lg:block"
        animate={{ y: [0, 16, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Leaf size={56} />
      </motion.div>

      <div className="container-x relative flex min-h-screen flex-col justify-center pt-24 pb-16">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cream-100 backdrop-blur-sm"
          >
            <MapPin size={14} className="text-bamboo-300" /> {BRAND.location} · Since {BRAND.established}
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Homes that grow
            <br />
            from the{' '}
            <span className="relative whitespace-nowrap">
              <span className="text-bamboo-300">earth.</span>
              <motion.svg
                className="absolute -bottom-3 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 1 }}
              >
                <motion.path
                  d="M2 8C50 3 150 3 198 8"
                  stroke="#94c244"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 1 }}
                />
              </motion.svg>
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-xl text-lg leading-relaxed text-cream-200/90">
            {BRAND.fullName} crafts cottages, duplexes, tree houses and elevated homes from
            engineered <strong className="font-semibold text-white">bamboo board</strong> and warm{' '}
            <strong className="font-semibold text-white">pinewood</strong> — strong, sustainable and
            beautifully hand-built.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#structures" className="btn-primary">
              Explore our structures <ArrowRight size={18} />
            </a>
            <a
              href="#project"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              See featured project
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-2 text-sm text-cream-200/80">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-bamboo-300 text-bamboo-300" />
              ))}
            </div>
            Trusted by 150+ families & resorts across Karnataka
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          transition={{ delay: 1 }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-bark-900/20 px-5 py-5 text-center">
              <div className="font-display text-3xl font-semibold text-white">{s.value}</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wide text-cream-200/70">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream-100/70"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-cream-100/40 p-1">
          <div className="h-2 w-1 rounded-full bg-cream-100/70" />
        </div>
      </motion.div>
    </section>
  )
}
