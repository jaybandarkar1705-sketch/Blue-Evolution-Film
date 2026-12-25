import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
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
        initial={{ opacity: reducedMotion ? 0.9 : 0 }}
        animate={{
          opacity: reducedMotion ? 0.9 : [0, 0.45, 0.22, 0.85, 0.65, 0.95],
        }}
        transition={{
          duration: 1.4,
          delay: 0.25,
          times: [0, 0.12, 0.22, 0.4, 0.55, 1],
          ease: 'easeOut',
        }}
        className="absolute -top-24 left-1/2 h-[88vh] w-[96vw] max-w-[680px] -translate-x-1/2"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 142deg, rgba(242,222,192,0.22) 172deg, rgba(197,164,109,0.28) 180deg, rgba(242,222,192,0.22) 188deg, transparent 218deg)',
          filter: 'blur(20px)',
        }}
      />

      <motion.div
        initial={{ opacity: reducedMotion ? 0.7 : 0 }}
        animate={{ opacity: reducedMotion ? 0.7 : [0, 0.35, 0.18, 0.75] }}
        transition={{ duration: 1.3, delay: 0.55, ease: 'easeOut' }}
        className="absolute -top-20 left-[18%] h-[78vh] w-[62vw] max-w-[460px] -translate-x-1/2 -rotate-12"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 152deg, rgba(197,164,109,0.22) 180deg, transparent 208deg)',
          filter: 'blur(24px)',
        }}
      />

      <motion.div
        initial={{ opacity: reducedMotion ? 0.65 : 0 }}
        animate={{ opacity: reducedMotion ? 0.65 : [0, 0.28, 0.62] }}
        transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
        className="absolute -top-20 right-[18%] h-[78vh] w-[62vw] max-w-[460px] translate-x-1/2 rotate-12"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 154deg, rgba(184,203,224,0.18) 180deg, transparent 206deg)',
          filter: 'blur(24px)',
        }}
      />

      <div
        className="absolute bottom-0 left-1/2 h-40 w-[85vw] max-w-3xl -translate-x-1/2 rounded-full opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(197,164,109,0.18) 0%, rgba(8,8,8,0) 70%)',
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

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {}
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', onStoreChange)
  return () => mq.removeEventListener('change', onStoreChange)
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function useSystemReducedMotion(): boolean {
  const framerReduced = Boolean(useReducedMotion())
  const mediaReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  )
  return framerReduced || mediaReduced
}

export function VolumetricStudio({
  children,
  className,
  onLightingReady,
}: VolumetricStudioProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useSystemReducedMotion()
  const [inViewport, setInViewport] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )
  const [webglReady, setWebglReady] = useState(() =>
    typeof window !== 'undefined' ? isWebGLAvailable() : true
  )

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    onResize()
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onVisibilityChange = () => {
      setTabVisible(!document.hidden)
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting)
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Only bypass WebGL when reduced motion is requested or WebGL is unsupported/lost
  const useFallbackStage = prefersReducedMotion || !webglReady
  const isCanvasActive = inViewport && tabVisible

  useEffect(() => {
    if (useFallbackStage) {
      const timer = window.setTimeout(() => onLightingReady?.(), 900)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [useFallbackStage, onLightingReady])

  const fallback = <FallbackVolumetricStage reducedMotion={prefersReducedMotion} />

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative h-full w-full overflow-hidden bg-[#080808]',
        className
      )}
    >
      {/* 3D WebGL Volumetric Studio active across mobile, tablet, and desktop */}
      <div
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        aria-hidden="true"
      >
        {useFallbackStage ? (
          fallback
        ) : (
          <WebGLErrorBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <VolumetricStudioCanvas
                isVisible={isCanvasActive}
                isMobile={isMobile}
                onLightingReady={onLightingReady}
                onContextLost={() => setWebglReady(false)}
              />
            </Suspense>
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Subtle atmospheric vignette for editorial text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_48%,rgba(8,8,8,0.58)_92%,#080808_100%)]"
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
