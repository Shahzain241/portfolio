import { education, experience } from '../data/content.js'
import { Heading, Reveal } from './ui.jsx'

function Timeline({ rows }) {
  return (
    <ul>
      {rows.map(([date, title, place], i) => (
        <Reveal as="li" key={title} delay={i * 90} className="grid gap-2 border-t border-line py-8 last:border-b md:grid-cols-[18rem_1fr_auto] md:items-baseline">
          <span className="eyebrow text-accent">{date}</span>
          <h3 className="text-[1.75rem] font-semibold leading-tight">{title}</h3>
          <span className="text-muted">{place}</span>
        </Reveal>
      ))}
    </ul>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Heading eyebrow="Journey" lines={["Where I've been."]} className="mb-16" />
      <Timeline rows={experience} />
      <h3 className="eyebrow mb-4 mt-16 text-muted">Education</h3>
      <Timeline rows={education} />
    </section>
  )
}
