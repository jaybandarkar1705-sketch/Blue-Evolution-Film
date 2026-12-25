import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CINEMATIC_EASE } from '@/lib/motion'

export function Preloader() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 320)
    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  const shouldRender = visible && !prefersReducedMotion

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
          className="pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#080808]"
        >
          <div className="film-grain pointer-events-none absolute inset-0 opacity-[0.045]" />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.38em] text-[#C5A46D]">
              BEF · MUMBAI
            </span>
            <div className="h-px w-36 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.48, ease: CINEMATIC_EASE }}
                className="h-full w-full bg-[#C5A46D]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
