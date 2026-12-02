import { useState, useEffect, useCallback, useRef } from 'react'

const services = [
  {
    img: '/assets/img/packages-4.png',
    alt: 'Social Media Content',
    badges: [
      { icon: 'fa-globe', label: 'Global Reach' },
      { icon: 'fa-infinity', label: 'Unlimited' },
      { icon: 'fa-user', label: 'Dedicated' },
    ],
    title: 'Social Media Content',
    category: 'Tech Marketing Services',
    desc: "Elevate your tech company's online presence with our tailored social media content package. Engaging posts, graphics, and strategies optimized for LinkedIn, X, and Instagram.",
  },
  {
    img: '/assets/img/packages-2.png',
    alt: 'Data Analysis',
    badges: [
      { icon: 'fa-chart-bar', label: 'Insights' },
      { icon: 'fa-infinity', label: 'Unlimited' },
      { icon: 'fa-user', label: 'Dedicated' },
    ],
    title: 'Data Analysis',
    category: 'Tech Analytics Services',
    desc: 'Elevate your decision-making with our comprehensive data analysis package. In-depth insights, visualizations, and strategies using advanced tools to turn data into actionable intelligence.',
  },
  {
    img: '/assets/img/packages-3.png',
    alt: 'Graphic Design',
    badges: [
      { icon: 'fa-paint-brush', label: 'Visuals' },
      { icon: 'fa-infinity', label: 'Unlimited' },
      { icon: 'fa-user', label: 'Dedicated' },
    ],
    title: 'Graphic Design',
    category: 'Tech Design Services',
    desc: "Transform your company's branding with our expert graphic design package. Stunning visuals, logos, and marketing materials using cutting-edge tools to captivate your audience.",
  },
  {
    img: '/assets/img/packages-5.png',
    alt: 'Hosting & Email',
    badges: [
      { icon: 'fa-server', label: 'Infrastructure' },
      { icon: 'fa-infinity', label: 'Unlimited' },
      { icon: 'fa-user', label: 'Dedicated' },
    ],
    title: 'Hosting and Email Creation',
    category: 'Tech Infrastructure Services',
    desc: 'Empower your business with robust hosting and email creation. Secure, scalable hosting solutions and custom email setups for seamless online operations.',
  },
  {
    img: '/assets/img/packages-1.png',
    alt: 'Web & Software Development',
    badges: [
      { icon: 'fa-code', label: 'Custom' },
      { icon: 'fa-infinity', label: 'Unlimited' },
      { icon: 'fa-user', label: 'Dedicated' },
    ],
    title: 'Web & Software Development',
    category: 'Tech Development Services',
    desc: 'Build the future with our full-stack web and software development package. From responsive websites and SaaS platforms to custom applications, we deliver scalable solutions.',
  },
]

const GAP = 24 // px between cards

