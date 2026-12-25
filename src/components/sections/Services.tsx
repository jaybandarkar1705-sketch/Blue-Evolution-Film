import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { TextReveal } from '@/components/ui/text-reveal'
import {
  CINEMATIC_EASE,
  VIEWPORT_ONCE,
  dividerRevealVariants,
  fadeUpVariants,
} from '@/lib/motion'
import { cn } from '@/lib/utils'

export interface ServiceItem {
  number: string
  title: string
  projectTypeValue: string
  description: string
  scope: string
  image: string
  alt: string
}

interface ServicesProps {
  services: ServiceItem[]
  onInquireService: (projectType: string) => void
}

export function Services({ services, onInquireService }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const activeService = services[activeIndex] ?? services[0]

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-white/10 bg-[#111111] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mb-10 flex items-center justify-between border-b border-white/10 pb-5 sm:mb-14"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#C5A46D]">
            03 / WHAT WE DO
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]">
            PRODUCTION CAPABILITIES
          </span>
        </motion.div>

        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <TextReveal
              as="h2"
              lines={['FROM CONCEPT', 'TO CINEMA.']}
              className="font-display text-4xl font-light uppercase leading-[1.02] tracking-wide text-[#F5F3EF] sm:text-5xl lg:text-6xl"
            />
            <span id="services-heading" className="sr-only">
              From concept to cinema.
            </span>
          </div>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUpVariants}
            className="text-sm leading-relaxed text-[#858585] sm:text-base lg:col-span-5"
          >
            End-to-end visual production tailored for artists, filmmakers,
            and narrative storytelling across every screen size.
          </motion.p>
        </div>

        {/* Editorial Rows + Sticky Preview Still */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Numbered Editorial Rows */}
          <div className="lg:col-span-7">
            {services.map((service, index) => {
              const isActive = index === activeIndex
              return (
                <div key={service.number} className="group relative">
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    variants={dividerRevealVariants}
                    className="h-px w-full origin-left bg-white/12"
                  />

                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => {
                      setActiveIndex(index)
                    }}
                    className="flex w-full flex-col gap-4 py-8 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D] sm:flex-row sm:items-start sm:gap-8 sm:py-9"
                  >
                    <span
                      className={cn(
                        'font-display text-4xl font-light leading-none transition-colors duration-300 sm:text-5xl',
                        isActive
                          ? 'text-[#C5A46D]'
                          : 'text-[#858585]/50 group-hover:text-[#C5A46D]'
                      )}
                    >
                      {service.number}
                    </span>

                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <h3
                          className={cn(
                            'text-sm font-medium uppercase tracking-[0.22em] transition-colors duration-300 sm:text-base',
                            isActive
                              ? 'text-[#F5F3EF]'
                              : 'text-[#F5F3EF]/80 group-hover:text-[#F5F3EF]'
                          )}
                        >
                          {service.title}
                        </h3>

                        <span
                          onClick={(e) => {
                            e.stopPropagation()
                            onInquireService(service.projectTypeValue)
                          }}
                          role="link"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              e.stopPropagation()
                              onInquireService(service.projectTypeValue)
                            }
                          }}
                          className={cn(
                            'inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] transition-all duration-300',
                            isActive
                              ? 'text-[#C5A46D] opacity-100'
                              : 'text-[#858585] opacity-75 group-hover:text-[#C5A46D] group-hover:opacity-100'
                          )}
                        >
                          <span>INQUIRE</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="max-w-xl text-sm leading-relaxed text-[#858585] transition-colors duration-300 group-hover:text-[#F5F3EF]/75">
                        {service.description}
                      </p>

                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]/75">
                        {service.scope}
                      </p>

                      {/* Mobile Inline Visual Frame for Active Row */}
                      {isActive && (
                        <div className="mt-4 overflow-hidden border border-white/10 bg-[#080808] lg:hidden">
                          <img
                            src={service.image}
                            alt={service.alt}
                            decoding="async"
                            className="aspect-video w-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              )
            })}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={dividerRevealVariants}
              className="h-px w-full origin-left bg-white/12"
            />
          </div>

          {/* Desktop Editorial Visual Frame */}
          {activeService && (
            <div className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-28 border border-white/10 bg-[#080808]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeService.number}
                      src={activeService.image}
                      alt={activeService.alt}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 1.06 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }
                      }
                      transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                      {activeService.number} / DISCIPLINE PREVIEW
                    </span>
                    <p className="mt-1.5 font-display text-2xl font-light text-[#F5F3EF]">
                      {activeService.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
