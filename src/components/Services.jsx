import { useState } from 'react'
import { services } from '../data/content.js'
import { Heading } from './ui.jsx'

export default function Services() {
  const [active, setActive] = useState(0)
  const [, text, deliverables] = services[active]

  return (
    <section id="services" className="section">
      <Heading eyebrow="Freelance Services" lines={['What I can build for you.']} />
      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-[var(--gutter)]">
        <ul className="lg:col-span-5">
          {services.map(([name], i) => (
            <li key={name} className="border-t border-line last:border-b">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="flex w-full cursor-pointer items-center gap-5 py-7 text-left"
              >
                <span className={`eyebrow ${i === active ? 'text-accent' : 'text-muted'}`}>0{i + 1}</span>
                <span className={`flex-1 text-[1.5rem] font-semibold leading-tight ${i === active ? '' : 'text-muted'}`}>{name}</span>
                <span className={`h-px bg-accent transition-all ${i === active ? 'w-10' : 'w-0'}`} />
              </button>
            </li>
          ))}
        </ul>
        <div className="min-h-[16rem] lg:col-span-7">
          <p key={active} className="max-w-[30ch] text-[2rem] font-medium leading-[1.3]">
            {text.split(' ').map((w, i) => (
              <span key={i}>
                <span className="word" style={{ animationDelay: `${i * 22}ms` }}>{w}</span>{' '}
              </span>
            ))}
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {deliverables.map((d) => (
              <li key={d} className="eyebrow rounded-full border border-line-strong px-4 py-2 text-muted">{d}</li>
            ))}
          </ul>
        </div>
      </div>
      <ol className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3">
        {['Discuss', 'Plan', 'Build', 'Deliver'].map((s, i) => (
          <li key={s} className="display flex items-center gap-6 text-[2rem]">
            {i > 0 && <span className="text-accent">→</span>}
            {s}
          </li>
        ))}
      </ol>
    </section>
  )
}
