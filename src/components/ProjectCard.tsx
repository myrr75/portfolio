'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="view"
        className="group block rounded-[var(--radius)]"
        aria-label={`Открыть проект ${project.title}`}
      >
        {/* Image wrapper */}
        <div
          className="relative overflow-hidden rounded-[var(--radius)] mb-5 bg-[var(--bg-secondary)]"
          style={{ aspectRatio: '4 / 3' }}
        >
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-end p-5 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
            style={{
              background:
                'linear-gradient(to top, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.12) 48%, transparent 100%)',
            }}
          >
            <div className="flex gap-2 flex-wrap">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-[var(--radius)] font-medium"
                  style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', backdropFilter: 'blur(6px)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Info row */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              className="font-display text-lg font-medium leading-tight mb-1 text-[var(--text)] transition-colors group-hover:text-[var(--accent)]"
            >
              {project.title}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {project.subtitle}
            </p>
          </div>
          <div
            className="w-9 h-9 rounded-[var(--radius)] border flex items-center justify-center shrink-0 mt-0.5 opacity-100 transition-all duration-200 sm:opacity-0 sm:-translate-x-1 sm:group-hover:translate-x-0 sm:group-hover:opacity-100"
            style={{ border: '1px solid var(--border-focus)', color: 'var(--accent)' }}
            aria-hidden
          >
            <ArrowUpRight size={15} />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
