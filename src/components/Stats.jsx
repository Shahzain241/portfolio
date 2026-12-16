import { stats } from '../data/content.js'
import { Heading, Reveal } from './ui.jsx'

export default function Stats() {
  return (
    <section className="section">
      <Heading eyebrow="By The Numbers" lines={['Proof, not promises.']} />
      <dl className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, label], i) => (
          <Reveal key={label} delay={i * 110} className="group flex flex-col gap-4 border-b border-line py-10 sm:px-8">
            <dd className="display text-[7.5rem] leading-none transition-colors group-hover:text-accent">{value}</dd>
            <dt className="max-w-[20ch] uppercase tracking-[.14em] text-muted">{label}</dt>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
