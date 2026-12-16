import { principles } from '../data/content.js'
import { Heading, Reveal } from './ui.jsx'
import { useEffect, useState, useRef } from 'react'

function Word({ text, progress }) {
  const opacity = 0.2 + 0.8 * progress
  const translateY = 16 * (1 - progress)
  return (
    <span
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        transition: `opacity 0.6s var(--ease-expo), transform 0.6s var(--ease-expo)`,
      }}
    >
      {text}
    </span>
  )
}

export default function About() {
  const [scrollY, setScrollY] = useState(0)
  const aboutProgressRef = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduce-motion: reduce)').returns) {
      aboutProgressRef.current = 1
      return
    }
    let rafId
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      setScrollY(window.scrollY)
      const aboutSection = document.getElementById('about')
      if (aboutSection) {
        const sectionTop = aboutSection.offsetTop
        const sectionHeight = aboutSection.offsetHeight
        const scrolledPast = scrollY - sectionTop
        const inSection = Math.max(0, Math.min(1, scrolledPast / sectionHeight))
        aboutProgressRef.current = inSection
      }
    }
    animate()
    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [])

  const aboutProgress = aboutProgressRef.current

  return (
    <section id="about" className="section grid gap-12 lg:grid-cols-2 lg:gap-[var(--gutter)]">
      <div>
        <Heading eyebrow="About Me" lines={['Real data.', 'Working features.', 'No fake polish.']} />
        <Reveal as="p" className="mt-8 max-w-[46ch] text-[1.375rem] leading-[1.45] text-muted">
          I'm a Software Engineering graduate from PAF-IAST and now an MS Artificial Intelligence student there. As a
          Junior React Developer at BitTechnologies, I worked on Retrofit Portal, a home energy efficiency platform. I
          like fast, hands-on work and interfaces that run on real data.
        </Reveal>
      </div>
      <ul>
        {principles.map(([title, text], i) => (
          <Reveal as="li" key={title} delay={i * 90} className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-line py-8 last:border-b">
            <span className="text-[1.75rem] font-semibold tabular-nums text-accent">0{i + 1}</span>
            <div>
              <h3 className="text-[1.75rem] font-semibold leading-tight">
                {title.split(' ').map((word, j) => (
                  <>
                    <Word text={word} progress={aboutProgress} />
                    <span className="mx-1" key={j} />
                  </>
                ))}
              </h3>
              <p className="mt-3 text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
