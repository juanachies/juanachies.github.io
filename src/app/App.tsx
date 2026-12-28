import { useRef } from 'react'
import { About } from '../features/home/About'
import { Background } from '../features/home/Background'
import { Contact } from '../features/home/Contact'
import { Expertise } from '../features/home/Expertise'
import { Hero } from '../features/home/Hero'
import { CaseStudies } from '../features/projects/CaseStudies'
import { SelectedWork } from '../features/projects/SelectedWork'
import { Footer } from '../layout/Footer'
import { Header } from '../layout/Header'
import { usePortfolioAnimations } from '../lib/animations/usePortfolioAnimations'

export function App() {
  const appRef = useRef<HTMLDivElement>(null)

  usePortfolioAnimations(appRef)

  return (
    <div ref={appRef}>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <CaseStudies />
        <Expertise />
        <About />
        <Background />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
