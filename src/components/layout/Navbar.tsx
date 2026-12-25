import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CINEMATIC_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface NavLinkItem {
  id: string
  label: string
  href: string
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'works', label: 'WORKS', href: '#works' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
]

export function BefMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={cn('h-7 w-7 shrink-0', className)}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        stroke="#C5A46D"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <path
        d="M8 8H28M8 28H28"
        stroke="#F5F3EF"
        strokeOpacity="0.28"
        strokeWidth="0.75"
      />
      <text
        x="18"
        y="21.5"
        textAnchor="middle"
        fill="#C5A46D"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1.6"
      >
        BEF
      </text>
    </svg>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['home', 'about', 'works', 'services', 'process', 'contact']
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id === 'process' ? 'services' : id)
          }
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleLinkClick = (href: string) => {
    setMobileOpen(false)
    const targetId = href.replace('#', '')
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    }
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          scrolled
            ? 'border-b border-white/10 bg-[#080808]/92 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('#home')
            }}
            className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]"
            aria-label="Blue Evolution Films Home"
          >
            <BefMark className="transition-transform duration-500 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5F3EF] sm:text-xs">
                BLUE EVOLUTION FILMS
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em] text-[#858585]">
                Mumbai · India
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item.href)
                  }}
                  className={cn(
                    'group relative py-1 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]',
                    isActive
                      ? 'text-[#C5A46D]'
                      : 'text-[#F5F3EF]/80 hover:text-[#F5F3EF]'
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#C5A46D] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    )}
                  />
                </a>
              )
            })}

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleLinkClick('#contact')
              }}
              className="ml-2 inline-flex min-h-[40px] items-center border border-[#C5A46D]/60 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A46D] transition-all duration-300 hover:border-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#080808] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]"
            >
              LET&apos;S COLLABORATE
            </a>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#080808]/60 text-[#F5F3EF] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Cinematic Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] px-6 pt-28 pb-10 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
            />

            <nav className="relative z-10 flex flex-col gap-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#858585]">
                Navigation — Blue Evolution Films
              </p>

              <ul className="flex flex-col border-t border-white/10">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id
                  return (
                    <motion.li
                      key={item.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      transition={{
                        duration: 0.45,
                        delay: 0.06 * idx,
                        ease: CINEMATIC_EASE,
                      }}
                      className="border-b border-white/10"
                    >
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault()
                          handleLinkClick(item.href)
                        }}
                        className="flex min-h-[56px] items-center justify-between py-3"
                      >
                        <span
                          className={cn(
                            'font-display text-3xl font-light tracking-wide transition-colors sm:text-4xl',
                            isActive ? 'text-[#C5A46D]' : 'text-[#F5F3EF]'
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="font-mono-tech text-xs text-[#858585]">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, delay: 0.22, ease: CINEMATIC_EASE }}
              className="relative z-10 flex flex-col gap-5"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick('#contact')
                }}
                className="flex min-h-[48px] w-full items-center justify-center border border-[#C5A46D] bg-[#C5A46D] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#080808]"
              >
                LET&apos;S COLLABORATE
              </a>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                <span>Mumbai, Maharashtra, India</span>
                <span>BEF Studio</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
