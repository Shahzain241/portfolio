import { marquee } from '../data/content.js'

export default function Marquee() {
  return (
    <section aria-label="What I do" className="overflow-hidden border-y border-line py-8">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex items-center">
            {marquee.map((w) => (
              <li key={w} className="display flex items-center whitespace-nowrap text-[3.25rem] leading-tight">
                {w}
                <span className="mx-8 size-[.625rem] rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
