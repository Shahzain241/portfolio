import useInView from '../hooks/useInView.js'

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children }) {
  const ref = useInView()
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

export function Heading({ eyebrow, lines, className = '' }) {
  const ref = useInView()
  return (
    <div ref={ref} className={className}>
      <p className="eyebrow flex items-center gap-3 text-muted">
        <span className="size-2 rounded-full bg-accent" />
        {eyebrow}
      </p>
      <h2 className="display h2 mt-6">
        {lines.map((line, i) => (
          <span className="rise" key={line}>
            <span style={{ transitionDelay: `${i * 90}ms` }}>{line}</span>
          </span>
        ))}
      </h2>
    </div>
  )
}
