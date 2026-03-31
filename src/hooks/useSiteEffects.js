import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to a container ref and adds
 * the "revealed" class to all .reveal children when they enter the viewport.
 */
export function useScrollReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window) || elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed')
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return ref
}

/**
 * Animates counter values when the counter section enters the viewport.
 */
export function useCounterAnimation() {
  useEffect(() => {
    const counterSection = document.querySelector('.container-fluid.counter')
    if (!counterSection) return

    let animated = false
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          animated = true
          document.querySelectorAll('.counter-value').forEach((counter) => {
            const target = parseInt(counter.getAttribute('data-target'))
            let count = 0
            const increment = target / 80
            const t = setInterval(() => {
              count += increment
              if (count >= target) {
                counter.textContent = target
                clearInterval(t)
              } else {
                counter.textContent = Math.ceil(count)
              }
            }, 20)
          })
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(counterSection)
    return () => observer.disconnect()
  }, [])
}

/**
 * Lazy-loads and auto-plays videos when they enter the viewport.
 */
export function useLazyVideo() {
  useEffect(() => {
    const lazyVideos = Array.from(document.querySelectorAll('video.lazy-video'))
    if (!('IntersectionObserver' in window) || lazyVideos.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          const source = video.querySelector('source')
          if (entry.isIntersecting) {
            if (source && source.dataset.src && !source.src) {
              source.src = source.dataset.src
              video.load()
              video.classList.remove('lazy-video')
            }
            video.play().catch(() => {})
          } else {
            if (!video.paused) video.pause()
          }
        })
      },
      { rootMargin: '200px 0px 200px 0px', threshold: 0.1 }
    )

    lazyVideos.forEach((v) => observer.observe(v))
    return () => observer.disconnect()
  }, [])
}

/**
 * Makes the navbar sticky with a class on scroll.
 */
export function useStickyNav() {
  useEffect(() => {
    const navbar = document.querySelector('.navbar')
    if (!navbar) return

    const handleScroll = () => {
      if (window.scrollY > 100) {
        navbar.classList.add('sticky-top')
      } else {
        navbar.classList.remove('sticky-top')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
}

/**
 * Shows/hides the back-to-top button.
 */
export function useBackToTop() {
  useEffect(() => {
    const btn = document.querySelector('.back-to-top')
    if (!btn) return

    const handleScroll = () => {
      if (window.scrollY > 300) {
        btn.style.display = 'flex'
      } else {
        btn.style.display = 'none'
      }
    }

    btn.style.display = 'none'
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
}
