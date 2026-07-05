import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Spinner from '../components/Spinner.jsx'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Services from '../components/Services.jsx'
import Process from '../components/Process.jsx'
import WhyUs from '../components/WhyUs.jsx'
import Projects from '../components/Projects.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Counter from '../components/Counter.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'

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
      <Spinner />
      <Navbar />
      <div className="container-fluid position-relative p-0" style={{ paddingTop: '72px' }}>
        <Hero />
      </div>
      <About />
      <Services />
      <Process />
      <WhyUs />
      <Projects />
      <Testimonials />
      <Counter />
      <Contact />
      <Footer />

      <style>{`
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
      `}</style>
      <Link to="/pricing" className="view-pricing-fab">
        <i className="fas fa-tags"></i> View Pricing
      </Link>
    </>
  )
}