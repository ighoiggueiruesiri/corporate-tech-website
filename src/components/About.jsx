import { useNavigate } from 'react-router-dom'

export default function About() {

  const navigate = useNavigate()
  
  const features = [
    'Graphics Design',
    'Social Media Content',
    'Software & App Development',
    'Web Design & Development',
    'Data Analysis',
    'Hosting and Email Services',
  ]

  return (
    <div className="container-fluid about py-5" id="about-us">
      <div className="container py-5">
        <div className="row g-5 align-items-center">

          <div className="col-lg-5 reveal">
            <div className="h-100" style={{ borderRadius: '16px', overflow: 'hidden' }}>
              <img
                src="assets/img/about-img.jpg"
                className="img-fluid w-100 h-100"
                style={{ objectFit: 'cover', borderRadius: '16px' }}
                alt="Resourcexity Team"
              />
            </div>
          </div>

          <div className="col-lg-7 reveal reveal-delay-2">
            <h5 className="section-about-title pe-3">About Us</h5>
            <h1 className="mb-4">Welcome to <span className="text-primary">Resourcexity</span></h1>
            <p className="mb-4">
              With years of experience, our team of experts is what you need to take your business to
              the next level. We provide your brand with the services needed for building a strong
              online presence.
            </p>
            <p className="mb-4">
              As a provider of cutting-edge web solutions, we take pride in delivering bespoke
              services — from websites to graphical branding — that not only meet but exceed our
              clients' greatest expectations.
            </p>

            <div className="row gy-2 gx-3 mb-4">
              {features.map((f) => (
                <div key={f} className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right"></i>{f}
                  </p>
                </div>
              ))}
            </div>

            <div className="d-flex align-items-center gap-3 flex-wrap mt-2">
              <button
                className="btn btn-primary py-3 px-5"
                onClick={() => document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact Us
              </button>
              <a
                className="btn btn-success py-3 px-5"
                href="https://wa.me/2348037654168"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp me-2"></i> Chat Us
              </a>
              <button
                className="btn btn-outline-primary py-3 px-5"
                onClick={() => navigate('/portfolio')}
              >
                <i className="fas fa-briefcase me-2"></i> View Portfolio
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
