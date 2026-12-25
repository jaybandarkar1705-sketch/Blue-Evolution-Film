import type { Variants } from 'framer-motion'

export const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as const
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.1,
} as const

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: CINEMATIC_EASE,
    },
  }),
}

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

export const textMaskVariants: Variants = {
  hidden: {
    y: '108%',
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: CINEMATIC_EASE,
    },
  }),
}

export const imageRevealVariants: Variants = {
  hidden: {
    clipPath: 'inset(10% 0% 0% 0%)',
    scale: 1.15,
    opacity: 0.4,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.05,
      ease: CINEMATIC_EASE,
    },
  },
}

export const dividerRevealVariants: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.9,
      ease: CINEMATIC_EASE,
    },
  },
}
