'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import type { Project } from '@/data/projects'

interface ProjectDetailClientProps {
  project: Project
  nextProject: Project
}

export function ProjectDetailClient({ project, nextProject }: ProjectDetailClientProps) {
  const router = useRouter()

  return (
    <main className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-[5.5rem] left-6 z-40"
      >
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 rounded-[var(--radius)] border px-4 py-2 text-sm font-medium backdrop-blur-md transition-colors hover:bg-[var(--accent-light)] hover:border-[var(--border-focus)]"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            color: 'var(--text-secondary)',
          }}
        >
          <ArrowLeft size={15} />
          Назад
        </button>
      </motion.div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 pt-28 pb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => {
              const color = project.accentColor

              return (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 rounded-[var(--radius)] border font-medium"
                  style={
                    color
                      ? {
                          background: `${color}22`,
                          border: `1px solid ${color}88`,
                          color: 'var(--text)',
                        }
                      : {
                          background: 'var(--accent-light)',
                          border: '1px solid var(--border-focus)',
                          color: 'var(--accent)',
                        }
                  }
                >
                  {tag}
                </span>
              )
            })}
            <span
              className="text-xs px-3 py-1.5 rounded-[var(--radius)] border"
              style={{
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              {project.year}
            </span>
          </div>

          <h1
            className="font-display font-light leading-[1.1] tracking-tight mb-3"
            style={{ color: 'var(--text)', fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
          >
            {project.title}
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="h-px" style={{ background: 'var(--border)' }} />
      </div>

      <div className="max-w-4xl mx-auto">
        {project.images.map((src, i) => (
          <div key={src}>
            <motion.div
              initial={i < 2 ? false : { opacity: 0 }}
              whileInView={i < 2 ? undefined : { opacity: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              <Image
                src={src}
                alt={`${project.title}: изображение ${i + 1}`}
                width={1080}
                height={1024}
                className="w-full h-auto block"
                priority={i < 2}
                sizes="(max-width: 896px) 100vw, 896px"
              />
            </motion.div>

            {project.websiteUrl &&
              project.websiteButtonAfterImage === i + 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-center py-12 px-6 md:px-12"
                >
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-[var(--radius)] px-8 py-4 text-sm font-medium transition-all duration-200 hover:gap-4"
                    style={{ background: 'var(--accent)', color: '#fff' }}
                  >
                    Смотреть сайт
                    <ExternalLink size={15} />
                  </a>
                </motion.div>
              )}
          </div>
        ))}
      </div>

      <div
        className="border-t mt-4 py-16 px-6 md:px-12"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase mb-2" style={{ color: 'var(--text-muted)' }}>
              Следующий проект
            </p>
            <p className="text-xl font-light" style={{ color: 'var(--text)' }}>
              {nextProject.title}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {nextProject.subtitle}
            </p>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-3 rounded-[var(--radius)] px-7 py-3.5 text-sm font-medium transition-all duration-200 hover:gap-4 shrink-0"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            Открыть
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  )
}
