import { useEffect, useState } from 'react'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let frame
    let timer
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / 2000, 1)
      setCount(Math.round(progress * 100))
      if (progress < 1) frame = requestAnimationFrame(tick)
      else timer = setTimeout(() => setLeaving(true), 500)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      onTransitionEnd={(e) => e.target === e.currentTarget && onDone()}
      className={`fixed inset-0 z-[100] flex flex-col items-start justify-end gap-3 bg-bg p-[var(--gutter)] transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] sm:flex-row sm:items-end sm:justify-between ${leaving ? '-translate-y-full' : ''}`}
    >
      <span className="display text-[1.75rem] leading-none">Shah Zain</span>
      <span className="display text-[7.5rem] leading-none tabular-nums">
        {count}<span className="text-accent">%</span>
      </span>
    </div>
  )
}
