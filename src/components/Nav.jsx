import { useEffect, useState } from 'react'
import { links } from '../data/content.js'

export default function Nav({ onNavigate }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, id) => {
    setOpen(false)
    document.documentElement.style.overflow = ''
    onNavigate(e, id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className={`px-gutter relative z-10 flex items-center justify-between h-18 border-b border-[color:#1f1f23] ${open ? 'bg-[#0a0a0c]/90 backdrop-blur-md' : 'bg-[#0a0a0c]/90 backdrop-blur-md'}`}>
        <a href="#top" onClick={(e) => go(e, 'top')} className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border border-line-strong font-semibold">SZ</span>
          <span className="eyebrow hidden whitespace-nowrap text-muted sm:inline">Shah Zain</span>
        </a>

        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={(e) => go(e, l.toLowerCase())}
                className="relative text-[.8125rem] font-medium uppercase tracking-[.18em] text-muted transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:text-fg hover:after:w-full"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="flex size-10 cursor-pointer flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <span className={`h-[2px] w-6 bg-fg transition ${open ? 'translate-y-[8px] rotate-45' : ''}`} />
          <span className={`h-[2px] w-6 bg-fg transition ${open ? 'opacity-0' : ''}`} />
          <span className={`h-[2px] w-6 bg-fg transition ${open ? '-translate-y-[8px] -rotate-45' : ''}`} />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`px-gutter fixed inset-0 flex flex-col justify-center bg-bg transition-all duration-500 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <ul className="space-y-4">
          {links.map((l, i) => (
            <li
              key={l}
              className={`transition duration-[420ms] ${open ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
            >
              <a href={`#${l.toLowerCase()}`} onClick={(e) => go(e, l.toLowerCase())} className="display text-[3.25rem] leading-none">
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
