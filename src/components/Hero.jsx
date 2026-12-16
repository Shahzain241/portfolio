import { useEffect, useState } from 'react'
import { email, socials } from '../data/content.js'

function Name({ text, delay }) {
  return (
    <span aria-hidden="true" className="inline-block overflow-hidden whitespace-nowrap pt-[.04em]">
      {[...text].map((c, i) => (
        <span key={i} className="letter" style={{ animationDelay: `${delay + i * 52}ms` }}>{c}</span>
      ))}
    </span>
  )
}

const roles = ['Full Stack Engineer', 'React & Supabase Developer', 'Freelancer']

function TypedRole() {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const role = roles[index]

  useEffect(() => {
    if (still) return
    const full = !deleting && length === role.length
    const timer = setTimeout(() => {
      if (full) setDeleting(true)
      else if (deleting && length === 0) {
        setDeleting(false)
        setIndex((index + 1) % roles.length)
      } else setLength(length + (deleting ? -1 : 1))
    }, full ? 1600 : deleting ? 40 : 80)
    return () => clearTimeout(timer)
  }, [still, length, deleting, index, role])

  return (
    <h2 aria-label={roles.join(', ')} className="display min-h-[2.2em] text-[1.75rem] leading-[1.1] sm:text-[3.25rem]">
      <span aria-hidden="true">
        {still ? roles[0] : role.slice(0, length)}
        <span className="ml-1 inline-block h-[.85em] w-[.08em] animate-pulse bg-accent align-[-.05em]" />
      </span>
    </h2>
  )
}

export default function Hero({ onNavigate }) {
  const profiles = [
    { label: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}` },
    ...socials,
  ]

  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden pt-24 sm:pt-28">
      <div className="px-gutter flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <TypedRole />
        <div className="fade-up flex max-w-[26rem] flex-col items-start sm:items-end sm:text-right" style={{ animationDelay: '400ms' }}>
          <p className="text-muted">
            I build web apps end to end: responsive React interfaces, dashboards and admin panels, backed by
            Supabase with authentication, storage and row-level security.
          </p>
          <a
            href="#projects"
            onClick={(e) => onNavigate(e, 'projects')}
            className="eyebrow mt-4 inline-block bg-accent px-7 py-4 text-bg transition hover:bg-fg sm:mt-6"
          >
            View Projects
          </a>
          <div className="mt-4 flex flex-wrap gap-3">
            {profiles.map((p) => (
              <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="eyebrow border border-line-strong px-4 py-3 transition hover:border-accent hover:text-accent">
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto pt-4 sm:pt-10">
        <h1 aria-label="Shah Zain" className="display whitespace-nowrap text-center text-[18vw] leading-[.9] text-accent">
          <Name text="Shah" delay={0} />{' '}
          <Name text="Zain" delay={240} />
        </h1>
        <p className="eyebrow fade-up px-gutter flex items-center gap-3 py-4 text-muted sm:py-6" style={{ animationDelay: '900ms' }}>
          <span className="h-px w-10 bg-accent" />
          Scroll to explore
        </p>
      </div>
    </section>
  )
}