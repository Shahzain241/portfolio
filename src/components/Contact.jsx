import { email, socials } from '../data/content.js'
import { Heading, Reveal } from './ui.jsx'

const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function Contact() {
  return (
    <footer id="contact" className="px-gutter pt-[var(--section)]">
      <Heading eyebrow="Let's Build" lines={['Have a project', 'in mind?']} />
      <Reveal as="p" className="mt-8 max-w-[44ch] text-[1.375rem] leading-[1.45] text-muted">
        Tell me what you need, your timeline and any references. I'll reply with next steps.
      </Reveal>
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=zainmalik1685@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-block text-[1.375rem] font-semibold [overflow-wrap:anywhere] transition hover:text-accent sm:text-[3.25rem]"
      >
        {email} <span className="text-accent">↗</span>
      </a>
      <div className="mt-10 flex flex-wrap gap-4">
        {socials.map((s) => (
          <a key={s.label} href={s.href} {...external} className="eyebrow border border-line-strong px-7 py-4 transition hover:border-accent hover:text-accent">
            {s.label}
          </a>
        ))}
      </div>
      <div className="mt-[var(--section)] flex flex-col gap-6 border-t border-line py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display text-[3.25rem] leading-none">Shah Zain</p>
          <p className="eyebrow mt-4 text-muted">Full Stack Engineer · Available for freelance work</p>
        </div>
        <p className="eyebrow text-muted">© {new Date().getFullYear()} Shah Zain. All rights reserved.</p>
      </div>
    </footer>
  )
}
