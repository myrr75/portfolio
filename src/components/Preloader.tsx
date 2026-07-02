'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const seenKey = '__pl_seen'
    const finishedKey = '__pl_finished'
    const alreadyShown = sessionStorage.getItem(seenKey)

    if (alreadyShown) {
      sessionStorage.setItem(finishedKey, '1')
      setVisible(false)
      return
    }

    sessionStorage.setItem(seenKey, '1')
    const timer = setTimeout(() => {
      sessionStorage.setItem(finishedKey, '1')
      window.dispatchEvent(new Event('preloader:finished'))
      setVisible(false)
    }, 1900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: 'var(--bg)' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
        >
          <div className="flex flex-col items-center gap-7">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-light tracking-[0.22em] text-[2.2rem]"
              style={{ color: 'var(--text)' }}
            >
              alisa<motion.span style={{ color: 'var(--accent)' }}>.</motion.span>
            </motion.div>

            {/* Single expanding line */}
            <motion.div
              className="h-px rounded-full"
              style={{ background: 'var(--accent)', opacity: 0.7 }}
              initial={{ width: 0 }}
              animate={{ width: 100 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
