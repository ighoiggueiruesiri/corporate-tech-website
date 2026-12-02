const features = [
  {
    icon: 'fa-wallet',
    title: 'Affordable & Transparent Pricing',
    desc: 'Custom quotes with no hidden fees — you only pay for what you need.',
    delay: 1,
  },
  {
    icon: 'fa-users',
    title: 'Expert Dedicated Team',
    desc: 'Skilled developers, designers, and analysts focused on your success.',
    delay: 2,
  },
  {
    icon: 'fa-clock',
    title: 'On-Time Delivery',
    desc: 'Clear timelines and regular updates — we always respect your schedule.',
    delay: 3,
  },
  {
    icon: 'fa-headset',
    title: '24/7 Support',
    desc: 'Post-launch maintenance and quick response whenever you need us.',
    delay: 1,
  },
  {
    icon: 'fa-cogs',
    title: 'Custom Tailored Solutions',
    desc: 'Every project built specifically around your unique business goals.',
    delay: 2,
  },
  {
    icon: 'fa-shield-alt',
    title: 'Secure & Scalable',
    desc: 'Modern tech stack with security and future growth built in from day one.',
    delay: 3,
  },
]

export default function WhyUs() {
  return (
    <div className="container-fluid feature py-5">
      <div className="container py-5">
        <div className="mx-auto text-center mb-5 reveal" style={{ maxWidth: '700px' }}>
          <h5 className="section-title px-3">Why Choose Us</h5>
          <h2 className="h1 mb-0">We Deliver Excellence</h2>
        </div>
        <div className="row g-4">
          {features.map((f, i) => (
            <div key={i} className={`col-md-6 col-lg-4 reveal reveal-delay-${f.delay}`}>
              <div className="feature-item text-center p-4">
                <i className={`fas ${f.icon} fa-3x text-primary mb-4`}></i>
                <h5>{f.title}</h5>
                <p className="mb-0">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
