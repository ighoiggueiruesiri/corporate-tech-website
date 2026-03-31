import { useState, useRef, useEffect } from 'react'
import VideoModal from './VideoModal.jsx'

/* ─── data helpers ─────────────────────────────── */
const vid = (src, label, title, action = 'Explore Project') => ({
  type: 'video', src, label, title, action,
})
const img = (src, label, title) => ({
  type: 'image', src, label, title,
})

/* ─── project lists ────────────────────────────── */
const ALL = [
  vid('assets/video/ecommerce.mp4',  'View Live Site',  'E-Commerce Website'),
  vid('assets/video/academy.mp4',    'View Live Site',  'Talent Hub Website'),
  vid('assets/video/cooperate.mp4',  'View Live Site',  'Cooperate Website'),
  vid('assets/video/portfolio.mp4',  'View Live Site',  'Portfolio Website'),
  vid('assets/video/data-1.MP4',     'View Dashboard',  'Real-time Data Analytics', 'View Details'),
  vid('assets/video/data-2.MP4',     'View Dashboard',  'Real-time Data Analytics', 'View Details'),
  vid('assets/video/dev-2.MP4',      'View Live Site',  'Web Application', 'View'),
  vid('assets/video/design.MP4',     'View Portfolio',  'Branding Design', 'View Details'),
  vid('assets/video/app-1.MP4',      'View Live Site',  'Custom Web & Software Platform'),
]
const SOCIAL = [
  img('assets/img/sads-1.jpg', '1 Photo', 'Social Media Content'),
  img('assets/img/sads-2.jpg', '1 Photo', 'Social Media Content'),
]
const DATA = [
  img('assets/img/analysis-1.JPG', 'Explore', 'Road Accident Dashboard'),
  img('assets/img/analysis-2.png', 'Explore', 'Sales Analytics Dashboard'),
]
const DESIGN = [
  img('assets/img/design-1.jpg', 'Explore', 'Graphic Design'),
  img('assets/img/design-2.jpg', 'Explore', 'Branding Design'),
]
const DEV = [
  vid('assets/video/dev-1.MP4', 'View Live Site', 'Web Application', 'Explore'),
  vid('assets/video/dev-2.MP4', 'View Live Site', 'Web Application', 'Explore'),
]

const TABS = [
  { id: 'all',    label: 'All Projects',    items: ALL },
  { id: 'social', label: 'Social Media',    items: SOCIAL },
  { id: 'data',   label: 'Data & Analytics',items: DATA },
  { id: 'design', label: 'Design',          items: DESIGN },
  { id: 'dev',    label: 'Development',     items: DEV },
]

/* ─── shared overlay + icon styles (inline so they work regardless of CSS ancestor chain) ─ */
const overlayBase = {
  position: 'absolute',
  bottom: '-100%',
  left: 0,
  width: '100%',
  zIndex: 3,
  transition: '0.45s cubic-bezier(0.4, 0, 0.2, 1)',
  background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
  padding: '24px 20px 20px',
  pointerEvents: 'none',
  textAlign: 'left',
}
const overlayVisible = { ...overlayBase, bottom: 0 }

const iconWrap = {
  position: 'absolute',
  top: '12px',
  right: '12px',
  zIndex: 10,
  width: '44px',
  height: '44px',
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.15)',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.25)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'background 0.3s',
}

/* ─── video card ─────────────────────────────────── */
function VideoCard({ project, colClass, onPlay }) {
  const videoRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {})
        else el.pause()
      },
      { rootMargin: '100px', threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div className={colClass}>
      {/* position:relative on this wrapper is what makes absolute children work */}
      <div
        style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', cursor: 'pointer' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="metadata"
          poster="assets/img/loading-placeholder.png"
          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
        >
          <source src={project.src} type="video/mp4" />
        </video>

        {/* Overlay — slides up on hover */}
        <div style={hovered ? overlayVisible : overlayBase}>
          <div style={{ pointerEvents: 'auto' }}>
            <button
              className="btn btn-primary text-white rounded-pill py-2 px-3"
              style={{ fontSize: '0.8rem', marginBottom: '10px', border: '1px solid rgba(255,255,255,0.3)' }}
              onClick={() => onPlay(project.src)}
            >
              {project.label}
            </button>
            <h4 style={{ color: '#fff', marginBottom: '8px', fontSize: '1.1rem' }}>{project.title}</h4>
            <button
              onClick={() => onPlay(project.src)}
              style={{ background: 'none', border: 'none', color: '#fff', padding: 0, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, transition: 'color 0.3s' }}
              onMouseEnter={e => e.target.style.color = '#3b82f6'}
              onMouseLeave={e => e.target.style.color = '#fff'}
            >
              {project.action} <i className="fas fa-arrow-right ms-2"></i>
            </button>
          </div>
        </div>

        {/* Play icon — top-right corner */}
        <div
          style={iconWrap}
          onClick={() => onPlay(project.src)}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(37,99,235,0.8)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
        >
          <i className="fas fa-play" style={{ color: '#fff', fontSize: '14px', marginLeft: '2px' }}></i>
        </div>
      </div>
    </div>
  )
}

