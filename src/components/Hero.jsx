import { useEffect, useState } from 'react'
import { email, socials } from '../data/content.js'
import Nav from './Nav'

function Name({ text, delay }) {
  return (
    <span aria-hidden="true" className="inline-block overflow-hidden whitespace-nowrap pt-[.04em]">
      {[...text].map((c, i) => (
        <span key={i} className="letter" style={{ animationDelay: `${delay + i * 60}ms` }}>{c}</span>
      ))}
    </span>
  )
}

const roles = ['Full Stack Engineer', 'React & Supabase Developer', 'Freelancer']

function TypedRole() {
  const [still] = useState(() => window.matchMedia('(prefers-reduce-motion: reduce)').matches)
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
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduce-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduce-motion: reduce)')
    setReducedMotion(mq.matches)
    mq.addEventListener('change', e => setReducedMotion(e.matches))
    return () => mq.removeEventListener('change', e => setReducedMotion(e.matches))
  }, [])

  const profiles = [
    { label: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, target: '_blank', rel: 'noopener noreferrer' },
    ...socials.map(s => ({
      label: s.label,
      href: s.href,
      target: '_blank',
      rel: 'noopener noreferrer',
    })),
  ]

  return (
    <section id="top" className="relative min-h-screen flex flex-col overflow-hidden">
      <Nav onNavigate={onNavigate} />

      <div className="flex flex-col items-center justify-between min-h-screen py-24 px-gutter">
        {/* === 1. Availability Badge === */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-green-400">
          <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
          AVAILABLE FOR FREELANCE · FULL STACK ENGINEER
        </div>

        {/* === 2. Giant Shah Zain Name with letter slide-up === */}
        <h1 aria-label="Shah Zain" className="flex flex-col items-center gap-2 pt-2 reduced-motion:transition-none">
          <Name text="Shah" delay={0} />
          <Name text="Zain" delay={240} />
        </h1>

        {/* === 3. 1px Divider === */}
        <div className="border-t border-[color:#2a2a2f] w-full my-2 h-px" />

        {/* === 4. 3-Column Row === */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3 max-w-7xl w-full">
          {/* Column 1: Typing animation "REACT & SUPABASE DEVELOPER" */}
          <div>
            <TypedRole />
          </div>

          {/* Column 2: Intro paragraph */}
          <div>
            <p className="text-muted text-sm leading-relaxed">
              I build web apps end to end: responsive React interfaces, dashboards and admin panels, backed by
              Supabase with authentication, storage and row-level security.
            </p>
          </div>

          {/* Column 3: Action area */}
          <div className="flex flex-col items-start gap-4">
            {/* a) Two equal-width buttons */}
            <div className="w-full">
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <button
                  onClick={(e) => onNavigate(e, 'projects')}
                  className="flex-1 btn-primary bg-accent text-white whitespace-nowrap py-2.5 px-4 rounded-md text-sm font-medium transition-colors hover:bg-opacity-90"
                >
                  VIEW PROJECTS →
                </button>
                <button
                  onClick={(e) => onNavigate(e, 'contact')}
                  className="flex-1 btn-secondary border border-[color:#4a4a50] text-white whitespace-nowrap py-2.5 px-4 rounded-md text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  HIRE ME
                </button>
              </div>
            </div>

            {/* b) Three centered icon buttons */}
            <div className="flex justify-center gap-2">
              <a
                href={`mailto:${email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 border border-[color:#2f2f34] rounded-md flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                aria-label="Gmail"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 4h-4l-3 9h-9l-3-9H5l3 9H2" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/shah-zain-639592320"
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 border border-[color:#2f2f34] rounded-md flex items-center justify-center hover:border-accent hover-text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="6" width="20" height="14" rx="2" ry="2" />
                  <path d="V a m 3 3 18 3" />
                  <line x1="16" y1="3" x2="16" y2="6" />
                  <line x1="8" y1="3" x2="8" y2="6" />
                  <line x1="12" y1="21" x2="12" y2="16" />
                </svg>
              </a>
              <a
                href="https://github.com/Shahzain241"
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 border border-[color:#2f2f34] rounded-md flex items-center justify-center hover:border-accent hover-text-accent transition-colors"
                aria-label="GitHub"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="3.5" />
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2-2l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.5 17 3 17 16.5 3" />
                  <line x1="3" y1="1" x2="21" y1="1" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* === 5. Bottom: Orange line + Scroll To Explore === */}
        <div className="border-t border-[color:#ff3b1f] w-full h-px my-8" />
        <p className="text-accent text-xs uppercase tracking-wider">SCROLL TO EXPLORE</p>

      </div>
    </section>
  )
}