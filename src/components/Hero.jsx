function Name({ text, delay }) {
  return (
    <span aria-hidden="true" className="block overflow-hidden whitespace-nowrap pt-[.04em]">
      {[...text].map((c, i) => (
        <span key={i} className="letter" style={{ animationDelay: `${delay + i * 52}ms` }}>{c}</span>
      ))}
    </span>
  )
}

const roles = ['Full Stack', 'Engineer', 'React & Supabase', 'Freelancer']

export default function Hero({ onNavigate }) {
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden pt-24 sm:pt-28">
      <div className="px-gutter flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <h2 className="display text-[1.75rem] leading-[1.1] sm:text-[3.25rem]">
          {roles.map((r, i) => (
            <span key={r} className="block overflow-hidden">
              <span className="letter" style={{ animationDelay: `${200 + i * 80}ms` }}>{r}</span>
            </span>
          ))}
        </h2>
        <div className="fade-up max-w-[26rem] sm:text-right" style={{ animationDelay: '400ms' }}>
          <p className="text-muted">
            I build web apps end to end: responsive React interfaces, dashboards and admin panels, backed by
            Supabase with authentication, storage and row-level security.
          </p>
          <a
            href="#projects"
            onClick={(e) => onNavigate(e, 'projects')}
            className="eyebrow mt-4 inline-block sm:mt-6 bg-accent px-7 py-4 text-bg transition hover:bg-fg"
          >
            View Projects
          </a>
        </div>
      </div>

      <div className="mt-auto pt-4 sm:pt-10">
        <h1 aria-label="Shah Zain" className="display text-center text-[min(42vw,19svh)] leading-[.86] text-accent sm:text-[min(28rem,28svh,30vw)]">
          <Name text="Shah" delay={0} />
          <Name text="Zain" delay={240} />
        </h1>
        <p className="eyebrow fade-up px-gutter flex items-center gap-3 py-4 sm:py-6 text-muted" style={{ animationDelay: '900ms' }}>
          <span className="h-px w-10 bg-accent" />
          Scroll to explore
        </p>
      </div>
    </section>
  )
}
