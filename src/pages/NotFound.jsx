import { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  // Ensure back-to-top button works on 404 page too
  useEffect(() => {
    const btn = document.querySelector('.back-to-top')
    if (!btn) return
    const onScroll = () => { btn.style.display = window.scrollY > 300 ? 'flex' : 'none' }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Seo
        title="Page not found | Resourcexity"
        description="This page doesn't exist. Head back to Resourcexity."
        path="/404"
        noindex
      />
      {/* Minimal nav on 404 */}
      <div className="container-fluid position-relative p-0">
        <Navbar />
      </div>

      <div className="error-404-section py-5">
        <div
          className="container py-5 text-center"
          style={{ position: 'relative', zIndex: 2 }}
        >
          <div className="row justify-content-center">
            <div className="col-lg-7" style={{ position: 'relative' }}>

              {/* Big 404 */}
              <div className="error-404-number mb-3">404</div>

              {/* Icon */}
              <div className="mb-4">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    background: 'rgba(37, 99, 235, 0.12)',
                    border: '1px solid rgba(37, 99, 235, 0.4)',
                    boxShadow: '0 0 30px rgba(37, 99, 235, 0.3)',
                  }}
                >
                  <i className="fas fa-satellite-dish fa-2x" style={{ color: '#3b82f6' }}></i>
                </span>
              </div>

              {/* Badge */}
              <div className="mb-4">
                <span className="section-title">Signal Lost</span>
              </div>

              <h1 className="mb-3" style={{ fontSize: '1.75rem', color: '#e2e8f0' }}>
                Page Not Found
              </h1>

              <p
                className="mb-5"
                style={{
                  color: '#94a3b8',
                  fontSize: '1rem',
                  maxWidth: '480px',
                  margin: '0 auto 2rem',
                  lineHeight: '1.8',
                }}
              >
                The page you're looking for seems to have drifted into deep space. Let's get you
                back to mission control.
              </p>

              <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
                <a className="btn btn-primary py-3 px-5" href="/">
                  <i className="fas fa-home me-2"></i> Back to Home
                </a>
                <a className="btn btn-light py-3 px-5" href="/#contact-us">
                  <i className="fas fa-envelope me-2"></i> Contact Us
                </a>
              </div>

              {/* Floating dots */}
              <div
                style={{
                  position: 'absolute',
                  top: '10%',
                  left: '5%',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'rgba(37,99,235,0.6)',
                  animation: 'float1 3s ease-in-out infinite',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '30%',
                  right: '8%',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: 'rgba(19,53,123,0.5)',
                  animation: 'float2 4s ease-in-out infinite',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '20%',
                  left: '10%',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'rgba(59,130,246,0.4)',
                  animation: 'float3 5s ease-in-out infinite',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* ✅ FIX (hydration + broken CSS): React escapes text children on the server, so quotes/&lt;/&gt; in <style> text became &#x27; etc.
                Browsers do not decode entities inside <style>, so server text != client text (React errors #418/#423/#425). dangerouslySetInnerHTML keeps the CSS exact. */}
            <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float1 { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-18px) scale(1.3); } }
        @keyframes float2 { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-24px) scale(0.8); } }
        @keyframes float3 { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-14px) scale(1.5); } }
      ` }} />
    </>
  )
}
