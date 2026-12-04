// Shared Framer Motion variants — elegant, restrained, professional.
export const EASE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: i * 0.09 },
  }),
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.8, ease: EASE, delay: i * 0.1 },
  }),
}

export const scaleReveal = {
  hidden: { opacity: 0, scale: 0.96, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: i * 0.1 },
  }),
}

export const viewport = { once: true, amount: 0.25 }

export const cardHover = {
  rest: { y: 0, transition: { duration: 0.35, ease: EASE } },
  hover: { y: -4, transition: { duration: 0.35, ease: EASE } },
}

export const iconHover = {
  rest: { scale: 1, rotate: 0, transition: { duration: 0.3, ease: EASE } },
  hover: { scale: 1.08, rotate: -4, transition: { duration: 0.3, ease: EASE } },
}

export const badgePulse = {
  initial: { opacity: 0.85, scale: 0.98 },
  animate: {
    opacity: [0.85, 1, 0.85],
    scale: [0.98, 1.02, 0.98],
    transition: { duration: 2.8, ease: 'easeInOut', repeat: Infinity },
  },
}
