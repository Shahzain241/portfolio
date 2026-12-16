import { projects } from '../data/content.js'
import { Heading, Reveal } from './ui.jsx'
import { useEffect, useState, useRef } from 'react'

export default function Projects() {
  const [scrollY, setScrollY] = useState(0)
  const cardEls = useRef([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduce-motion: reduce)').returns) {
      return
    }
    let rafId
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      setScrollY(scrollY)
    }
    animate()
    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const handler = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  function getCardProgress(el) {
    if (!el) return 1
    const rect = el.getBoundingClientRect()
    const vpTop = rect.top + window.scrollY
    const vpBottom = vpTop + rect.height
    // Progress: 0 = fully above viewport, 1 = fully below viewport
    const inViewport = Math.max(0, Math.min(1, (scrollY - vpTop + rect.height) / rect.height))
    return inViewport
  }

  return (
    <section id="projects" className="section">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Heading eyebrow="Selected Work" lines={["Things I've built."]} />
        <p className="eyebrow text-muted">0{projects.length} / Projects</p>
      </div>
      <ul className="mt-16 grid gap-x-[var(--gutter)] gap-y-16 md:grid-cols-2">
        {projects.map((p, i) => {
          const cardEl = cardEls.current[i]
          const progress = getCardProgress(cardEl)
          const clamped = Math.max(0, Math.min(1, progress))
          const opacity = 0.3 + 0.7 * clamped
          const translateY = 32 * (1 - clamped)
          const zIndex = Math.floor(3 - 2 * clamped)

          return (
            <li
              key={p.name}
              ref={(el) => { if (!cardEls.current[i]) cardEls.current[i] = el }}
              className="group relative"
              style={{ opacity, transform: `translateY(${translateY}px)`, zIndex }}
            >
              <article className="group-hover:z-10 transition-z-200">
                <div className="cover" aria-hidden="true">
                  <span className="display absolute inset-x-[6%] bottom-[8%] z-10 text-[11cqw] leading-[1]">{p.name}</span>
                  {p.status === 'Coming soon' && (
                    <span className="eyebrow absolute right-4 top-4 z-10 rounded-full bg-accent px-4 py-2 text-bg">Coming soon</span>
                  )}
                </div>
                <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-[1.75rem] font-semibold leading-tight transition-colors group-hover:text-accent">{p.name}</h3>
                    <p className="mt-2 max-w-[42ch] text-muted">{p.text}</p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    {p.year && <p className="eyebrow text-muted">{p.year}</p>}
                    <p className="eyebrow mt-2 text-accent">{p.status}</p>
                  </div>
                </div>
                <p className="eyebrow mt-3 text-muted">{p.category}</p>
                {p.tags.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line-strong px-3 py-1 text-[.875rem]">{t}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}