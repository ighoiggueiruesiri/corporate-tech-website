import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState(null) // 'success' | 'error' | null

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          ...formData,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const contactInfo = [
    { icon: 'fa-map-marker-alt', title: 'Address', value: 'Lekki, Lagos, Nigeria' },
    { icon: 'fa-phone-alt', title: 'Mobile', value: '+234 803 765 4168' },
    { icon: 'fa-envelope-open', title: 'Email', value: 'resourcexity@gmail.com' },
  ]

  return (
    <div className="container-fluid contact py-5" id="contact-us">
      <div className="container py-5">
        <div className="mx-auto text-center mb-5 reveal" style={{ maxWidth: '700px' }}>
          <h5 className="section-title px-3">Contact Us</h5>
          <h1 className="mb-0">Let's Build Something Together</h1>
        </div>

        <div className="row g-5 align-items-start">

          {/* Contact info card */}
          <div className="col-lg-4 reveal">
            <div className="bg-white rounded p-4">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  className={`text-center${i < contactInfo.length - 1 ? ' mb-4 pb-4' : ''}`}
                  style={i < contactInfo.length - 1 ? { borderBottom: '1px solid rgba(59,130,246,0.15)' } : {}}
                >
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      background: 'rgba(37,99,235,0.12)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px',
                    }}
                  >
                    <i className={`fa ${info.icon}`} style={{ color: '#3b82f6', fontSize: '1.4rem' }}></i>
                  </div>
                  <h4>{info.title}</h4>
                  <p className="mb-0">{info.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="col-lg-8 reveal reveal-delay-2">
            <h3 className="mb-2">Send us a message</h3>
            <p className="mb-4">
              Let's take your business to the next level! Fill out the form below — we'd love to hear
              from you and will reach out as soon as possible.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control border-0"
                      id="name"
                      name="name"
                      placeholder=" "
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="name">Your Name</label>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-floating">
                    <input
                      type="email"
                      className="form-control border-0"
                      id="email"
                      name="email"
                      placeholder=" "
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="email">Your Email</label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control border-0"
                      id="subject"
                      name="subject"
                      placeholder=" "
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    <label htmlFor="subject">Subject</label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-floating">
                    <textarea
                      className="form-control border-0"
                      placeholder=" "
                      id="message"
                      name="message"
                      style={{ height: '160px' }}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                    <label htmlFor="message">Message</label>
                  </div>
                </div>
                <div className="col-12">
                  <button className="btn btn-primary w-100 py-3" type="submit">
                    <i className="fas fa-paper-plane me-2"></i> Send Message
                  </button>
                </div>
                {status === 'success' && (
                  <div className="col-12">
                    <div
                      className="alert"
                      style={{
                        background: 'rgba(37,211,102,0.1)',
                        border: '1px solid rgba(37,211,102,0.3)',
                        color: '#25d366',
                        borderRadius: '10px',
                      }}
                    >
                      <i className="fas fa-check-circle me-2"></i>
                      Message sent successfully! We'll get back to you soon.
                    </div>
                  </div>
                )}
                {status === 'error' && (
                  <div className="col-12">
                    <div
                      className="alert"
                      style={{
                        background: 'rgba(239,68,68,0.1)',
                        border: '1px solid rgba(239,68,68,0.3)',
                        color: '#f87171',
                        borderRadius: '10px',
                      }}
                    >
                      <i className="fas fa-exclamation-circle me-2"></i>
                      Something went wrong. Please try again or email us directly.
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* Map */}
          <div className="col-12 reveal">
            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(59,130,246,0.18)' }}>
              <iframe
                width="100%"
                height="500"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                title="Resourcexity Location"
                src="https://maps.google.com/maps?width=100%25&height=500&hl=en&q=Lekki,%20Lagos,%20Nigeria+(Resourcexity)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
