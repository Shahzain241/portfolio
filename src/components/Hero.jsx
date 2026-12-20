import { useEffect, useState, useRef, useLayoutEffect } from 'react'
import { email } from '../data/content.js'
import Nav from './Nav'
import { MdOutlineMail } from 'react-icons/md'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa6'

const roles = ['React & Supabase Developer', 'Full Stack Engineer', 'Freelancer']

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
    <h2
      aria-label={roles.join(', ')}
      className="display m-0 min-h-[2.2em] text-[1.75rem] leading-[1.1] sm:text-[2.75rem]"
    >
      <span aria-hidden="true">
        {still ? roles[0] : role.slice(0, length)}
        <span className="ml-1 inline-block h-[.85em] w-[.08em] animate-pulse bg-accent align-[-.05em]" />
      </span>
    </h2>
  )
}

export default function Hero({ onNavigate }) {
  const svgRef = useRef(null)
  const textRef = useRef(null)

  // Fit the giant name to the container width: the SVG viewBox is cropped to the real ink bounds of the text.
  useLayoutEffect(() => {
    const BASE = 150 // y of the <text>
    const fontOf = (el) => {
      const cs = getComputedStyle(el)
      return `${cs.fontStyle} ${cs.fontWeight} 100px ${cs.fontFamily}`
    }
    const update = () => {
      const t = textRef.current
      const s = svgRef.current
      if (!t || !s) return
      const cs = getComputedStyle(t)
      const ctx = document.createElement('canvas').getContext('2d')
      ctx.font = fontOf(t)
      if ('letterSpacing' in ctx) ctx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing
      const m = ctx.measureText('SHAH ZAIN')
      const bb = t.getBBox()
      const asc = m.actualBoundingBoxAscent
      const desc = m.actualBoundingBoxDescent
      s.setAttribute('viewBox', `${-m.actualBoundingBoxLeft} ${BASE - asc - 2} ${m.actualBoundingBoxLeft + m.actualBoundingBoxRight} ${asc + desc + 4}`)
    }
    update()
    if (textRef.current) document.fonts.load(fontOf(textRef.current), 'SHAH ZAIN').then(update)
    document.fonts.ready.then(update)
    document.fonts.addEventListener('loadingdone', update)
    return () => document.fonts.removeEventListener('loadingdone', update)
  }, [])

  const iconBtn =
    'flex size-9 items-center justify-center border border-[#2f2f34] text-[#cfcfd3] transition-colors hover:border-accent hover:text-accent'

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      style={{ paddingTop: 'calc(5.5rem + 1.5rem)', paddingBottom: '1.5rem' }}
    >
      <Nav onNavigate={onNavigate} />

      <div className="px-gutter flex flex-1 flex-col">
        {/* 1. Availability badge */}
        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#cfcfd3]">
          <span aria-hidden="true" className="inline-block size-2 flex-none animate-pulse rounded-full bg-[#2ecc71]" />
          <span>Available for freelance · Full stack engineer</span>
        </div>

        {/* 2. Giant name, self-fitting to the container width */}
        <div className="w-full overflow-hidden">
          <h1 className="hero-name m-0 leading-none" aria-label="Shah Zain">
            <svg
              ref={svgRef}
              viewBox="0 0 600 140"
              preserveAspectRatio="xMinYMid meet"
              className="block h-auto w-full overflow-visible text-accent"
              style={{ maxHeight: 'calc(100svh - 22rem)' }}
              aria-hidden="true"
            >
              <text ref={textRef} x="0" y="150" fontSize="100" fill="currentColor" className="display">
                SHAH ZAIN
              </text>
            </svg>
          </h1>
        </div>

        {/* 3. Divider */}
        <div className="mb-6 mt-5 h-px w-full bg-[#2a2a2f]" />

        {/* 4. Three-column row */}
        <div className="grid w-full grid-cols-1 items-start gap-6 md:grid-cols-[1fr_1.1fr_1.2fr] md:gap-8">
          <div>
            <TypedRole />
          </div>

          <p className="m-0 text-sm leading-relaxed text-muted">
            I build web apps end to end: responsive React interfaces, dashboards and admin panels, backed by Supabase
            with authentication, storage and row-level security.
          </p>

          <div className="flex flex-col gap-3">
            {/* Two equal buttons side by side */}
            <div className="flex gap-2">
              <button
                onClick={(e) => onNavigate(e, 'projects')}
                className="flex h-11 flex-1 items-center justify-center whitespace-nowrap bg-accent px-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:brightness-110"
              >
                View projects →
              </button>
              <button
                onClick={(e) => onNavigate(e, 'contact')}
                className="flex h-11 flex-1 items-center justify-center whitespace-nowrap border border-[#4a4a50] px-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-accent hover:text-accent"
              >
                Hire me
              </button>
            </div>

            {/* Icons centered under the two buttons */}
            <div className="flex justify-center gap-2">
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`} aria-label="Gmail" rel="noopener noreferrer" target="_blank" className={iconBtn}>
                <MdOutlineMail size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/shah-zain-639592320"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={iconBtn}
              >
                <FaLinkedinIn size={18} />
              </a>
              <a
                href="https://github.com/Shahzain241"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={iconBtn}
              >
                <FaGithub size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* 5. Bottom: short orange line + label */}
        <div className="mt-auto flex items-center gap-3 pt-8">
          <span className="block h-px w-7 bg-accent" />
          <span className="text-xs uppercase tracking-wider text-muted">Scroll to explore</span>
        </div>
      </div>
    </section>
  )
}