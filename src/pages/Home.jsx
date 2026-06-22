import { useEffect } from 'react'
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
    </>
  )
}
