'use client'

import { motion } from 'framer-motion'

export function AbstractArt() {
  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto select-none" aria-hidden>
      <svg viewBox="0 0 420 420" className="w-full h-full overflow-visible">
        <defs>
          {/* Dot grid pattern */}
          <pattern id="dotgrid" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="1.2" fill="var(--text)" opacity="0.1" />
          </pattern>
        </defs>

        {/* Dot grid background */}
        <rect width="420" height="420" fill="url(#dotgrid)" />

        {/* ── Corner crop marks ── */}
        {[
          // top-left
          [[12, 30], [30, 30]], [[30, 12], [30, 30]],
          // top-right
          [[390, 30], [408, 30]], [[390, 12], [390, 30]],
          // bottom-left
          [[12, 390], [30, 390]], [[30, 390], [30, 408]],
          // bottom-right
          [[390, 390], [408, 390]], [[390, 390], [390, 408]],
        ].map(([[x1, y1], [x2, y2]], i) => (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="var(--text-muted)"
            strokeWidth="1"
            opacity="0.4"
          />
        ))}

        {/* ── Main circle — large, clearly visible ── */}
        <motion.circle
          cx={262} cy={172} r={108}
          style={{
            fill: 'rgba(var(--accent-rgb), 0.12)',
            stroke: 'rgba(var(--accent-rgb), 0.55)',
            strokeWidth: 1.5,
            transformOrigin: '262px 172px',
          }}
          animate={{ scale: [1, 1.035, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* ── Diamond (rotated square) — lower left ── */}
        <motion.rect
          x={88} y={237}
          width={96} height={96}
          style={{
            fill: 'rgba(var(--accent2-rgb), 0.13)',
            stroke: 'rgba(var(--accent2-rgb), 0.5)',
            strokeWidth: 1.5,
            transformOrigin: '136px 285px',
          }}
          animate={{ rotate: [45, 41, 45] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* ── Dashed crosshair through circle center ── */}
        <line
          x1={0} y1={172} x2={420} y2={172}
          stroke="rgba(var(--accent-rgb), 0.18)"
          strokeWidth={0.8}
          strokeDasharray="5 10"
        />
        <line
          x1={262} y1={0} x2={262} y2={420}
          stroke="rgba(var(--accent-rgb), 0.18)"
          strokeWidth={0.8}
          strokeDasharray="5 10"
        />

        {/* ── Dashed connecting line between shapes ── */}
        <line
          x1={262} y1={172} x2={136} y2={285}
          stroke="var(--text-muted)"
          strokeWidth={0.8}
          strokeDasharray="3 7"
          opacity={0.25}
        />

        {/* ── Dimension line at bottom ── */}
        <g opacity={0.3}>
          <line
            x1={155} y1={378} x2={370} y2={378}
            stroke="var(--text-muted)" strokeWidth={0.8}
          />
          <line x1={155} y1={372} x2={155} y2={384} stroke="var(--text-muted)" strokeWidth={0.8} />
          <line x1={370} y1={372} x2={370} y2={384} stroke="var(--text-muted)" strokeWidth={0.8} />
        </g>

        {/* ── Solid accent dots (centers of shapes) ── */}
        <motion.circle
          cx={262} cy={172} r={11}
          style={{ fill: 'rgba(var(--accent-rgb), 0.75)', transformOrigin: '262px 172px' }}
          animate={{ opacity: [0.75, 0.45, 0.75] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx={136} cy={285} r={8}
          style={{ fill: 'rgba(var(--accent2-rgb), 0.72)', transformOrigin: '136px 285px' }}
          animate={{ opacity: [0.72, 0.42, 0.72] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        {/* ── Scattered accent dots ── */}
        <circle cx={338} cy={308} r={4} fill="rgba(var(--accent-rgb), 0.45)" />
        <circle cx={78}  cy={138} r={3} fill="rgba(var(--accent2-rgb), 0.4)" />
        <circle cx={340} cy={65}  r={2.5} fill="rgba(var(--accent-rgb), 0.35)" />
        <circle cx={60}  cy={370} r={2}   fill="rgba(var(--accent2-rgb), 0.35)" />

        {/* ── Registration cross (bottom-right area) ── */}
        <g stroke="var(--text-muted)" strokeWidth="0.8" opacity="0.3">
          <circle cx={350} cy={310} r={7} fill="none" />
          <line x1={343} y1={310} x2={357} y2={310} />
          <line x1={350} y1={303} x2={350} y2={317} />
        </g>
      </svg>
    </div>
  )
}
