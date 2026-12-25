import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface ParallaxImageItem {
  src: string
  alt: string
  label?: string
}

interface ZoomParallaxProps {
  images: ParallaxImageItem[]
  className?: string
}

// Preserves @shaban/components/zoom-parallax scroll-scaling behavior adapted for responsive viewports
export function ZoomParallax({ images, className }: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  })

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4])
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5])
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6])
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8])
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9])
  const captionOpacity = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [1, 0.2, 0, 0])

  const frames = [
    {
      scale: scale4,
      wrapperClass: 'h-[24vh] w-[42vw] sm:h-[25vh] sm:w-[28vw] md:w-[25vw]',
      isCenter: true,
    },
    {
      scale: scale5,
      wrapperClass:
        '-top-[26vh] left-[12vw] h-[22vh] w-[36vw] sm:-top-[30vh] sm:left-[5vw] sm:h-[30vh] sm:w-[35vw]',
      isCenter: false,
    },
    {
      scale: scale6,
      wrapperClass:
        '-top-[12vh] -left-[28vw] h-[28vh] w-[30vw] sm:-top-[10vh] sm:-left-[25vw] sm:h-[45vh] sm:w-[20vw]',
      isCenter: false,
    },
    {
      scale: scale5,
      wrapperClass:
        'left-[30vw] h-[20vh] w-[32vw] sm:left-[27.5vw] sm:h-[25vh] sm:w-[25vw]',
      isCenter: false,
    },
    {
      scale: scale6,
      wrapperClass:
        'top-[25vh] left-[10vw] h-[20vh] w-[34vw] sm:top-[27.5vh] sm:left-[5vw] sm:h-[25vh] sm:w-[20vw]',
      isCenter: false,
    },
    {
      scale: scale8,
      wrapperClass:
        'top-[24vh] -left-[24vw] h-[20vh] w-[36vw] sm:top-[27.5vh] sm:-left-[22.5vw] sm:h-[25vh] sm:w-[30vw]',
      isCenter: false,
    },
    {
      scale: scale9,
      wrapperClass:
        'top-[21vh] left-[28vw] h-[15vh] w-[26vw] sm:top-[22.5vh] sm:left-[25vw] sm:h-[15vh] sm:w-[15vw]',
      isCenter: false,
    },
  ]

  if (prefersReducedMotion) {
    return (
      <div className={cn('mx-auto max-w-7xl px-6 py-12', className)}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.slice(0, 7).map((image, index) => (
            <figure
              key={`${image.alt}-${index}`}
              className={cn(
                'relative overflow-hidden border border-white/10 bg-[#111111]',
                index === 0 && 'sm:col-span-2 lg:col-span-2'
              )}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-video h-full w-full object-cover"
              />
              {image.label && (
                <figcaption className="border-t border-white/10 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#858585]">
                  {image.label}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={container}
      className={cn('relative h-[220vh] w-full md:h-[300vh]', className)}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080808]">
        {images.slice(0, 7).map((image, index) => {
          const frame = frames[index]
          if (!frame) return null

          return (
            <motion.div
              key={`${image.alt}-${index}`}
              style={{ scale: frame.scale }}
              className="absolute inset-0 flex h-full w-full items-center justify-center will-change-transform"
            >
              <div
                className={cn(
                  'relative overflow-hidden border border-white/10 bg-[#111111] shadow-2xl',
                  frame.wrapperClass
                )}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent"
                />
              </div>
            </motion.div>
          )
        })}

        {/* Subtle frame-counter hint that fades cleanly as user enters center frame */}
        <motion.div
          style={{ opacity: captionOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex items-center justify-center px-6"
        >
          <div className="flex items-center gap-3 border border-white/10 bg-[#080808]/80 px-4 py-2 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#F5F3EF]/80">
              Scroll To Enter Frame — 07 Production Reels
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
