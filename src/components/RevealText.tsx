'use client'

import { motion, type Variants } from 'framer-motion'
import { type ElementType } from 'react'

interface RevealTextProps {
  children: string
  as?: ElementType
  className?: string
  style?: React.CSSProperties
  delay?: number
  /** Stagger between words in seconds. */
  stagger?: number
}

const container = (delay: number, stagger: number): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
})

const word: Variants = {
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

/**
 * Splits a string into words and reveals them upward, word by word,
 * when scrolled into view. Each word sits in an overflow-hidden mask.
 * Wrap a phrase in "**...**" to tint it with the accent color.
 */
export function RevealText({
  children,
  as = 'span',
  className,
  style,
  delay = 0,
  stagger = 0.06,
}: RevealTextProps) {
  const MotionTag = motion(as as ElementType)
  const words = children.split(' ')

  let accentOpen = false
  const parsed = words.map((raw) => {
    let text = raw
    if (text.startsWith('**')) {
      text = text.slice(2)
      accentOpen = true
    }
    const isAccent = accentOpen
    if (text.endsWith('**')) {
      text = text.slice(0, -2)
      accentOpen = false
    }
    return { text, accent: isAccent }
  })

  return (
    <MotionTag
      className={className}
      style={style}
      variants={container(delay, stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      {parsed.map((p, i) => (
        <span
          key={i}
          className="inline-flex overflow-hidden"
          style={{
            paddingBottom: '0.12em',
            marginBottom: '-0.12em',
            marginRight: i < parsed.length - 1 ? '0.28em' : 0,
          }}
        >
          <motion.span
            variants={word}
            className="inline-block"
            style={p.accent ? { color: 'var(--accent)' } : undefined}
          >
            {p.text}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
