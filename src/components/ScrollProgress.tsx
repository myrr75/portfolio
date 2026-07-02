'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin accent bar pinned to the top, filling as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[120] h-[2px] w-full origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
      }}
    />
  )
}
