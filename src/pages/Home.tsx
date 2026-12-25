import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Preloader } from '@/components/layout/Preloader'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { SelectedWorks } from '@/components/sections/SelectedWorks'
import { Services } from '@/components/sections/Services'
import { Process } from '@/components/sections/Process'
import { Contact } from '@/components/sections/Contact'
import {
  PARALLAX_IMAGES,
  PORTFOLIO_PROJECTS,
  SERVICES_DATA,
  STUDIO_ABOUT_IMAGE,
} from '@/data/projects'

export function Home() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>('Music Video')
  const prefersReducedMotion = useReducedMotion()

  const navigateToInquiry = (projectType: string) => {
    setSelectedProjectType(projectType)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    }
  }

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5F3EF]">
      <Preloader />
      <Navbar />

      <main>
        <Hero />
        <About studioImage={STUDIO_ABOUT_IMAGE} />
        <SelectedWorks
          parallaxImages={PARALLAX_IMAGES}
          projects={PORTFOLIO_PROJECTS}
          onInquireCategory={navigateToInquiry}
        />
        <Services
          services={SERVICES_DATA}
          onInquireService={navigateToInquiry}
        />
        <Process />
        <Contact
          selectedProjectType={selectedProjectType}
          onProjectTypeChange={setSelectedProjectType}
        />
      </main>

      <Footer />
    </div>
  )
}
