import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export default function useLenis() {
  const lenis = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis.current = new Lenis({ smoothWheel: true, autoRaf: true })
    return () => {
      lenis.current.destroy()
      lenis.current = null
    }
  }, [])
  return lenis
}
