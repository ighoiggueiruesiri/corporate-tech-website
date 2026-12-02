import { useEffect, useRef, useState } from 'react'

const stats = [
  { icon: 'fa-calendar-alt', target: 5, suffix: '+', label: 'Years of Experience' },
  { icon: 'fa-laptop-code', target: 50, suffix: '+', label: 'Projects Delivered' },
  { icon: 'fa-users', target: 30, suffix: '+', label: 'Happy Clients' },
  { icon: 'fa-thumbs-up', target: 100, suffix: '%', label: 'Client Satisfaction' },
]

function AnimatedCounter({ target, suffix }) {
  // Start at the real number so the prerendered HTML (and crawlers) see it;
  // the effect below resets to 0 in the browser so the count-up can play.
  const [value, setValue] = useState(target)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => { setValue(0) }, [])

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          const increment = target / 80
          let count = 0
          const timer = setInterval(() => {
            count += increment
            if (count >= target) {
              setValue(target)
              clearInterval(timer)
            } else {
              setValue(Math.ceil(count))
            }
          }, 20)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, started])

  return (
    <div
      className="display-4 fw-bold mb-2"
      ref={ref}
      style={{ fontFamily: "'Orbitron', sans-serif" }}
    >
      <span className="counter-value">{value}</span>
      {suffix}
    </div>
  )
}

export default function Counter() {
  return (
    <div className="container-fluid counter py-5">
      <div className="container py-5" style={{ position: 'relative', zIndex: 2 }}>
        <div className="mx-auto text-center mb-5 reveal" style={{ maxWidth: '700px' }}>
          <h5 className="section-title px-3">Achievements</h5>
          <h2 className="h1 mb-0" style={{ color: '#fff' }}>
            By the Numbers
          </h2>
        </div>
        <div className="row g-5 justify-content-center">
          {stats.map((s, i) => (
            <div key={i} className={`col-md-6 col-lg-3 reveal reveal-delay-${i + 1}`}>
              <div className="text-center">
                <i
                  className={`fas ${s.icon} fa-4x mb-4`}
                  style={{ color: 'rgba(255,255,255,0.85)' }}
                ></i>
                <AnimatedCounter target={s.target} suffix={s.suffix} />
                <p className="fs-5 mb-0">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
