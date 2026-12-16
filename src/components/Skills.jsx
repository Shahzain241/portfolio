import { skills } from '../data/content.js'
import { Heading, Reveal } from './ui.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Heading eyebrow="Toolbox" lines={['My stack.']} />
      <ul className="mt-16">
        {skills.map(([group, items]) => (
          <Reveal as="li" key={group} className="grid gap-4 border-t border-line py-8 last:border-b md:grid-cols-[18rem_1fr]">
            <h3 className="text-[1.375rem] font-semibold">{group}</h3>
            <ul className="flex flex-wrap gap-3">
              {items.map((s) => (
                <li key={s} className="rounded-full border border-line-strong px-4 py-2 transition-colors hover:border-accent hover:text-accent">{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
