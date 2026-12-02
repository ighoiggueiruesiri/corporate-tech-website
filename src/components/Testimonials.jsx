import { useState, useEffect, useCallback, useRef } from 'react'

const testimonials = [
  {
    img: '/assets/img/ohhf.png',
    alt: 'Oases Helping Hands Foundation logo',
    name: 'Oases Helping Hands Foundation',
    role: 'OHHF',
    quote:
      'Working with the web development team transformed our online presence. Our new website beautifully showcases our mission to support underserved communities, making it easier for donors to connect and contribute. The intuitive design has already boosted engagement — thank you for giving our helping hands a digital voice!',
  },
  {
    img: '/assets/img/iyf.png',
    alt: 'IYF Studio logo',
    name: 'IYF Studio',
    role: 'Creative Studio',
    quote:
      "The new website is a creative masterpiece that perfectly captures the innovative spirit of IYF Studio. From seamless portfolio galleries to interactive project showcases, it's elevated our brand and attracted top talent. This site isn't just functional — it's an extension of our artistic vision!",
  },
  {
    img: '/assets/img/talentsphere.png',
    alt: 'TalentSphere Hub logo',
    name: 'TalentSphere Hub',
    role: 'HR Platform',
    quote:
      "TalentSphere's new website is a game-changer for our people-process-performance hub. The user-friendly interface and integrated tools have streamlined client onboarding and talent matching, leading to measurable growth in our network. It's professional, scalable, and exactly what our HR ecosystem needed!",
  },
  {
    img: '/assets/img/pgc.png',
    alt: 'Proactive Guard Corporation logo',
    name: 'Proactive Guard Corporation',
    role: 'Security Services',
    quote:
      "Our revamped website has fortified Proactive Guard's online security presence — pun intended! With robust service listings, real-time contact forms, and a secure client portal, it's enhanced trust and inquiries. This site truly reflects our commitment to proactive protection.",
  },
]

const GAP = 24

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [cols, setCols] = useState(2)
  const timerRef = useRef(null)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setCols(1)
      else if (window.innerWidth < 1200) setCols(2)
      else setCols(3)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - cols)

  const goNext = useCallback(
    () => setCurrent((c) => (c >= maxIndex ? 0 : c + 1)),
    [maxIndex]
  )
  const goPrev = () => setCurrent((c) => (c <= 0 ? maxIndex : c - 1))

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(goNext, 4000)
  }, [goNext])

  const stopTimer = () => clearInterval(timerRef.current)

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [startTimer])

  const translateX = `calc(-${current} * ((100% - ${(cols - 1) * GAP}px) / ${cols} + ${GAP}px))`

  return (
    <div className="container-fluid testimonial py-5" id="testimonial">
      <div className="container py-5">

        {/* Title row with arrows */}
        <div className="d-flex align-items-end justify-content-between mb-5 flex-wrap gap-3 reveal">
          <div>
            <h5 className="section-title px-3">Testimonials</h5>
            <h2 className="h1 mb-0">What Our Clients Say</h2>
          </div>
          <div className="d-flex gap-2">
            <button
              onClick={() => { goPrev(); stopTimer(); startTimer() }}
              style={arrowStyle}
              aria-label="Previous testimonial"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              onClick={() => { goNext(); stopTimer(); startTimer() }}
              style={arrowStyle}
              aria-label="Next testimonial"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Slider — paddingTop makes room for avatar that pokes above each card */}
        <div
          style={{ overflow: 'hidden', paddingTop: '65px', marginTop: '-65px' }}
          onMouseEnter={stopTimer}
          onMouseLeave={startTimer}
        >
          <div
            style={{
              display: 'flex',
              gap: `${GAP}px`,
              transform: `translateX(${translateX})`,
              transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1)',
              alignItems: 'flex-start',
              paddingTop: '65px',
            }}
          >
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} t={t} cols={cols} gap={GAP} />
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="d-flex justify-content-center gap-2 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); stopTimer(); startTimer() }}
              aria-label={`Go to testimonial ${i + 1}`}
              style={{
                width: current === i ? '32px' : '10px',
                height: '10px',
                borderRadius: current === i ? '4px' : '50%',
                background: current === i ? '#13357B' : '#2a2a2a',
                border: `1px solid ${current === i ? 'transparent' : 'rgba(255,255,255,0.12)'}`,
                padding: 0,
                cursor: 'pointer',
                transition: 'all 0.35s',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const arrowStyle = {
  padding: '8px 20px',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '50px',
  background: 'rgba(255,255,255,0.04)',
  color: '#909090',
  cursor: 'pointer',
  transition: 'all 0.35s',
  fontSize: '0.9rem',
}

function TestimonialCard({ t, cols, gap }) {
  const cardWidth = `calc((100% - ${(cols - 1) * gap}px) / ${cols})`

  return (
    <div
      style={{
        minWidth: cardWidth,
        width: cardWidth,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Avatar — sits above the card, in normal flow */}
      <div
        style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          border: '3px solid rgba(255,255,255,0.15)',
          background: '#1a1a1a',
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          zIndex: 2,
          position: 'relative',
          marginBottom: '-50px', // pulls the card up to overlap avatar's bottom half
          flexShrink: 0,
        }}
      >
        <img
          src={t.img}
          alt={t.alt}
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Card body */}
      <div
        className="testimonial-item text-center rounded pb-4 w-100"
        style={{ paddingTop: '60px' }}  // clears the avatar overlap
      >
        {/* Quote */}
        <div className="testimonial-comment rounded p-4">
          <p style={{ color: 'rgba(232,232,232,0.8)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: 0 }}>
            "{t.quote}"
          </p>
        </div>

        {/* Name + role */}
        <div style={{ paddingTop: '20px', paddingBottom: '8px' }}>
          <h5 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '4px' }}>{t.name}</h5>
          <p style={{ color: '#3b82f6', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '8px' }}>
            {t.role}
          </p>
          <div className="d-flex justify-content-center gap-1">
            {[...Array(5)].map((_, si) => (
              <i key={si} className="fas fa-star" style={{ color: '#3b82f6' }}></i>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