export default function Services() {
  const [current, setCurrent] = useState(0)
  const [cols, setCols] = useState(3)
  const timerRef = useRef(null)

  // Responsive column count
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setCols(1)
      else if (window.innerWidth < 992) setCols(2)
      else setCols(3)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, services.length - cols)

  const goNext = useCallback(
    () => setCurrent((c) => (c >= maxIndex ? 0 : c + 1)),
    [maxIndex]
  )
  const goPrev = () => setCurrent((c) => (c <= 0 ? maxIndex : c - 1))

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(goNext, 3000)
  }, [goNext])

  const stopTimer = () => clearInterval(timerRef.current)

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [startTimer])

  const scrollToContact = () =>
    document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' })

  // translate: each step moves by one card-width + gap
  // card width = (100% - (cols-1)*GAP) / cols
  // shift for `current` steps = current * (cardWidth + GAP)
  // In % terms: one card = 100/cols %, gap in px
  const translateX = `calc(-${current} * ((100% - ${(cols - 1) * GAP}px) / ${cols} + ${GAP}px))`

  return (
    <div className="container-fluid packages py-5" id="services">
      <div className="container py-5">

        {/* Title row with arrows */}
        <div
          className="d-flex align-items-end justify-content-between mb-5 flex-wrap gap-3 reveal"
        >
          <div>
            <h5 className="section-title px-3">Services</h5>
            <h2 className="h1 mb-0">What We Offer</h2>
          </div>
          <div className="d-flex gap-2">
            <button
              onClick={() => { goPrev(); stopTimer(); startTimer() }}
              style={arrowStyle}
              aria-label="Previous service"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              onClick={() => { goNext(); stopTimer(); startTimer() }}
              style={arrowStyle}
              aria-label="Next service"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          style={{ overflow: 'hidden' }}
          onMouseEnter={stopTimer}
          onMouseLeave={startTimer}
        >
          <div
            style={{
              display: 'flex',
              gap: `${GAP}px`,
              transform: `translateX(${translateX})`,
              transition: 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
              alignItems: 'stretch',
            }}
          >
            {services.map((s, i) => (
              <ServiceCard key={i} s={s} cols={cols} gap={GAP} onBook={scrollToContact} />
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="d-flex justify-content-center gap-2 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); stopTimer(); startTimer() }}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: current === i ? '28px' : '8px',
                height: '8px',
                borderRadius: current === i ? '4px' : '50%',
                background: current === i ? '#3b82f6' : 'rgba(255,255,255,0.2)',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: current === i ? '0 0 8px rgba(59,130,246,0.7)' : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Arrow button shared style ─── */
const arrowStyle = {
  padding: '8px 20px',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '50px',
  background: 'rgba(255,255,255,0.04)',
  backdropFilter: 'blur(10px)',
  color: '#3b82f6',
  cursor: 'pointer',
  transition: 'background 0.3s, border-color 0.3s',
  fontSize: '0.9rem',
}

/* ─── Individual card ─── */
function ServiceCard({ s, cols, gap, onBook }) {
  const cardWidth = `calc((100% - ${(cols - 1) * gap}px) / ${cols})`

  return (
    <div
      className="packages-item"
      style={{
        minWidth: cardWidth,
        width: cardWidth,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        borderRadius: '16px',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <img
          src={s.img}
          alt={s.alt}
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
        />
        {/* Badge bar */}
        <div
          className="packages-info d-flex"
          style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', zIndex: 5 }}
        >
          {s.badges.map((b, bi) => (
            <small
              key={bi}
              className={`flex-fill text-center py-2${bi < s.badges.length - 1 ? ' border-end' : ''}`}
            >
              <i className={`fa ${b.icon} me-1`}></i>{b.label}
            </small>
          ))}
        </div>
      </div>

      {/* Text body */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#161616', padding: '20px 20px 0' }}>
        <h5 style={{ color: '#fff', fontFamily: "'Orbitron', sans-serif", fontSize: '0.95rem', marginBottom: '4px' }}>
          {s.title}
        </h5>
        <small style={{ color: '#3b82f6', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '2px', fontWeight: 600 }}>
          {s.category}
        </small>
        <div style={{ margin: '8px 0' }}>
          {[...Array(5)].map((_, si) => (
            <i key={si} className="fa fa-star" style={{ color: '#f59e0b', fontSize: '0.75rem', marginRight: '2px' }}></i>
          ))}
        </div>
        <p style={{ color: '#909090', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '20px', flex: 1 }}>
          {s.desc}
        </p>
      </div>

      {/* Book button */}
      <button
        onClick={onBook}
        style={{
          background: 'linear-gradient(135deg, #13357B, #2563eb)',
          border: 'none',
          color: '#fff',
          padding: '12px 20px',
          fontWeight: 600,
          fontSize: '0.9rem',
          cursor: 'pointer',
          textAlign: 'left',
          transition: 'opacity 0.3s',
        }}
      >
        Book Now <i className="fa fa-arrow-right ms-1"></i>
      </button>
    </div>
  )
}
