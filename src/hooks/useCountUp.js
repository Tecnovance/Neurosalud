import { useEffect, useRef, useState } from 'react'

// Ease-out cúbico: arranca rápido y frena al llegar al número final.
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

// Cuenta de 0 a `target` la primera vez que el elemento entra en viewport.
// Devuelve [ref, valor]. Respeta prefers-reduced-motion.
export default function useCountUp(target, duration = 1600) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      setValue(target)
      return
    }

    let raf = 0
    let startTs = 0

    const step = (ts) => {
      if (!startTs) startTs = ts
      const p = Math.min((ts - startTs) / duration, 1)
      setValue(target * easeOut(p))
      if (p < 1) raf = requestAnimationFrame(step)
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            io.unobserve(entry.target)
            raf = requestAnimationFrame(step)
          }
        })
      },
      { threshold: 0.35 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration])

  return [ref, value]
}