/* ─── image card ─────────────────────────────────── */
function ImgCard({ project, colClass }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div className={colClass}>
      <div
        style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', cursor: 'pointer' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={project.src}
          alt={project.title}
          style={{ display: 'block', width: '100%', transition: 'transform 0.5s', transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
        />

        {/* Overlay */}
        <div style={hovered ? overlayVisible : overlayBase}>
          <div style={{ pointerEvents: 'auto' }}>
            <span
              className="btn btn-primary text-white rounded-pill py-2 px-3"
              style={{ fontSize: '0.8rem', marginBottom: '10px', border: '1px solid rgba(255,255,255,0.3)', display: 'inline-block' }}
            >
              {project.label}
            </span>
            <h4 style={{ color: '#fff', marginBottom: '8px', fontSize: '1.1rem' }}>{project.title}</h4>
            <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 500 }}>
              View Portfolio <i className="fas fa-arrow-right ms-2"></i>
            </span>
          </div>
        </div>

        {/* Zoom / expand icon — top-right corner */}
        <a
          href={project.src}
          target="_blank"
          rel="noreferrer"
          style={{
            ...iconWrap,
            textDecoration: 'none',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(37,99,235,0.8)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
        >
          <i className="fas fa-expand-alt" style={{ color: '#fff', fontSize: '14px' }}></i>
        </a>
      </div>
    </div>
  )
}

/* ─── "All" tab uses the original staggered grid ─── */
function AllLayout({ items, onPlay }) {
  // first 8 in the left 2/3 panel, last one in right 1/3 (tall)
  const left  = items.slice(0, 8)
  const right = items[8]

  return (
    <div className="row g-4">
      <div className="col-xl-8">
        <div className="row g-4">
          {left.map((p, i) => (
            p.type === 'video'
              ? <VideoCard key={i} project={p} colClass={i === 0 ? 'col-12' : 'col-lg-6'} onPlay={onPlay} />
              : <ImgCard   key={i} project={p} colClass={i === 0 ? 'col-12' : 'col-lg-6'} />
          ))}
        </div>
      </div>

      {right && (
        <div className="col-xl-4">
          <VideoCard project={right} colClass="col-12 h-100" onPlay={onPlay} />
        </div>
      )}
    </div>
  )
}

/* ─── main component ─────────────────────────────── */
export default function Projects() {
  const [activeTab, setActiveTab] = useState('all')
  const [modalSrc, setModalSrc]   = useState(null)

  const tab = TABS.find((t) => t.id === activeTab)

  return (
    <>
      <div className="container-fluid destination py-5" id="projects">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5 reveal" style={{ maxWidth: '700px' }}>
            <h5 className="section-title px-3">Portfolio</h5>
            <h1 className="mb-0">Our Recent Projects</h1>
          </div>

          {/* Tab pills */}
          <div className="tab-class text-center">
            <ul className="nav nav-pills d-inline-flex justify-content-center mb-5 flex-wrap gap-2">
              {TABS.map((t) => (
                <li key={t.id} className="nav-item">
                  <button
                    className={`d-flex py-2 px-4 border border-primary bg-light rounded-pill${activeTab === t.id ? ' active' : ''}`}
                    onClick={() => setActiveTab(t.id)}
                  >
                    <span>{t.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Content */}
            <div className="tab-content">
              {activeTab === 'all' ? (
                <AllLayout items={tab.items} onPlay={setModalSrc} />
              ) : (
                <div className="row g-4">
                  {tab.items.map((p, i) =>
                    p.type === 'video'
                      ? <VideoCard key={i} project={p} colClass="col-lg-6" onPlay={setModalSrc} />
                      : <ImgCard   key={i} project={p} colClass="col-lg-6" />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {modalSrc && <VideoModal src={modalSrc} onClose={() => setModalSrc(null)} />}
    </>
  )
}
