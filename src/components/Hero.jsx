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
    { label: 'Gmail', href: `mailto:${email}`, target: '_blank', rel: 'noopener noreferrer', ariaLabel: 'Gmail' },
    ...socials.map(s => ({
      label: s.label,
      href: s.href,
      target: '_blank',
      rel: 'noopener noreferrer',
      ariaLabel: `LinkedIn: ${s.label}`
    })),
  ]

  return (
    <section id="top" className="relative min-h-screen flex flex-col overflow-hidden px-gutter">
      <Nav onNavigate={onNavigate} />

      <div className="flex flex-col items-start justify-between min-h-screen py-24">

        {/* === 1. Name + Badge section: starts at same left edge as navbar === */}
        <div className="flex flex-col items-start gap-2">

          {/* Availability Badge: left-aligned with navbar */}
          <div className="text-xs uppercase tracking-wider whitespace-nowrap reduced-motion:animate-none">
            <span className="w-0.5 h-0.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
            <span className="text-[color:#cfcfd3]">AVAILABLE FOR FREELANCE · FULL STACK ENGINEER</span>
          </div>

          {/* Giant Shah Zain Name: one line, left aligned, slide-up letters */}
          <h1 aria-label="Shah Zain" className="flex flex-col items-start gap-1.5 pt-2 reduced-motion:transition-none">
            <Name text="Shah" delay={0} />
            <Name text="Zain" delay={240} />
            <span className="text-[18vw] text-accent uppercase tracking-widest font-bold leading-[.85] whitespace-nowrap">
              &nbsp;Shah Zain
            </span>
          </h1>

        </div>

        {/* === 3. 1px Divider === */}
        <div className="border-t border-[color:#2a2a2f] w-full my-2 h-px" />

        {/* === 4. 3-Column Row === */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3 max-w-7xl w-full items-start">

          {/* Column 1: Typing role line */}
          <div>
            <TypedRole style={{ minHeight: '48px' }} />
          </div>

          {/* Column 2: Intro paragraph */}
          <div>
            <p className="text-muted text-sm leading-relaxed">
              I build web apps end to end: responsive React interfaces, dashboards and admin panels, backed by
              Supabase with authentication, storage and row-level security.
            </p>
          </div>

          {/* Column 3: Action area */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            {/* a) Two equal buttons: 44px high, equal width */}
            <div className="flex flex-col sm:flex-row gap-2 w-full">
              <button
                onClick={(e) => onNavigate(e, 'projects')}
                className="flex-1 btn-primary bg-accent text-white whitespace-nowrap py-2 px-4 rounded-md text-sm font-medium uppercase tracking-[0.14em] transition-colors hover:bg-opacity-90"
              >
                VIEW PROJECTS →
              </button>
              <button
                onClick={(e) => onNavigate(e, 'contact')}
                className="flex-1 btn-secondary border border-[color:#4a4a50] text-white whitespace-nowrap py-2 px-4 rounded-md text-sm font-medium uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
              >
                HIRE ME
              </button>
            </div>

            {/* b) Three centered icon buttons under the two buttons */}
            <div className="flex justify-center gap-2 my-2 reduced-motion:animate-none">
              <a
                href={`mailto:${email}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gmail"
                className="size-7 border border-[color:#2f2f34] rounded-md flex items-center justify-center group-hover:border-accent group-hover:text-[color:#ff3b1d] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 4h-4l-3 9h-9l-3-9H5l3 9H2" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/shah-zain-639592320"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="size-7 border border-[color:#2f2f34] rounded-md flex items-center justify-center group-hover:border-[color:#ff3b1d] group-hover:text-[color:#ff3b1d] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
                aria-label="GitHub"
                className="size-7 border border-[color:#2f2f34] rounded-md flex items-center justify-center group-hover:border-[color:#ff3b1d] group-hover:text-[color:#ff3b1d] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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

        {/* === 6. Bottom: 28px orange line + SCROLL TO EXPLORE === */}
        <div className="border-t border-[color:#ff3b1d] w-full h-px my-2" />
        <p className="text-xs uppercase tracking-wider whitespace-nowrap reduced-motion:animate-none">
          SCROLL TO EXPLORE
        </p>

      </div>
    </section>
  )
}