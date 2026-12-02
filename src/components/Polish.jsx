import { useEffect, useRef } from 'react'

/* Scroll-progress bar + cursor-follow glow on cards. Effects only: the markup is static, so hydration is safe. */
export default function Polish() {
  const bar = useRef(null)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = document.documentElement
        const max = h.scrollHeight - h.clientHeight
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`
      })
    }
    const onMove = (e) => {
      const el = e.target.closest?.('.feature-item,.packages-item,.testimonial-item')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    if (!reduce) document.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <div ref={bar} className="rx-progress" aria-hidden="true" />
}
