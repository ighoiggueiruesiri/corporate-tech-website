import { useEffect, useState } from 'react'

// ✅ FIX: `isHome` is now a prop (Home passes it) instead of reading the URL through the old router library.
export default function Navbar({ isHome = false }) {
  const [sticky, setSticky] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    if (id === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const navClass = `navbar navbar-expand-lg navbar-light fixed-top px-4 px-lg-5 py-3 py-lg-0${sticky ? ' sticky-top' : ''}`

  return (
    <nav className={navClass} aria-label="Main">
      {/* On other pages the logo is a normal link home; on Home it scrolls to top */}
      <a href="/" className="navbar-brand p-0" onClick={isHome ? (e) => scrollTo(e, '/') : undefined}>
        <img src="/assets/img/logo.png" alt="Resourcexity Logo" style={{ maxHeight: sticky ? '48px' : '58px', transition: 'all 0.35s' }} />
      </a>

      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
      >
        <span className="fa fa-bars"></span>
      </button>

      <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="navbarCollapse">
        <div className="navbar-nav ms-auto py-0">
          {[
            { label: 'Home', id: '/' },
            { label: 'About', id: 'about-us' },
            { label: 'Services', id: 'services' },
            { label: 'Projects', id: 'projects' },
            { label: 'Testimonials', id: 'testimonial' },
            { label: 'Contact', id: 'contact-us' },
          ].map(({ label, id }) => (
            <a
              key={id}
              href={id === '/' ? '/' : isHome ? `#${id}` : `/#${id}`}
              className="nav-item nav-link"
              onClick={isHome ? (e) => scrollTo(e, id) : undefined}
            >
              {label}
            </a>
          ))}
          
        </div>
      </div>
    </nav>
  )
}
