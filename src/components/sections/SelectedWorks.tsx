import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { ZoomParallax } from '@/components/ui/zoom-parallax'
import type { ParallaxImageItem } from '@/components/ui/zoom-parallax'
import { TextReveal } from '@/components/ui/text-reveal'
import { AnimatedProjectCard } from '@/components/ui/animated-project-card'
import { MagneticButton } from '@/components/ui/magnetic-button'
import type { ProjectCategory, ProjectItem } from '@/data/projects'
import { PROJECT_CATEGORIES } from '@/data/projects'
import { CINEMATIC_EASE, VIEWPORT_ONCE, fadeUpVariants } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface SelectedWorksProps {
  parallaxImages: ParallaxImageItem[]
  projects: ProjectItem[]
  onInquireCategory: (projectType: string) => void
}

const CATEGORY_TO_INQUIRY_TYPE: Record<ProjectCategory, string> = {
  'MUSIC VIDEOS': 'Music Video',
  'SHORT FILMS': 'Short Film',
  'WEB SERIES': 'Web Series',
  'FEATURE FILMS': 'Feature Film',
}

export function SelectedWorks({
  parallaxImages,
  projects,
  onInquireCategory,
}: SelectedWorksProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | ProjectCategory>('ALL')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return projects
    return projects.filter((project) => project.category === activeCategory)
  }, [activeCategory, projects])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative border-t border-[#080808]/10 bg-[#EAE7E0] text-[#121212]"
    >
      {/* Editorial Intro Header (Soft Beige #EAE7E0) */}
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-14 sm:px-8 sm:pt-32 sm:pb-16 lg:px-10 lg:pt-40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mb-10 flex items-center justify-between border-b border-[#080808]/12 pb-5 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8A6C38]">
            <span className="h-px w-4 bg-[#C5A46D]" aria-hidden="true" />
            02 / SELECTED WORKS
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#524E48]">
            CINEMATIC PORTFOLIO
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <TextReveal
              as="h2"
              lines={['VISUAL STORIES.', 'UNFORGETTABLE MOMENTS.']}
              className="font-display text-4xl font-normal uppercase leading-[1.02] tracking-wide text-[#080808] sm:text-5xl lg:text-6xl"
            />
            <span id="works-heading" className="sr-only">
              Visual stories. Unforgettable moments.
            </span>
          </div>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUpVariants}
            className="text-sm leading-relaxed text-[#524E48] sm:text-base lg:col-span-5"
          >
            A collection of cinematic work and visual storytelling across music
            videos, short narratives, episodic series, and feature-length cinema.
          </motion.p>
        </div>
      </div>

      {/* Dedicated Cinematic Dark Zoom Parallax Band (#080808) */}
      <div className="border-y border-[#080808]/15 bg-[#080808] text-[#F5F3EF]">
        <ZoomParallax images={parallaxImages} />
      </div>

      {/* Selected Projects Gallery (Soft Beige #EAE7E0) */}
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#080808]/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#8A6C38]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" aria-hidden="true" />
              PRODUCTION REEL ARCHIVE
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#524E48]">
              Editable Showcase Concepts — Replaceable with Verified BEF Productions
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {(['ALL', ...PROJECT_CATEGORIES] as const).map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'relative min-h-[40px] border px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]',
                    isActive
                      ? 'border-[#080808] bg-[#080808] text-[#C5A46D]'
                      : 'border-[#080808]/15 bg-[#F5F3EF]/85 text-[#3F3D39] hover:border-[#C5A46D] hover:text-[#080808]'
                  )}
                >
                  {cat === 'ALL' ? 'ALL WORKS' : cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Varied Editorial Project Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          {filteredProjects.map((project, index) => (
            <AnimatedProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
              className={project.gridClass}
            />
          ))}
        </div>
      </div>

      {/* Editorial Project Concept Detail Modal (Screening Room) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/90 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, transition: { duration: 0.18 } }
              }
              transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#111111] text-[#F5F3EF]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-[#080808]/80 text-[#F5F3EF] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="aspect-video w-full overflow-hidden border-b border-white/10 bg-[#080808]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    {selectedProject.code} · {selectedProject.category}
                  </span>
                  <span className="border border-white/10 bg-[#191919] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#858585]">
                    {selectedProject.placeholderTag}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-display text-3xl font-light uppercase tracking-wide text-[#F5F3EF] sm:text-4xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#F5F3EF]/80 sm:text-base">
                  {selectedProject.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                      Format
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#F5F3EF]">
                      {selectedProject.formatSpec}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                      Production Base
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#F5F3EF]">
                      Mumbai, India
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                      Entry Status
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#C5A46D]">
                      Editable Showcase Slot
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <MagneticButton
                    variant="primary"
                    onClick={() => {
                      const inquiryType =
                        CATEGORY_TO_INQUIRY_TYPE[selectedProject.category]
                      setSelectedProject(null)
                      onInquireCategory(inquiryType)
                    }}
                  >
                    <span>INQUIRE ABOUT THIS FORMAT</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="min-h-[44px] px-4 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#858585] transition-colors hover:text-[#F5F3EF]"
                  >
                    CLOSE PREVIEW
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
