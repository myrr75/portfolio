'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Clock, Users, FolderOpen, Award, Music, Sparkles } from 'lucide-react'
import { AbstractArt } from './AbstractArt'
import { Magnetic } from './Magnetic'

const PRELOADER_MS = 620 // exit transition + small buffer

const stats = [
  { icon: Clock,      text: 'более 2 лет в дизайне' },
  { icon: Users,      text: 'работа с заказчиками' },
  { icon: FolderOpen, text: 'творческие проекты' },
  { icon: Award,      text: 'финалист Design Sense' },
  { icon: Music,      text: 'авторская музыка' },
  { icon: Sparkles,   text: 'дизайн + эмоция' },
]

export function Hero() {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const finishedKey = '__pl_finished'
    const alreadyFinished = sessionStorage.getItem(finishedKey)
    let timer: ReturnType<typeof setTimeout> | undefined

    if (alreadyFinished) {
      timer = setTimeout(() => setStarted(true), 80)
      return () => clearTimeout(timer)
    }

    const start = () => {
      timer = setTimeout(() => setStarted(true), PRELOADER_MS)
    }

    window.addEventListener('preloader:finished', start, { once: true })
    return () => {
      window.removeEventListener('preloader:finished', start)
      clearTimeout(timer)
    }
  }, [])

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: started ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section className="min-h-[calc(100svh-24px)] flex items-center pt-24 pb-10 px-6 md:px-12 lg:pb-14">
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-[1fr_420px] gap-10 xl:gap-16 items-center">

        {/* ── Left column ── */}
        <div>
          {/* Badge */}
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius)] text-sm mb-8 border"
            style={{
              borderColor: 'var(--border-focus)',
              background: 'var(--accent-light)',
              color: 'var(--accent)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
            Графический дизайнер
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.1)}
            className="font-light leading-[1.1] tracking-tight mb-6"
            style={{ color: 'var(--text)', fontSize: 'clamp(2.6rem, 6vw, 5.5rem)' }}
          >
            Привет,<br />
            меня зовут{' '}
            <span className="font-display font-medium" style={{ color: 'var(--accent)' }}>
              Алиса.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp(0.2)}
            className="text-base md:text-lg leading-relaxed mb-8 max-w-[540px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Я графический дизайнер с опытом более двух лет. Создаю визуальные решения, работаю с
            заказчиками, участвую в проектах и постоянно исследую новые способы выражать идеи через
            дизайн.
          </motion.p>

          {/* Stats grid */}
          <motion.div
            {...fadeUp(0.32)}
            className="grid max-w-[620px] grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 mb-9"
          >
            {stats.map(({ icon: Icon, text }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={started ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: 0.36 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -2 }}
                className="flex min-h-[50px] items-center gap-2.5 rounded-[14px] border px-3 py-2.5 transition-colors cursor-default"
                style={{ border: '1px solid var(--border)', background: 'var(--bg-card)' }}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px]"
                  style={{ background: 'var(--accent-light)' }}
                >
                  <Icon size={14} style={{ color: 'var(--accent)' }} />
                </span>
                <span className="text-[13px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  {text}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div {...fadeUp(0.78)}>
            <Magnetic strength={0.4}>
              <a
                href="#projects"
                data-cursor="link"
                className="inline-flex items-center gap-3 rounded-[var(--radius)] px-7 py-3.5 text-sm font-medium transition-all duration-200 hover:opacity-90 hover:gap-4"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                Смотреть проекты
                <ArrowDown size={15} />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* ── Right column ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={started ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block"
        >
          <AbstractArt />
        </motion.div>
      </div>
    </section>
  )
}
