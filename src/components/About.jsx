import { principles } from '../data/content.js'
import { Heading, Reveal } from './ui.jsx'

export default function About() {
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
              <h3 className="text-[1.75rem] font-semibold leading-tight">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
