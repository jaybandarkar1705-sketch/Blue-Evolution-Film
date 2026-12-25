import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { CINEMATIC_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface TextRevealProps {
  lines: string[]
  className?: string
  lineClassName?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  mode?: 'mount' | 'inView'
  delay?: number
  staggerDelay?: number
}

export function TextReveal({
  lines,
  className,
  lineClassName,
  as = 'div',
  mode = 'inView',
  delay = 0,
  staggerDelay = 0.09,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const Component = as

  if (prefersReducedMotion) {
    return (
      <Component className={className}>
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className={cn('block', lineClassName)}>
            {line}
          </span>
        ))}
      </Component>
    )
  }

  const lineVariants: Variants = {
    hidden: {
      y: '108%',
      opacity: 0,
    },
    visible: (index: number) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.85,
        delay: delay + index * staggerDelay,
        ease: CINEMATIC_EASE,
      },
    }),
  }

  return (
    <motion.div
      initial="hidden"
      {...(mode === 'mount'
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 0.1 },
          })}
    >
      <Component className={className}>
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block overflow-hidden">
            <motion.span
              custom={index}
              variants={lineVariants}
              className={cn('block will-change-transform', lineClassName)}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Component>
    </motion.div>
  )
}
