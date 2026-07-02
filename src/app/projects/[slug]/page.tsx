import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetailClient } from '@/components/ProjectDetailClient'
import { projects } from '@/data/projects'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return {
      title: 'Проект не найден — Алиса',
    }
  }

  return {
    title: `${project.title} — Алиса`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Алиса`,
      description: project.description,
      images: [project.coverImage],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const idx = projects.findIndex((project) => project.slug === slug)

  if (idx === -1) {
    notFound()
  }

  const project = projects[idx]
  const nextProject = projects[(idx + 1) % projects.length]

  return <ProjectDetailClient project={project} nextProject={nextProject} />
}
