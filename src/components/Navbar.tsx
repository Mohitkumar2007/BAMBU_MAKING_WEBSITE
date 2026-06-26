import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { BRAND } from '../data/site'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Structures', href: '#structures' },
  { label: 'Materials', href: '#materials' },
  { label: 'Process', href: '#process' },
  { label: 'Project', href: '#project' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-100/85 backdrop-blur-md shadow-[0_1px_0_rgba(107,69,52,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/bambu-logo.jpg"
            alt="BAMBU logo"
            className="h-11 w-auto rounded-md"
          />
          <span className="hidden text-lg font-bold tracking-tight text-bark-800 sm:block">
            BAMBU<span className="text-bamboo-600"> MAKING</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-bark-700 transition-colors hover:text-bamboo-700"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-bamboo-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a href="#contact" className="hidden btn-primary lg:inline-flex">
          <Phone size={16} /> Get a Quote
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-bark-200 p-2.5 text-bark-800 lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-bark-100 bg-cream-100/95 backdrop-blur-md lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-bark-800 hover:bg-bamboo-50"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2"
              >
                <Phone size={16} /> Get a Quote · {BRAND.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
