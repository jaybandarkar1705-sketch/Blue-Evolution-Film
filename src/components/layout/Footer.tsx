import { ArrowUp } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { BefMark } from '@/components/layout/Navbar'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  const prefersReducedMotion = useReducedMotion()
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#080808] text-[#F5F3EF]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        {/* Closing Credits Header */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BefMark />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#F5F3EF]">
                  BLUE EVOLUTION FILMS
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[#858585]">
                  MUMBAI, MAHARASHTRA, INDIA
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-sm font-display text-2xl font-light leading-snug text-[#F5F3EF]/90">
              Stories that move.
              <br />
              <span className="text-[#C5A46D]">Cinema that stays.</span>
            </p>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]">
              Index
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-y-3 gap-x-6 sm:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block text-xs uppercase tracking-[0.2em] text-[#F5F3EF]/75 transition-colors duration-300 hover:text-[#C5A46D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Editable Placeholders */}
          <div className="md:col-span-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]">
              Studio Desk (Placeholder Details)
            </p>
            <div className="mt-5 space-y-4 text-xs leading-relaxed text-[#F5F3EF]/80">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                  General Enquiries
                </p>
                <p className="mt-1 text-[#F5F3EF]">
                  contact@blueevolutionfilms.example
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                  Social Channel (Placeholder)
                </p>
                <a
                  href="#contact"
                  className="mt-1 inline-block text-[#C5A46D] underline-offset-4 hover:underline"
                >
                  Instagram — @blueevolutionfilms (Placeholder)
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                  Production Base
                </p>
                <p className="mt-1 text-[#F5F3EF]/80">
                  Mumbai, Maharashtra, India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="flex flex-col items-start justify-between gap-6 pt-8 sm:flex-row sm:items-center">
          <div className="space-y-1 text-[10px] uppercase tracking-[0.2em] text-[#858585]">
            <p>
              &copy; {currentYear} BLUE EVOLUTION FILMS (BEF). ALL RIGHTS RESERVED.
            </p>
            <p>FRONTEND CONCEPT DEMONSTRATION BY NEXVORA DIGITAL STUDIO</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-[44px] items-center gap-3 border border-white/15 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-[#F5F3EF]/85 transition-colors duration-300 hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
