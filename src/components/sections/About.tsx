import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { TextReveal } from '@/components/ui/text-reveal'
import {
  CINEMATIC_EASE,
  VIEWPORT_ONCE,
  fadeUpVariants,
  imageRevealVariants,
  staggerContainerVariants,
} from '@/lib/motion'

interface AboutProps {
  studioImage: string
}

const PILLARS = [
  'MUSIC VIDEOS',
  'SHORT FILMS',
  'WEB SERIES',
  'FEATURE FILMS',
]

export function About({ studioImage }: AboutProps) {
  const imageContainerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [-22, 22])

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[#080808]/10 bg-[#F5F3EF] py-24 text-[#121212] sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Slate Label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mb-10 flex items-center justify-between border-b border-[#080808]/12 pb-5 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8A6C38]">
            <span className="h-px w-4 bg-[#C5A46D]" aria-hidden="true" />
            01 / THE STUDIO
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#524E48]">
            MUMBAI, INDIA
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-6">
            <TextReveal
              as="h2"
              lines={["WE DON'T JUST", 'CREATE FILMS.', 'WE CREATE EXPERIENCES.']}
              className="font-display text-4xl font-normal uppercase leading-[1.02] tracking-wide text-[#080808] sm:text-5xl lg:text-6xl"
            />
            <span id="about-heading" className="sr-only">
              We don&apos;t just create films. We create experiences.
            </span>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={staggerContainerVariants}
              className="mt-8 space-y-6"
            >
              <motion.p
                variants={fadeUpVariants}
                className="text-base leading-relaxed text-[#121212] sm:text-lg"
              >
                Blue Evolution Films brings ideas to life through visual
                storytelling, creative direction and cinematic production.
              </motion.p>

              <motion.p
                variants={fadeUpVariants}
                className="text-sm leading-relaxed text-[#524E48] sm:text-base"
              >
                We transform ideas into powerful visual stories through creativity,
                technology and cinematic storytelling — shaping every frame with
                deliberate rhythm, light, and emotional resonance.
              </motion.p>

              {/* Editorial Discipline Strip */}
              <motion.div
                variants={fadeUpVariants}
                className="border-t border-[#080808]/12 pt-6"
              >
                <p className="mb-3 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#524E48]">
                  Core Disciplines
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                  {PILLARS.map((pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#121212]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />
                      {pillar}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Masked Reveal + Subtle Parallax Production Still */}
          <div ref={imageContainerRef} className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={imageRevealVariants}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#080808]/15 bg-[#080808]"
            >
              <motion.img
                src={studioImage}
                alt="Blue Evolution Films soundstage cinematography setup with overhead volumetric spotlights in Mumbai"
                loading="lazy"
                decoding="async"
                style={prefersReducedMotion ? undefined : { y: imageY }}
                className="h-[112%] w-full -translate-y-[6%] object-cover will-change-transform"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent"
              />

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.7, delay: 0.3, ease: CINEMATIC_EASE }}
                className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F5F3EF]/85">
                  MUMBAI SOUNDSTAGE · BEF
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
                  24 FPS · ANAMORPHIC
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
