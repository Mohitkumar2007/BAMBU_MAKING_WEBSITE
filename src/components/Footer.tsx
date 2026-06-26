import { Leaf, Phone, Mail, MapPin, ArrowUp } from 'lucide-react'
import { BRAND, STRUCTURES } from '../data/site'

export default function Footer() {
  return (
    <footer className="relative bg-bark-900 pt-16 text-cream-200/80">
      <div className="container-x">
        <div className="grid gap-12 pb-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/bambu-logo.jpg" alt="BAMBU" className="h-12 w-auto rounded-md" />
              <span className="text-xl font-bold text-white">
                BAMBU<span className="text-bamboo-400"> MAKING</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs leading-relaxed text-cream-200/60">
              {BRAND.tagline} Crafting sustainable bamboo & pinewood homes across Karnataka since{' '}
              {BRAND.established}.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-bamboo-600/15 px-4 py-2 text-sm font-medium text-bamboo-300">
              <Leaf size={15} /> Carbon-negative construction
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white">Structures</h4>
            <ul className="mt-4 space-y-2.5">
              {STRUCTURES.map((s) => (
                <li key={s.id}>
                  <a href="#structures" className="transition-colors hover:text-bamboo-300">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'About us', href: '#about' },
                { label: 'Our materials', href: '#materials' },
                { label: 'How we work', href: '#process' },
                { label: 'Featured project', href: '#project' },
                { label: 'Get a quote', href: '#contact' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-bamboo-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Reach us</h4>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-bamboo-400" />
                <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="hover:text-bamboo-300">
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-bamboo-400" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-bamboo-300">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-bamboo-400" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-sm sm:flex-row">
          <p className="text-cream-200/50">
            © {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
          </p>
          <p className="text-cream-200/50">
            Designed by {BRAND.architect} · Hand-built with bamboo 🎋
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 font-medium text-cream-100 transition-colors hover:bg-bamboo-600 hover:text-white"
          >
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
