import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { TextReveal } from '@/components/ui/text-reveal'
import { CINEMATIC_EASE, VIEWPORT_ONCE, fadeUpVariants } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface ProcessStep {
  number: string
  title: string
  description: string
  deliverable: string
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'CONCEPT',
    description: 'Understanding the story, vision and creative direction.',
    deliverable: 'Treatment · Narrative Arc · Visual Mood',
  },
  {
    number: '02',
    title: 'PRE-PRODUCTION',
    description: 'Planning, scripting, storyboarding and preparation.',
    deliverable: 'Scripting · Casting · Storyboards · Tech Scouts',
  },
  {
    number: '03',
    title: 'PRODUCTION',
    description: 'Capturing the vision through cinematography and direction.',
    deliverable: 'Principal Photography · Lighting · Sound Capture',
  },
  {
    number: '04',
    title: 'POST-PRODUCTION',
    description: 'Editing, sound design, colour grading and finishing.',
    deliverable: 'Editorial Cut · Foley & Score · DI Colour Grade',
  },
  {
    number: '05',
    title: 'FINAL DELIVERY',
    description: 'Delivering the completed visual experience.',
    deliverable: 'Cinema & Broadcast Masters · Digital Delivery',
  },
]

export function Process() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  })

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      PROCESS_STEPS.length - 1,
      Math.max(0, Math.floor(latest * PROCESS_STEPS.length))
    )
    setActiveStep(idx)
  })

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative border-t border-[#080808]/10 bg-[#F5F3EF] py-24 text-[#121212] sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mb-10 flex items-center justify-between border-b border-[#080808]/12 pb-5 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8A6C38]">
            <span className="h-px w-4 bg-[#C5A46D]" aria-hidden="true" />
            04 / OUR PROCESS
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#524E48]">
            STUDIO WORKFLOW
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <TextReveal
                as="h2"
                lines={['EVERY FRAME', 'HAS A PURPOSE.']}
                className="font-display text-4xl font-normal uppercase leading-[1.02] tracking-wide text-[#080808] sm:text-5xl lg:text-6xl"
              />
              <span id="process-heading" className="sr-only">
                Every frame has a purpose.
              </span>

              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                variants={fadeUpVariants}
                className="mt-6 max-w-md text-sm leading-relaxed text-[#524E48] sm:text-base"
              >
                From the first page of a treatment to the final theatre-grade
                master, every phase is structured to protect the story&apos;s
                intent.
              </motion.p>

              {/* Active Phase Telemetry */}
              <div className="mt-10 hidden border border-[#080808]/12 border-t-2 border-t-[#C5A46D] bg-[#EAE7E0]/75 p-5 lg:block">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#524E48]">
                  Active Stage
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-display text-2xl font-normal text-[#080808]">
                    {PROCESS_STEPS[activeStep]?.title}
                  </span>
                  <span className="font-mono-tech text-xs text-[#8A6C38]">
                    {PROCESS_STEPS[activeStep]?.number} / 05
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Editorial Timeline */}
          <div ref={timelineRef} className="relative pl-8 sm:pl-12 lg:col-span-7">
            {/* Base & Scroll-Animated Gold Progress Line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-px bg-[#080808]/12 sm:left-4"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? { scaleY: 1 }
                    : { scaleY: lineScaleY }
                }
                className="h-full w-full origin-top bg-[#C5A46D]"
              />
            </div>

            <div className="space-y-12 sm:space-y-16">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index <= activeStep
                return (
                  <motion.article
                    key={step.number}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.75,
                      delay: Math.min(index * 0.08, 0.25),
                      ease: CINEMATIC_EASE,
                    }}
                    className="relative border-b border-[#080808]/12 pb-10 last:border-b-0 last:pb-0"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-1.5 -left-[25px] flex h-3 w-3 items-center justify-center rounded-full border transition-colors duration-500 sm:-left-[37px]',
                        isActive
                          ? 'border-[#C5A46D] bg-[#C5A46D]'
                          : 'border-[#080808]/25 bg-[#F5F3EF]'
                      )}
                    />

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            'font-mono-tech text-xs tracking-[0.22em] transition-colors duration-500',
                            isActive ? 'text-[#8A6C38]' : 'text-[#524E48]'
                          )}
                        >
                          {step.number}
                        </span>
                        <h3 className="font-display text-2xl font-normal uppercase tracking-wide text-[#080808] sm:text-3xl">
                          {step.title}
                        </h3>
                      </div>

                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#524E48]">
                        PHASE {step.number}
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#3F3D39] sm:text-base">
                      {step.description}
                    </p>

                    <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#524E48]">
                      {step.deliverable}
                    </p>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
