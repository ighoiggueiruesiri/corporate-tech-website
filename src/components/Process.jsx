const steps = [
  {
    icon: 'fa-search',
    num: '01',
    title: 'Discovery & Planning',
    desc: 'We understand your goals, audience, and requirements to create a clear roadmap for success.',
  },
  {
    icon: 'fa-palette',
    num: '02',
    title: 'Design & Development',
    desc: 'Crafting stunning visuals and building robust, scalable solutions to your specification.',
  },
  {
    icon: 'fa-vial',
    num: '03',
    title: 'Testing & Refinement',
    desc: 'Rigorous quality checks to ensure every feature works perfectly before delivery.',
  },
  {
    icon: 'fa-rocket',
    num: '04',
    title: 'Launch & Support',
    desc: 'Deployment with ongoing maintenance and fast support for long-term success.',
  },
]

export default function Process() {
  return (
    <div className="container-fluid process py-5 bg-light">
      <div className="container py-5">
        <div className="mx-auto text-center mb-5 reveal" style={{ maxWidth: '700px' }}>
          <h5 className="section-title px-3">Our Process</h5>
          <h2 className="h1 mb-0">How We Bring Your Vision to Life</h2>
        </div>
        <div className="row g-4">
          {steps.map((step, i) => (
            <div key={i} className={`col-lg-3 col-md-6 reveal reveal-delay-${i + 1}`}>
              <div className="feature-item text-center p-4 h-100">
                <div className="mb-4" style={{ position: 'relative', display: 'inline-block' }}>
                  <div
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #13357B, #2563eb)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                      boxShadow: '0 0 30px rgba(37,99,235,0.4)',
                    }}
                  >
                    <i className={`fas ${step.icon} fa-2x text-white`}></i>
                  </div>
                  <span
                    style={{
                      position: 'absolute',
                      top: '-6px',
                      right: '-6px',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: '#3b82f6',
                      color: 'white',
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid #06091a',
                    }}
                  >
                    {step.num}
                  </span>
                </div>
                <h5>{step.title}</h5>
                <p className="mb-0">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
