import { useEffect } from 'react'
// ✅ FIX: Spinner import removed (see below)
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import TrustStrip from '../components/TrustStrip.jsx'
import Polish from '../components/Polish.jsx'
import About from '../components/About.jsx'
import Services from '../components/Services.jsx'
import Process from '../components/Process.jsx'
import WhyUs from '../components/WhyUs.jsx'
import Projects from '../components/Projects.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Counter from '../components/Counter.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'

function useScrollReveal() {
  useEffect(() => {
    // Run on mount + re-run whenever DOM changes (sections loaded)
    const observe = () => {
      const elements = document.querySelectorAll('.reveal')
      if (!('IntersectionObserver' in window) || !elements.length) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('revealed')
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
      )

      elements.forEach((el) => observer.observe(el))
      return observer
    }

    const observer = observe()
    return () => observer && observer.disconnect()
  }, [])
}

// Video autoplay is handled per-card inside Projects.jsx via individual IntersectionObservers

function useBackToTop() {
  useEffect(() => {
    const btn = document.querySelector('.back-to-top')
    if (!btn) return

    const onScroll = () => {
      btn.style.display = window.scrollY > 300 ? 'flex' : 'none'
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}

export default function Home() {
  useScrollReveal()
  useBackToTop()

  return (
    <>
      <Seo
        title="Resourcexity | Web & Software Development"
        description="Resourcexity is a tech company offering custom web and software development, branding, graphic design, social media content and hosting."
        path="/"
      />
      {/* ✅ FIX: <Spinner /> REMOVED. It was baked into the prerendered HTML at full
          opacity, so every visitor saw a blank dark screen until JS loaded + 400ms
          (hurts LCP / Core Web Vitals). The page is already prerendered, so a
          loading spinner is not needed. */}
      <Navbar isHome />
      <Polish />
      <div className="container-fluid position-relative p-0" style={{ paddingTop: '72px' }}>
        <Hero />
      </div>
      <TrustStrip />
      <About />
      <Projects />
      <Services />
      <Process />
      <WhyUs />
      <Testimonials />
      <Counter />
      <Contact />
      <Footer />

      {/* ✅ FIX (hydration + broken CSS): React escapes text children on the server, so quotes/&lt;/&gt; in <style> text became &#x27; etc.
                Browsers do not decode entities inside <style>, so server text != client text (React errors #418/#423/#425). dangerouslySetInnerHTML keeps the CSS exact. */}
            <style dangerouslySetInnerHTML={{ __html: `
        .view-pricing-fab {
          position: fixed;
          left: 30px;
          bottom: 30px;
          z-index: 99;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 13px 22px;
          border-radius: var(--radius-pill, 50px);
          background: linear-gradient(135deg, var(--primary, #13357B), var(--primary-glow, #2563eb));
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.3px;
          box-shadow: 0 4px 20px rgba(37, 99, 235, 0.5);
          transition: var(--transition, all 0.35s cubic-bezier(0.4, 0, 0.2, 1));
        }
        .view-pricing-fab:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(37, 99, 235, 0.7);
          color: #fff;
        }
        @media (max-width: 575.98px) {
          .view-pricing-fab {
            left: 16px;
            bottom: 16px;
            padding: 11px 18px;
            font-size: 0.8rem;
          }
        }
      ` }} />
      <a href="/pricing" className="view-pricing-fab">
        <i className="fas fa-tags"></i> View Pricing
      </a>
    </>
  )
}