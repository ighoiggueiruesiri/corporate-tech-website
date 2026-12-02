import { useState, useEffect, useCallback } from 'react'

const slides = [
  {
    img: '/assets/img/carousel-2.jpg',
    alt: 'Resourcexity web and software development',
    tag: 'Trusted Tech Partner',
    heading: 'Web & Software Development',
    desc: 'From custom websites and apps to design and branding, we build the very best tailor-made digital products for businesses and personal brands, at affordable cost and with superb ongoing support.',
    long: true,
  },
  {
    img: '/assets/img/carousel-1.jpg',
    alt: 'Tech Services',
    tag: 'Explore',
    heading: 'TECH SERVICES',
    desc: 'With professional and experienced personnel, we help solve digital needs and deliver innovative solutions that empower your brand to thrive in the digital landscape.',
  },
  {
    img: '/assets/img/carousel-3.jpg',
    alt: 'Web Development Experts',
    tag: "We're",
    heading: 'DEV EXPERTS',
    desc: 'Transform your business by crafting stunning, responsive websites tailored to elevate your brand and deeply engage your target audience.',
  },
]

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [])
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <div className="carousel-header">
      <div id="carouselId" className="carousel slide" style={{ position: 'relative' }}>
        {/* Indicators */}
        <ol className="carousel-indicators" style={{ zIndex: 10 }}>
          {slides.map((_, i) => (
            <li
              key={i}
              data-bs-target="#carouselId"
              className={i === current ? 'active' : ''}
              onClick={() => setCurrent(i)}
              style={{ cursor: 'pointer' }}
            />
          ))}
        </ol>

        {/* Slides */}
        {/* 🌟 HIGHLIGHT: Added explicit height to prevent layout collapse when items are absolute */}
        <div className="carousel-inner" role="listbox" style={{ height: '100vh', overflow: 'hidden' }}>
          {slides.map((slide, i) => (
            <div
              key={i}
              // 🌟 HIGHLIGHT: Removed dynamic 'active' class so Bootstrap doesn't force display:none
              className="carousel-item"
              // 🌟 HIGHLIGHT: Stacked everything, forced display:block, and added smooth opacity transition
              style={{
                display: 'block',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: i === current ? 1 : 0,
                visibility: i === current ? 'visible' : 'hidden',
                transition: 'opacity 0.8s ease-in-out, visibility 0.8s ease-in-out',
                zIndex: i === current ? 2 : 1,
              }}
            >
              <img
                src={slide.img}
                className="img-fluid"
                alt={slide.alt}
                // First slide is the largest visible element on load, so load it
                // first; the others can wait.
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchpriority={i === 0 ? 'high' : 'auto'}
                style={{ height: '100vh', width: '100%', objectFit: 'cover' }}
              />
              <div className="carousel-caption">
                <div className="p-3" style={{ maxWidth: '860px' }}>
                  <div className="carousel-tag">{slide.tag}</div>
                  {/* Only the first slide is the page's <h1>; the rest are <h2> */}
                  {i === 0 ? (
                    <h1 className={`display-2 text-capitalize mb-4${slide.long ? ' hero-title-long' : ''}`}>
                      {slide.heading}
                    </h1>
                  ) : (
                    <h2 className="display-2 text-capitalize mb-4">{slide.heading}</h2>
                  )}
                  <p className="mb-5">{slide.desc}</p>
                  <div className="btn-group-hero d-flex align-items-center justify-content-center flex-wrap gap-3">
                    <button
                      className="btn btn-primary py-3 px-5"
                      onClick={() => scrollTo('contact-us')}
                    >
                      <i className="fas fa-paper-plane me-2"></i> Book Us
                    </button>
                    <a
                      className="btn btn-success py-3 px-5"
                      href="https://wa.me/2348037654168"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-whatsapp me-2"></i> Chat Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button className="carousel-control-prev" type="button" onClick={prev} style={{ zIndex: 10 }}>
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" onClick={next} style={{ zIndex: 10 }}>
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  )
}