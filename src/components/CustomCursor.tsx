'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

type CursorMode = 'default' | 'link' | 'view' | 'play'

const LABELS: Partial<Record<CursorMode, string>> = {
  view: 'смотреть',
  play: '▶',
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const [visible, setVisible] = useState(false)
  const [down, setDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // Soft trailing ring
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.6 })

  useEffect(() => {
    // Only on fine pointers (mouse) and when motion is allowed
    const canUseCustomCursor = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 769px)'
    ).matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canUseCustomCursor || reduce) return

    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)

      const target = (e.target as HTMLElement)?.closest<HTMLElement>(
        '[data-cursor], a, button'
      )
      const next: CursorMode = target
        ? ((target.dataset.cursor as CursorMode) ?? 'link')
        : 'default'
      setMode((prev) => (prev === next ? prev : next))
    }

    const leave = () => setVisible(false)
    const enter = () => setVisible(true)
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseleave', leave)
    document.addEventListener('mouseenter', enter)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!enabled) return null

  const label = LABELS[mode]
  const isActive = mode !== 'default'

  return (
    <>
      {/* Center dot — snappy, follows exactly */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full"
        style={{
          x,
          y,
          background: 'var(--accent)',
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isActive ? 6 : 7,
          height: isActive ? 6 : 7,
          opacity: visible ? (isActive ? 0.9 : 1) : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />

      {/* Trailing ring — grows and shows a label on interactive targets */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          border: '1px solid var(--accent)',
        }}
        animate={{
          width: label ? 66 : isActive ? 46 : 30,
          height: label ? 66 : isActive ? 46 : 30,
          opacity: visible ? (isActive ? 1 : 0.45) : 0,
          scale: down ? 0.82 : 1,
          background: label ? 'var(--accent)' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
              className="select-none text-[10px] font-medium uppercase tracking-wide"
              style={{ color: '#fff' }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
