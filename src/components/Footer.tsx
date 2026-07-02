'use client'

import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer
      className="py-10 px-6 md:px-12 border-t"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-sm font-medium"
          style={{ color: 'var(--text)' }}
        >
          alisa<span style={{ color: 'var(--accent)' }}>.</span>
        </motion.span>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          Портфолио графического дизайнера · 2024
        </motion.p>
      </div>
    </footer>
  )
}
