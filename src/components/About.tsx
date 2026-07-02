'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Music2, Compass } from 'lucide-react'
import { RevealText } from './RevealText'

const cards = [
  {
    icon: Lightbulb,
    title: 'Сначала — задача',
    text: 'Разбираюсь, какую проблему нужно решить. Форма, цвет и композиция появляются как ответ — а не как самоцель.',
  },
  {
    icon: Music2,
    title: 'Авторская музыка',
    text: 'Пишу песни и создаю треки — ещё один способ доводить идею до ясного результата. И в дизайне, и в музыке важен точный ритм.',
  },
  {
    icon: Compass,
    title: 'Исследую контекст',
    text: 'Смотрю на аудиторию, задачу и среду. Хорошее решение всегда опирается на понимание — а не на случайную красоту.',
  },
]

const inView = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

export function About() {
  return (
    <section
      id="about"
      className="py-28 md:py-36 px-6 md:px-12"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.p
          {...inView}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium tracking-[0.18em] uppercase mb-6"
          style={{ color: 'var(--accent)' }}
        >
          Обо мне
        </motion.p>

        {/* Main quote */}
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start mb-20">
          <RevealText
            as="h2"
            className="font-display font-light leading-[1.2] tracking-tight"
            style={{ color: 'var(--text)', fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {'Дизайн для меня — **это способ решать проблемы**'}
          </RevealText>

          <div className="space-y-6">
            <motion.p
              {...inView}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base leading-[1.75]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Прежде чем выбрать цвет или форму, я разбираюсь в задаче: кому нужен проект,
              что должно измениться и какой отклик мы хотим получить. Визуал — инструмент,
              который делает ответ понятным.
            </motion.p>
            <motion.p
              {...inView}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-base leading-[1.75]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Мне интересны проекты, где дизайн упрощает, направляет и помогает людям —
              от айдентики до интерфейса. Параллельно пишу музыку: и там, и там важно
              довести идею до ясного результата.
            </motion.p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={i}
              {...inView}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group min-h-[220px] rounded-[var(--radius)] border p-6 transition-colors"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
              }}
            >
              <div
                className="w-10 h-10 rounded-[var(--radius)] flex items-center justify-center mb-5 transition-colors group-hover:scale-110 duration-200"
                style={{ background: 'var(--accent-light)' }}
              >
                <Icon size={18} style={{ color: 'var(--accent)' }} />
              </div>
              <h3
                className="text-base font-medium mb-2.5 leading-tight"
                style={{ color: 'var(--text)' }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
