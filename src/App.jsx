import { useEffect, useState } from 'react'
import useLenis from './hooks/useLenis.js'
import Preloader from './components/Preloader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Stats from './components/Stats.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const lenis = useLenis()
  const [loading, setLoading] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!loading) return
    window.scrollTo(0, 0)
    lenis.current?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      lenis.current?.start()
    }
  }, [loading, lenis])

  const navigate = (e, id) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (lenis.current) {
      lenis.current.start()
      lenis.current.scrollTo(target)
    } else target.scrollIntoView()
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <Nav onNavigate={navigate} />
      <main>
        {/* mounted after the preloader so the entrance animation is visible */}
        {loading ? <div className="min-h-svh" /> : <Hero onNavigate={navigate} />}
        <Marquee />
        <About />
        <Projects />
        <Stats />
        <Skills />
        <Experience />
        <Services />
      </main>
      <Contact />
    </>
  )
}
