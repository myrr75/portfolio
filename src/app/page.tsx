import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { ProjectsSection } from '@/components/ProjectsSection'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <ProjectsSection />
      <Footer />
    </main>
  )
}
