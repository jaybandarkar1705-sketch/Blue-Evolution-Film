import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { VolumetricStudio } from '@/components/ui/volumetric-studio'
import { TextReveal } from '@/components/ui/text-reveal'
import { MagneticButton } from '@/components/ui/magnetic-button'
import { CINEMATIC_EASE } from '@/lib/motion'

export function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <section
      id="home"
      aria-label="Blue Evolution Films Studio Hero"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#080808] sm:min-h-[640px]"
    >
      <VolumetricStudio className="h-full w-full">
        {/* Subtle readability scrim behind center typography while preserving volumetric beams */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,8,0.52)_0%,rgba(8,8,8,0.2)_48%,transparent_76%)]"
        />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-5 pt-16 pb-20 text-center sm:px-8 lg:px-10">
          {/* Phase 1 — Subtle Dark Intro Studio Pulse (exits cleanly before Phase 3) */}
          {!prefersReducedMotion && (
            <motion.div
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: 0.3, ease: CINEMATIC_EASE }}
              aria-hidden="true"
              className="pointer-events-none absolute top-24 left-1/2 flex -translate-x-1/2 items-center gap-2.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#858585]">
                Stage Powering On
              </span>
            </motion.div>
          )}

          {/* Phase 3 — Location Label */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: prefersReducedMotion ? 0 : 0.45,
              ease: CINEMATIC_EASE,
            }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-6 bg-[#C5A46D]/60 sm:w-10" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.34em] text-[#C5A46D] sm:text-xs">
              MUMBAI, INDIA
            </span>
            <span className="h-px w-6 bg-[#C5A46D]/60 sm:w-10" />
          </motion.div>

          {/* Phase 3 — Main Brand Headline */}
          <TextReveal
            as="h1"
            mode="mount"
            delay={prefersReducedMotion ? 0 : 0.58}
            staggerDelay={0.1}
            lines={['BLUE EVOLUTION', 'FILMS']}
            className="font-display text-[clamp(2rem,8.5vw,6.5rem)] font-light uppercase leading-[0.95] tracking-[0.06em] text-[#F5F3EF]"
          />

          {/* Phase 3 — Primary Tagline */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: prefersReducedMotion ? 0 : 0.88,
              ease: CINEMATIC_EASE,
            }}
            className="mt-5 font-mono-tech text-xs uppercase tracking-[0.26em] text-[#C5A46D] sm:mt-6 sm:text-sm sm:tracking-[0.32em]"
          >
            STORIES THAT MOVE. CINEMA THAT STAYS.
          </motion.p>

          {/* Phase 4 — Supporting Description */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: prefersReducedMotion ? 0 : 1.08,
              ease: CINEMATIC_EASE,
            }}
            className="mt-5 max-w-xl space-y-1.5 text-sm leading-relaxed text-[#F5F3EF]/85 drop-shadow-[0_1px_12px_rgba(8,8,8,0.85)] sm:text-base"
          >
            <p>
              We transform ideas into powerful visual stories through creativity,
              technology and cinematic storytelling.
            </p>
            <p className="text-xs tracking-wide text-[#F5F3EF]/65 sm:text-sm">
              Creating music videos, short films, web series and cinematic experiences.
            </p>
          </motion.div>

          {/* Phase 5 — Dual Magnetic CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: prefersReducedMotion ? 0 : 1.28,
              ease: CINEMATIC_EASE,
            }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-5"
          >
            <MagneticButton
              variant="primary"
              onClick={() => scrollToSection('works')}
              className="w-full sm:w-auto"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto"
            >
              <span>LET&apos;S COLLABORATE</span>
            </MagneticButton>
          </motion.div>

          {/* Phase 6 — Minimal Scroll Indicator */}
          <motion.a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('about')
            }}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: prefersReducedMotion ? 0 : 1.5,
              ease: CINEMATIC_EASE,
            }}
            className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]"
          >
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.28em] text-[#858585] transition-colors group-hover:text-[#C5A46D]">
              SCROLL TO EXPLORE
            </span>
            <span className="relative h-8 w-px overflow-hidden bg-white/15">
              <motion.span
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? { y: '0%' }
                    : { y: ['-100%', '100%'] }
                }
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-x-0 top-0 h-1/2 w-full bg-[#C5A46D]"
              />
            </span>
          </motion.a>
        </div>
      </VolumetricStudio>
    </section>
  )
}
