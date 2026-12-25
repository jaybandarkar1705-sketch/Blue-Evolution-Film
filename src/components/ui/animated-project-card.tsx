import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ProjectItem } from '@/data/projects'
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface AnimatedProjectCardProps {
  project: ProjectItem
  index: number
  onSelect: (project: ProjectItem) => void
  className?: string
}

export function AnimatedProjectCard({
  project,
  index,
  onSelect,
  className,
}: AnimatedProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.8,
        delay: Math.min(index * 0.08, 0.32),
        ease: CINEMATIC_EASE,
      }}
      className={cn('group relative flex flex-col', className)}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block w-full overflow-hidden border border-[#080808]/14 bg-[#F5F3EF] text-left transition-colors duration-500 hover:border-[#C5A46D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]"
      >
        {/* Image Frame */}
        <div className={cn('relative w-full overflow-hidden bg-[#080808]', project.aspectClass)}>
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />

          {/* Cinematic gradient overlay over the still */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-[#080808]/35 to-transparent opacity-80 transition-opacity duration-500 md:opacity-70 md:group-hover:opacity-95"
          />

          {/* Top left slate index */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#080808]/82 px-3 py-1 backdrop-blur-xs">
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C5A46D]">
              {project.code}
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#F5F3EF]/85">
              {project.category}
            </span>
          </div>

          {/* Desktop overlay typography & hover indicator */}
          <div className="hidden md:flex absolute inset-x-0 bottom-0 flex-col justify-end p-6 lg:p-7">
            <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
              <p className="mb-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C5A46D]">
                {project.placeholderTag}
              </p>
              <h3 className="font-display text-2xl font-normal tracking-wide text-[#F5F3EF] lg:text-3xl">
                {project.title}
              </h3>
            </div>

            <div className="mt-3 flex items-center gap-2 opacity-0 translate-y-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5A46D]">
                View Project
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#C5A46D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Mobile always-visible editorial metadata bar on Warm Ivory */}
        <div className="flex flex-col gap-2 border-t border-[#080808]/10 bg-[#F5F3EF] p-5 md:hidden">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A6C38]">
              {project.placeholderTag}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#080808]">
              View Project
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6C38]" aria-hidden="true" />
            </span>
          </div>
          <h3 className="font-display text-2xl font-normal tracking-wide text-[#080808]">
            {project.title}
          </h3>
          <p className="text-xs leading-relaxed text-[#524E48]">{project.summary}</p>
        </div>
      </button>
    </motion.article>
  )
}
