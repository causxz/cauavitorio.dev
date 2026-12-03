import { useCallback, useState } from 'react'
import { ClipPathReveal } from './components/ClipPathReveal'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { PhysicsSkills } from './components/PhysicsSkills'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer, WhatsAppFloatingButton } from './components/Footer'

export default function App() {
  const [revealCompleted, setRevealCompleted] = useState(false)

  const handleRevealComplete = useCallback(() => {
    setRevealCompleted(true)
  }, [])

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />

      <ClipPathReveal onRevealComplete={handleRevealComplete}>
        <Navbar />
        <main>
          <Hero revealCompleted={revealCompleted} />
          <Services />
          <Projects />
          <PhysicsSkills />
          <About />
          <Contact />
        </main>
        <Footer />
      </ClipPathReveal>

      <WhatsAppFloatingButton />
    </>
  )
}
