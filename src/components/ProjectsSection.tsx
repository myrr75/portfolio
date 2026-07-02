'use client'

import { motion } from 'framer-motion'
import { projects } from '@/data/projects'
import { ProjectCard } from './ProjectCard'
import { RevealText } from './RevealText'

export function ProjectsSection() {
  return (
    <section id="projects" className="py-28 md:py-36 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium tracking-[0.18em] uppercase mb-6"
          style={{ color: 'var(--accent)' }}
        >
          Проекты
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <RevealText
            as="h2"
            className="font-display font-light leading-tight tracking-tight"
            style={{ color: 'var(--text)', fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            Мои проекты
          </RevealText>
          <p className="text-base max-w-xs" style={{ color: 'var(--text-muted)' }}>
            Подборка работ, отражающих мой стиль, подход и развитие.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
