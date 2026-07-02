import type { Metadata } from 'next'
import { ProjectsSection } from '@/components/ProjectsSection'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Проекты — Алиса',
  description: 'Работы графического дизайнера: брендинг, UI/UX, визуальные коммуникации.',
}

export default function ProjectsPage() {
  return (
    <main className="pt-16">
      <ProjectsSection />
      <Footer />
    </main>
  )
}
