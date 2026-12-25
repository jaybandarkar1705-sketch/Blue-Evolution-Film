import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  variant?: 'primary' | 'outline' | 'ghost'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  ariaLabel?: string
}

export function MagneticButton({
  children,
  className,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = containerRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const relX = event.clientX - (rect.left + rect.width / 2)
    const relY = event.clientY - (rect.top + rect.height / 2)
    setOffset({
      x: Math.max(-7, Math.min(7, relX * 0.16)),
      y: Math.max(-5, Math.min(5, relY * 0.16)),
    })
  }

  const resetOffset = () => {
    setOffset({ x: 0, y: 0 })
  }

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D] disabled:cursor-not-allowed disabled:opacity-50 min-h-[44px]'

  const variantStyles = {
    primary:
      'border border-[#C5A46D] bg-[#C5A46D] text-[#080808] hover:bg-[#d4b684] hover:border-[#d4b684]',
    outline:
      'border border-[#F5F3EF]/25 bg-[#080808]/40 text-[#F5F3EF] hover:border-[#C5A46D] hover:text-[#C5A46D]',
    ghost:
      'border border-transparent text-[#F5F3EF] hover:text-[#C5A46D]',
  }[variant]

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  )

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOffset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          className={cn(baseStyles, variantStyles, className)}
        >
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={cn(baseStyles, variantStyles, className)}
        >
          {inner}
        </button>
      )}
    </motion.div>
  )
}
