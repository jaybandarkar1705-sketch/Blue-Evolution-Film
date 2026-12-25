import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const VolumetricStudioCanvas = lazy(() => import('./volumetric-studio-canvas'))

interface VolumetricStudioProps {
  children?: ReactNode
  className?: string
  onLightingReady?: () => void
}

function FallbackVolumetricStage({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#080808]">
      <motion.div
        initial={{ opacity: reducedMotion ? 0.85 : 0 }}
        animate={{
          opacity: reducedMotion ? 0.85 : [0, 0.35, 0.16, 0.78, 0.56, 0.9],
        }}
        transition={{
          duration: 1.5,
          delay: 0.35,
          times: [0, 0.12, 0.22, 0.4, 0.55, 1],
          ease: 'easeOut',
        }}
        className="absolute -top-24 left-1/2 h-[88vh] w-[92vw] max-w-[680px] -translate-x-1/2"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 142deg, rgba(242,222,192,0.16) 172deg, rgba(197,164,109,0.22) 180deg, rgba(242,222,192,0.16) 188deg, transparent 218deg)',
          filter: 'blur(22px)',
        }}
      />

      <motion.div
        initial={{ opacity: reducedMotion ? 0.6 : 0 }}
        animate={{ opacity: reducedMotion ? 0.6 : [0, 0.25, 0.12, 0.65] }}
        transition={{ duration: 1.4, delay: 0.75, ease: 'easeOut' }}
        className="absolute -top-20 left-[18%] h-[78vh] w-[62vw] max-w-[460px] -translate-x-1/2 -rotate-12"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 152deg, rgba(197,164,109,0.16) 180deg, transparent 208deg)',
          filter: 'blur(28px)',
        }}
      />

      <motion.div
        initial={{ opacity: reducedMotion ? 0.55 : 0 }}
        animate={{ opacity: reducedMotion ? 0.55 : [0, 0.2, 0.5] }}
        transition={{ duration: 1.3, delay: 1.05, ease: 'easeOut' }}
        className="absolute -top-20 right-[18%] h-[78vh] w-[62vw] max-w-[460px] translate-x-1/2 rotate-12"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 154deg, rgba(201,211,222,0.12) 180deg, transparent 206deg)',
          filter: 'blur(28px)',
        }}
      />

      <div
        className="absolute bottom-0 left-1/2 h-40 w-[85vw] max-w-3xl -translate-x-1/2 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(197,164,109,0.14) 0%, rgba(8,8,8,0) 70%)',
        }}
      />
    </div>
  )
}

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function VolumetricStudio({
  children,
  className,
  onLightingReady,
}: VolumetricStudioProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [isVisible, setIsVisible] = useState(true)
  const [useLiteStage, setUseLiteStage] = useState(false)

  useEffect(() => {
    const evaluateDevice = () => {
      const narrowViewport = window.innerWidth < 640
      setUseLiteStage(narrowViewport || prefersReducedMotion || !isWebGLAvailable())
    }

    evaluateDevice()
    window.addEventListener('resize', evaluateDevice)
    return () => window.removeEventListener('resize', evaluateDevice)
  }, [prefersReducedMotion])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (useLiteStage) {
      const timer = window.setTimeout(() => onLightingReady?.(), 1200)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [useLiteStage, onLightingReady])

  const fallback = <FallbackVolumetricStage reducedMotion={prefersReducedMotion} />

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative h-full w-full overflow-hidden bg-[#080808]',
        className
      )}
    >
      {/* Lazy-loaded 3D WebGL Volumetric Studio or Lightweight Fallback */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {useLiteStage ? (
          fallback
        ) : (
          <WebGLErrorBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <VolumetricStudioCanvas
                isVisible={isVisible}
                onLightingReady={onLightingReady}
              />
            </Suspense>
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Subtle atmospheric vignette for editorial text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_45%,rgba(8,8,8,0.6)_90%,#080808_100%)]"
      />

      {/* Film-grain texture overlay */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 z-[2] opacity-[0.04]"
      />

      {/* Foreground Hero UI */}
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  )
}
