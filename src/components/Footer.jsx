import { EmailLink } from './Email.jsx' // ✅ FIX: hydration-safe e-mail

export default function Footer() {
  // Real links (/#section) so they work from any page and for crawlers.
  // On a page that has the section, scroll smoothly instead of reloading.
  const goTo = (e, id) => {
    const onHome = window.location.pathname === '/'
    if (id === '/') {
      if (onHome) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }
      return
    }
    const el = document.getElementById(id)
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
  }
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const navLinks = [
    { label: 'Home', id: '/' },
    { label: 'About Us', id: 'about-us' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Testimonials', id: 'testimonial' },
    { label: 'Contact', id: 'contact-us' },
  ]

  const serviceLinks = [
    'Web Development',
    'App Development',
    'Graphic Design',
    'Data Analysis',
    'Social Media',
    'Hosting & Email',
  ]

  return (
    <>
      {/* CTA / Subscribe */}
      <div className="container-fluid subscribe py-5">
        <div className="container text-center py-5" style={{ position: 'relative', zIndex: 2 }}>
          <div className="mx-auto text-center" style={{ maxWidth: '700px' }}>
            <h5 className="subscribe-title px-3 mb-4">Reasonable Price</h5>
            <h2 className="mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
              Get A Special Price
            </h2>
            <p className="mb-5" style={{ color: 'rgba(226,232,240,0.8)', fontSize: '1rem', lineHeight: '1.8' }}>
              You have the opportunity to discuss pricing and cost of any project, based on the
              nature, delivery time and size.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <button
                className="btn btn-primary py-3 px-5"
                onClick={() => scrollTo('contact-us')}
              >
                <i className="fas fa-paper-plane me-2"></i> Get a Quote
              </button>
              <a className="btn btn-light py-3 px-5" href="/pricing">
                <i className="fas fa-tags me-2"></i> View Pricing
              </a>
              <a
                className="btn btn-light py-3 px-5"
                href="https://wa.me/2348037654168"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp me-2"></i> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container-fluid footer py-5">
        <div className="container py-5">
          <div className="row g-5">

            {/* Brand + Contact */}
            <div className="col-md-6 col-lg-6 col-xl-4">
              <div className="footer-item d-flex flex-column">
                <h4 className="mb-4">Get In Touch</h4>
                {/* ✅ FIX: hydration-safe e-mail (see Email.jsx) */}
                <EmailLink address="resourcexity@gmail.com"><i className="fas fa-envelope"></i></EmailLink>
                <a href="tel:+2348037654168">
                  <i className="fas fa-phone"></i> +234 8037 654 168
                </a>
                <div
                  className="d-flex align-items-center gap-2 mt-3 pt-3"
                  style={{ borderTop: '1px solid rgba(59,130,246,0.15)' }}
                >
                  {[
                    { href: 'https://www.facebook.com/resourcexity/', icon: 'fab fa-facebook-f', title: 'Facebook' },
                    { href: 'https://www.instagram.com/resourcexity/', icon: 'fab fa-instagram', title: 'Instagram' },
                    { href: 'https://www.linkedin.com/in/iruesiri-igho-iggue-a26621193', icon: 'fab fa-linkedin-in', title: 'LinkedIn' },
                  ].map((s) => (
                    <a
                      key={s.title}
                      className="btn-square btn"
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      title={s.title}
                      aria-label={s.title}
                    >
                      <i className={s.icon}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="col-md-6 col-lg-3 col-xl-2">
              <div className="footer-item d-flex flex-column">
                <h4 className="mb-4">Navigation</h4>
                {navLinks.map((link) => (
                  <a key={link.id} href={link.id === '/' ? '/' : `/#${link.id}`} onClick={(e) => goTo(e, link.id)}>
                    <i className="fas fa-angle-right"></i> {link.label}
                  </a>
                ))}
                {/* Real links to the other pages, so crawlers can follow them */}
                <a href="/pricing">
                  <i className="fas fa-angle-right"></i> Pricing
                </a>
                <a href="/portfolio">
                  <i className="fas fa-angle-right"></i> Portfolio
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="col-md-6 col-lg-3 col-xl-3">
              <div className="footer-item d-flex flex-column">
                <h4 className="mb-4">Services</h4>
                {serviceLinks.map((s) => (
                  <a key={s} href="/#services" onClick={(e) => goTo(e, 'services')}>
                    <i className="fas fa-angle-right"></i> {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Tagline */}
            <div className="col-md-6 col-lg-12 col-xl-3">
              <div className="footer-item">
                <a href="/" className="d-inline-block mb-4" aria-label="Resourcexity home">
                  <img
                    src="/assets/img/logo.png"
                    alt="Resourcexity Logo"
                    loading="lazy"
                    decoding="async"
                    style={{ maxHeight: '56px', width: 'auto' }}
                  />
                </a>
                <p style={{ color: '#475569', fontSize: '0.875rem', lineHeight: '1.8', marginBottom: '20px' }}>
                  Building digital futures. We craft technology that works
                  as hard as you do.
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 20px',
                    borderRadius: '50px',
                    background: 'rgba(37,99,235,0.1)',
                    border: '1px solid rgba(37,99,235,0.3)',
                    fontSize: '0.8rem',
                    color: '#3b82f6',
                    fontWeight: 600,
                    letterSpacing: '1px',
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: '#3b82f6',
                      display: 'inline-block',
                      animation: 'pulse 2s infinite',
                    }}
                  ></span>
                  Available for projects
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container-fluid copyright text-body py-4">
        <div className="container">
          <div className="row g-3 align-items-center">
            <div className="col-md-12 text-center">
              <span style={{ fontSize: '0.85rem' }}>
                <i className="fas fa-copyright me-2" style={{ color: '#3b82f6' }}></i>
                <a href="/">Resourcexity</a>
                &nbsp;·&nbsp; All rights reserved
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <a
        href="#"
        className="btn btn-primary btn-md-square back-to-top"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        style={{ display: 'none' }}
      >
        <i className="fa fa-arrow-up"></i>
      </a>

      {/* ✅ FIX (hydration + broken CSS): React escapes text children on the server, so quotes/&lt;/&gt; in <style> text became &#x27; etc.
                Browsers do not decode entities inside <style>, so server text != client text (React errors #418/#423/#425). dangerouslySetInnerHTML keeps the CSS exact. */}
            <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.4); }
        }
      ` }} />
    </>
  )
}