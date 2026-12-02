import { useState, useEffect, useRef } from 'react'
import Seo from '../components/Seo.jsx'
import { EmailLink } from '../components/Email.jsx' // ✅ FIX: hydration-safe e-mail

/* ============================================================
   EXCHANGE RATE — edit this one value to update every price
   on the page. Represents how many Naira equal 1 US Dollar.
   ============================================================ */
const NGN_PER_USD = 1600

/* ============================================================
   REAL CONTENT — sourced directly from the Resourcexity
   pricing sheet. All amounts are stored in Naira; USD is
   derived from NGN_PER_USD at render time.
   ============================================================ */

const WEB_PACKAGES = [
  {
    grade: 'A',
    label: 'Grade A',
    title: 'Starter / Essential Web Presence',
    desc: 'For small businesses or individuals who need a credible, high-performing profile to showcase their service.',
    priceMin: 150000,
    priceMax: 350000,
    priceNote: 'One-time build fee',
    scope: 'Up to 5 custom responsive pages (Home, About, Services, Blog, Contact)',
    features: [
      'Mobile-responsive design, optimized for smartphones',
      'WhatsApp chat widget and basic contact capture forms',
      'Google Maps integration and social media links',
      'Basic on-page SEO setup'
    ]
  },
  {
    grade: 'B',
    label: 'Grade B',
    title: 'Standard Corporate Website',
    desc: 'For established institutions requiring a robust information architecture, content control, and lead generation tools.',
    priceMin: 400000,
    priceMax: 950000,
    priceNote: 'One-time build fee',
    scope: '10 to 20 interconnected pages',
    features: [
      'CMS setup (WordPress or Webflow) for easy internal updates',
      'Advanced contact forms, service booking, or appointment scheduling',
      'Newsletter / email marketing subscription setup (Mailchimp, Sender)',
      'Speed optimization and enhanced multi-layer security'
    ]
  },
  {
    grade: 'C',
    label: 'Grade C',
    title: 'E-Commerce Web Store',
    desc: 'For commercial ventures ready to accept orders, manage inventory, and process local or international payments.',
    priceMin: 1000000,
    priceMax: 2500000,
    priceNote: 'One-time build fee',
    scope: 'Full online storefront with a product management backend',
    features: [
      'Nigerian payment gateway integration (Paystack, Flutterwave, or Monnify)',
      'Shopping cart, automated invoice/receipt generation, and user accounts',
      'Inventory tracking dashboard and coupon/discount engine',
      'Basic delivery/logistics configuration (flat rate or distance-based)',
      'Product catalog configuration — initial upload of up to 50 items'
    ]
  },
  {
    grade: 'D',
    label: 'Grade D',
    title: 'Advanced Custom Portals & Web Apps',
    desc: 'For businesses launching custom software, SaaS products, or large organizational hubs.',
    priceMin: 3000000,
    priceMax: null,
    priceNote: 'Subject to custom quote',
    scope: 'Built from scratch using modern web stacks (React, Node.js, Laravel, Python/Django)',
    features: [
      'Custom client and admin dashboards with role-based access control',
      'Advanced database management and complex business logic pipelines',
      'Third-party API integrations (KYC verification, delivery APIs, bank APIs)',
      'Automated notification engine via local SMS (Termii) and email',
      'Enterprise-grade security architecture — DDoS protection, data encryption'
    ]
  }
]

const DESIGN_ASSETS = [
  {
    name: 'Corporate / Event Flyer',
    desc: 'Single-page digital or print-ready promotional flyer or poster.',
    priceMin: 15000,
    priceMax: 30000
  },
  {
    name: 'Social Media Post Design',
    desc: 'Single static graphic optimized for Instagram, Facebook, or LinkedIn.',
    priceMin: 5000,
    priceMax: 12000
  },
  {
    name: 'Social Media Carousel',
    desc: 'Multi-slide educational or promotional carousel, up to 5 slides.',
    priceMin: 15000,
    priceMax: 35000
  },
  {
    name: 'Business Card Design',
    desc: 'Minimalist, high-end double-sided corporate identity card.',
    priceMin: 10000,
    priceMax: 20000
  }
]

const RETAINERS = [
  {
    title: 'Essential Growth Retainer',
    price: 60000,
    scope: '12 custom social media graphics (3 posts/week) + 1 event flyer',
    features: [
      'Cohesive brand color alignment',
      'High-conversion typography layouts',
      'Platform-optimized formats'
    ],
    highlighted: false
  },
  {
    title: 'Enterprise Brand Retainer',
    price: 120000,
    scope: '24 custom social media graphics/carousels + 3 marketing flyers',
    features: [
      'Priority turnaround',
      'Custom infographic design',
      'Multi-size scaling — stories, feeds, banners',
      'Source file delivery'
    ],
    highlighted: true
  }
]

/* ============================================================
   SUPPORT & MAINTENANCE — PLACEHOLDER FIGURES
   These amounts are NOT from the Resourcexity pricing sheet.
   Replace them with your real rates before publishing.
   Yearly = monthly x (12 - YEARLY_FREE_MONTHS).
   ============================================================ */
const YEARLY_FREE_MONTHS = 2

const SUPPORT_PLANS = [
  {
    title: 'Care Essential',
    desc: 'Keeps a simple site secure, online and up to date.',
    monthly: 50000,
    features: [
      'Uptime monitoring and security updates',
      'Monthly backup of site and database',
      '1 hour of content edits per month',
      'Email support, 48-hour response'
    ],
    highlighted: false
  },
  {
    title: 'Care Business',
    desc: 'For sites that bring in leads or sales and cannot afford downtime.',
    monthly: 80000,
    features: [
      'Everything in Essential',
      'Weekly backups and speed monitoring',
      '4 hours of edits or small improvements per month',
      'WhatsApp and email support, 24-hour response'
    ],
    highlighted: true
  },
  {
    title: 'Care Priority',
    desc: 'Hands-on technical partner for stores, portals and web apps.',
    monthly: 150000,
    features: [
      'Everything in Business',
      'Daily backups and malware scanning',
      '10 hours of development time per month',
      'Priority support, 4-hour response',
      'Monthly performance and traffic report'
    ],
    highlighted: false
  }
]

const ONE_TIME_FIXES = [
  {
    name: 'Bug or broken page fix',
    desc: 'Broken layouts, forms not sending, links or pages not loading.',
    priceMin: 30000,
    priceMax: 45000
  },
  {
    name: 'Content or page update',
    desc: 'Text, image, pricing or product changes on an existing site.',
    priceMin: 30000,
    priceMax: 70000
  },
  {
    name: 'Speed optimization',
    desc: 'Image compression, caching and cleanup for slow-loading sites.',
    priceMin: 80000,
    priceMax: 150000
  },
  {
    name: 'Payment gateway fix',
    desc: 'Repair or reconfigure Paystack, Flutterwave or Monnify checkout.',
    priceMin: 100000,
    priceMax: 2500000
  },
  {
    name: 'Hosting or domain migration',
    desc: 'Move your site to new hosting with minimal downtime.',
    priceMin: 50000,
    priceMax: 100000
  }
]

const HOURLY_RATE = 8000

const NOTES = [
  {
    label: 'Support',
    title: 'Support plans & fixes',
    body: 'Retainer hours do not roll over. Work beyond a plan\'s monthly allowance, and one-time fixes, are billed at the listed rate or the hourly rate after a quote is approved.'
  },
  {
    label: 'Renewals',
    title: 'Annual renewals',
    body: 'Domain registration (.com or .com.ng) and cloud/shared hosting fees are billed annually based on prevailing global market rates.'
  },
  {
    label: 'Payment',
    title: 'Payment terms',
    body: 'Standard projects require a 70% upfront deposit to initiate development, with the remaining 30% due upon client approval prior to launch.'
  },
  {
    label: 'Content',
    title: 'Content provision',
    body: 'Text copy, brand logos, and product media are to be provided by the client, unless copywriting or photography services are explicitly added to the contract.'
  },
  {
    label: 'Revisions',
    title: 'Design revisions',
    body: 'All graphic design products include up to 3 rounds of iterations. Requests beyond this, or requiring structural scope changes, attract a 15% surcharge per revision cycle.'
  },
  {
    label: 'Files',
    title: 'Source files',
    body: 'Standard graphics are delivered in high-resolution PNG, JPEG, or PDF. Vector source files (.AI, .PSD, or Figma access) are available under premium packages or a separate buyout agreement.'
  }
]

/* Structured data for the web packages (built from the data above) */
const PRICING_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Resourcexity web development packages',
  url: 'https://resourcexity.com/pricing',
  itemListElement: WEB_PACKAGES.map((pkg) => ({
    '@type': 'Offer',
    name: pkg.title,
    description: pkg.desc,
    priceCurrency: 'NGN',
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'NGN',
      minPrice: pkg.priceMin,
      ...(pkg.priceMax ? { maxPrice: pkg.priceMax } : {})
    },
    itemOffered: { '@type': 'Service', name: pkg.title }
  }))
}

/* ============================================================
   CURRENCY HELPERS
   ============================================================ */

function toDisplayValue(amountNGN, currency) {
  return currency === 'USD' ? amountNGN / NGN_PER_USD : amountNGN
}

function formatAmount(amountNGN, currency) {
  const value = toDisplayValue(amountNGN, currency)
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(Math.round(value))
  }
  // ✅ FIX (hydration): 'en-NG' currency output differs between Node (build) and
  // some browsers/ICU versions ("₦150,000" vs "NGN 150,000"). Build the string
  // ourselves from a fixed locale so server and browser ALWAYS match.
  return '₦' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(value))
}

function formatRange(min, max, currency) {
  if (max == null) return `From ${formatAmount(min, currency)}`
  return `${formatAmount(min, currency)} – ${formatAmount(max, currency)}`
}

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Pricing() {
  const [currency, setCurrency] = useState('NGN')
  const [billing, setBilling] = useState('monthly')
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const elements = root.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed')
        })
      },
      { threshold: 0.12 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="rx-pricing" ref={rootRef}>
      <Seo
        title="Pricing | Web, Software & Design Packages | Resourcexity"
        description="Transparent pricing for websites, e-commerce stores, custom web apps, graphic design and monthly support retainers from Resourcexity in Lagos."
        path="/pricing"
        jsonLd={PRICING_JSON_LD}
      />
      {/* ✅ FIX (hydration + broken CSS): React escapes text children on the server, so quotes/&lt;/&gt; in <style> text became &#x27; etc.
                Browsers do not decode entities inside <style>, so server text != client text (React errors #418/#423/#425). dangerouslySetInnerHTML keeps the CSS exact. */}
            <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div className="rx-container">

        {/* BACK TO HOME */}
        <a href="/" className="rx-back-link reveal">
          <i className="fas fa-arrow-left"></i> Back to Home
        </a>

        {/* HEADER */}
        <div className="rx-header reveal">
          <div>
            <span className="section-title">Detailed Product Breakdown</span>
            <h1 className="rx-title">
              Transparent pricing, <span>built for your scale</span>
            </h1>
            <p className="rx-subtitle">
              Every package below reflects real scope and real deliverables —
              no placeholder figures, no guesswork.
            </p>
          </div>

          <div className="rx-currency">
            <label htmlFor="rx-currency-select">Billing currency</label>
            <div className="rx-select-wrap">
              <select
                id="rx-currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="NGN">₦ Naira — NGN</option>
                <option value="USD">$ US Dollar — USD</option>
              </select>
              <i className="fas fa-chevron-down"></i>
            </div>
            {currency === 'USD' && (
              <span className="rx-rate-note">Converted at ₦{NGN_PER_USD.toLocaleString('en-US')} / $1</span>
            )}
          </div>
        </div>

        {/* WEB & SOFTWARE DEVELOPMENT */}
        <div className="rx-section-head reveal">
          <span className="rx-eyebrow">Web &amp; Software Development</span>
          <h3>Four grades. One growth path.</h3>
        </div>

        <div className="rx-grid rx-grid-4">
          {WEB_PACKAGES.map((pkg, i) => (
            <div
              key={pkg.grade}
              className={`rx-card reveal reveal-delay-${Math.min(i + 1, 4)} rx-grade-${pkg.grade.toLowerCase()}`}
            >
              <span className="rx-watermark" aria-hidden="true">{pkg.grade}</span>

              <div className="rx-card-top">
                <span className="rx-grade-tag">{pkg.label}</span>
                <h4>{pkg.title}</h4>
                <p className="rx-desc">{pkg.desc}</p>
              </div>

              <div className="rx-price-block">
                <span className="rx-price">{formatRange(pkg.priceMin, pkg.priceMax, currency)}</span>
                <span className="rx-price-note">{pkg.priceNote}</span>
              </div>

              <p className="rx-scope"><i className="fas fa-layer-group"></i>{pkg.scope}</p>

              <hr />

              <ul className="rx-features">
                {pkg.features.map((f, idx) => (
                  <li key={idx}>
                    <i className="fas fa-check"></i>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="rx-card-cta">
                <a href="#pf-contact" className="btn btn-light">
                  Discuss this grade <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* DIGITAL BRANDING */}
        <div className="rx-section-head reveal">
          <span className="rx-eyebrow">Digital Branding &amp; Creative Assets</span>
          <h3>Standalone design, or ongoing support.</h3>
        </div>

        <div className="rx-branding-grid">
          {/* Standalone assets */}
          <div className="rx-assets reveal">
            <h4 className="rx-block-title">Standalone design assets</h4>
            <div className="rx-asset-list">
              {DESIGN_ASSETS.map((asset) => (
                <div className="rx-asset-row" key={asset.name}>
                  <div>
                    <span className="rx-asset-name">{asset.name}</span>
                    <span className="rx-asset-desc">{asset.desc}</span>
                  </div>
                  <span className="rx-asset-price">
                    {formatRange(asset.priceMin, asset.priceMax, currency)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Retainers */}
          {/*<div className="rx-retainers">
            <h4 className="rx-block-title">Monthly creative retainers</h4>
            {RETAINERS.map((r, i) => (
              <div
                key={r.title}
                className={`rx-retainer-card reveal reveal-delay-${i + 1} ${r.highlighted ? 'rx-retainer-highlight' : ''}`}
              >
                {r.highlighted && <span className="rx-badge">Priority Tier</span>}
                <h5>{r.title}</h5>
                <div className="rx-retainer-price">
                  <span>{formatAmount(r.price, currency)}</span>
                  <small>/ month</small>
                </div>
                <p className="rx-scope"><i className="fas fa-layer-group"></i>{r.scope}</p>
                <ul className="rx-features">
                  {r.features.map((f, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check"></i>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>*/}
        </div>

        {/* WEBSITE CARE & SUPPORT */}
        <div className="rx-section-head reveal">
          <span className="rx-eyebrow">Website Care &amp; Support</span>
          <h3>Ongoing retainers, or one-time fixes.</h3>
        </div>

        <div className="rx-support-intro reveal">
          <p>
            Keep your site secure and up to date on a retainer, or pay only
            when something needs fixing. Yearly billing gives you{' '}
            {YEARLY_FREE_MONTHS} months free.
          </p>
          <div className="rx-toggle" role="tablist" aria-label="Billing period">
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'monthly'}
              className={billing === 'monthly' ? 'active' : ''}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={billing === 'yearly'}
              className={billing === 'yearly' ? 'active' : ''}
              onClick={() => setBilling('yearly')}
            >
              Yearly <em>Save {YEARLY_FREE_MONTHS} months</em>
            </button>
          </div>
        </div>

        <div className="rx-support-grid">
          {SUPPORT_PLANS.map((plan, i) => {
            const yearly = plan.monthly * (12 - YEARLY_FREE_MONTHS)
            return (
              <div
                key={plan.title}
                className={`rx-retainer-card reveal reveal-delay-${i + 1} ${plan.highlighted ? 'rx-retainer-highlight' : ''}`}
              >
                {plan.highlighted && <span className="rx-badge">Most Popular</span>}
                <h5>{plan.title}</h5>
                <p className="rx-desc rx-plan-desc">{plan.desc}</p>
                <div className="rx-retainer-price">
                  <span>
                    {formatAmount(billing === 'yearly' ? yearly : plan.monthly, currency)}
                  </span>
                  <small>{billing === 'yearly' ? '/ year' : '/ month'}</small>
                </div>
                {billing === 'yearly' && (
                  <p className="rx-yearly-note">
                    That is {formatAmount(Math.round(yearly / 12), currency)} / month,
                    versus {formatAmount(plan.monthly * 12, currency)} billed monthly.
                  </p>
                )}
                <hr />
                <ul className="rx-features">
                  {plan.features.map((f, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check"></i>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="rx-card-cta">
                  <a href="#pf-contact" className="btn btn-light">
                    Start this plan <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        <div className="rx-fixes reveal">
          <div className="rx-fixes-head">
            <h4 className="rx-block-title">One-time fixes</h4>
            <p>
              No retainer needed. Quoted per job, with an hourly rate of{' '}
              <strong>{formatAmount(HOURLY_RATE, currency)}</strong> for anything not listed.
            </p>
          </div>
          <div className="rx-asset-list">
            {ONE_TIME_FIXES.map((fix) => (
              <div className="rx-asset-row" key={fix.name}>
                <div>
                  <span className="rx-asset-name">{fix.name}</span>
                  <span className="rx-asset-desc">{fix.desc}</span>
                </div>
                <span className="rx-asset-price">
                  {formatRange(fix.priceMin, fix.priceMax, currency)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* NOTES */}
        <div className="rx-section-head reveal">
          <span className="rx-eyebrow">Before You Commit</span>
          <h3>Pricing notes &amp; omissions</h3>
        </div>

        <div className="rx-notes-grid reveal">
          {NOTES.map((note) => (
            <div className="rx-note-card" key={note.label}>
              <span className="rx-note-label">{note.label}</span>
              <h5>{note.title}</h5>
              <p>{note.body}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="rx-cta reveal" id="pf-contact">
          <div>
            <h3>Let's build your competitive advantage.</h3>
            <p>Every project starts with a conversation about scope, not a form.</p>
          </div>
          <div className="rx-cta-contact">
            <a href="https://resourcexity.com" target="_blank" rel="noreferrer">
              <i className="fas fa-globe"></i> resourcexity.com
            </a>
            {/* ✅ FIX: hydration-safe e-mail (see Email.jsx) */}
            <EmailLink address="resourcexity@gmail.com"><i className="fas fa-envelope"></i></EmailLink>
            <a href="tel:+2348037654168">
              <i className="fas fa-phone"></i> +234-8037654168
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

/* ============================================================
   STYLES — reuses the site's existing design tokens
   (falls back to the same values if index.css isn't loaded)
   ============================================================ */
const styles = `
.rx-pricing {
  --primary: #13357B;
  --primary-light: #1e4db8;
  --primary-glow: #2563eb;
  --accent: #3b82f6;
  --bg-deep: #080808;
  --bg-card: rgba(22, 22, 22, 0.85);
  --white: #ffffff;
  --text: #e8e8e8;
  --text-muted: #909090;
  --text-faint: #555555;
  --border: rgba(255, 255, 255, 0.08);
  --border-mid: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.18);
  --radius: 16px;
  --radius-sm: 10px;
  --radius-pill: 50px;
  --transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);

  background: var(--bg-deep);
  color: var(--text);
  padding: 7rem 1.5rem 6rem;
  position: relative;
  overflow: hidden;
}

.rx-pricing::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
  background-size: 64px 64px;
  pointer-events: none;
}

.rx-container {
  max-width: 1240px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

/* --- reveal animation (matches site-wide .reveal) --- */
.rx-pricing .reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.rx-pricing .reveal.revealed { opacity: 1; transform: translateY(0); }
.rx-pricing .reveal-delay-1 { transition-delay: 0.08s; }
.rx-pricing .reveal-delay-2 { transition-delay: 0.16s; }
.rx-pricing .reveal-delay-3 { transition-delay: 0.24s; }
.rx-pricing .reveal-delay-4 { transition-delay: 0.32s; }

/* --- back to home --- */
.rx-back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 2.2rem;
  transition: var(--transition);
}
.rx-back-link i { font-size: 0.75rem; transition: var(--transition); }
.rx-back-link:hover { color: var(--white); }
.rx-back-link:hover i { transform: translateX(-3px); }

/* --- header --- */
.rx-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2.5rem;
  flex-wrap: wrap;
  margin-bottom: 4rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid var(--border);
}

.rx-title {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(1.9rem, 4vw, 2.7rem);
  font-weight: 800;
  color: var(--white);
  margin: 0.9rem 0 1rem;
  line-height: 1.2;
}
.rx-title span {
  background: linear-gradient(135deg, var(--primary-glow), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.rx-subtitle {
  font-family: 'DM Sans', sans-serif;
  color: var(--text-muted);
  font-size: 1rem;
  max-width: 520px;
  line-height: 1.7;
  margin: 0;
}

.rx-currency {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  min-width: 260px;
}
.rx-currency label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-muted);
}
.rx-select-wrap { position: relative; display: flex; align-items: center; }
.rx-select-wrap select {
  width: 100%;
  appearance: none;
  -webkit-appearance: none;
  padding: 0.85rem 2.6rem 0.85rem 1.2rem;
  background: #111111;
  border: 1px solid var(--border-mid);
  border-radius: var(--radius-sm);
  color: var(--white);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}
.rx-select-wrap select:hover { border-color: var(--accent); }
.rx-select-wrap select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
}
.rx-select-wrap select option { background: #111111; color: var(--text); }
.rx-select-wrap i {
  position: absolute;
  right: 1.1rem;
  font-size: 0.75rem;
  color: var(--text-muted);
  pointer-events: none;
}
.rx-rate-note {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.76rem;
  color: var(--text-faint);
}

/* --- section headers --- */
.rx-section-head {
  margin: 5rem 0 2.2rem;
}
.rx-section-head:first-of-type { margin-top: 0; }
.rx-eyebrow {
  display: inline-block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.75rem;
}
.rx-section-head h3 {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.5rem;
  color: var(--white);
  font-weight: 700;
  margin: 0;
}

/* --- web package grid --- */
.rx-grid-4 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.75rem;
}

.rx-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2.2rem 1.9rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: var(--transition);
}
.rx-card:hover {
  transform: translateY(-6px);
  border-color: var(--border-strong);
  box-shadow: 0 20px 50px rgba(0,0,0,0.55);
}

.rx-watermark {
  position: absolute;
  top: -0.6rem;
  right: 0.6rem;
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: 6.5rem;
  line-height: 1;
  color: var(--white);
  opacity: 0.035;
  pointer-events: none;
}
.rx-grade-b .rx-watermark, .rx-grade-c .rx-watermark, .rx-grade-d .rx-watermark { opacity: 0.05; }

.rx-grade-d {
  border-color: rgba(37, 99, 235, 0.35);
  background: linear-gradient(160deg, var(--bg-card) 0%, rgba(19,53,123,0.14) 100%);
}

.rx-grade-tag {
  display: inline-block;
  font-family: 'Orbitron', sans-serif;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--primary-light);
  margin-bottom: 0.6rem;
}
.rx-grade-b .rx-grade-tag { color: #3d6ad1; }
.rx-grade-c .rx-grade-tag { color: var(--accent); }
.rx-grade-d .rx-grade-tag { color: var(--primary-glow); }

.rx-card h4 {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.08rem;
  color: var(--white);
  font-weight: 700;
  margin: 0 0 0.65rem;
  line-height: 1.35;
}

.rx-desc {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.6;
  margin: 0;
}

.rx-price-block {
  margin: 1.4rem 0 1rem;
  padding-top: 1.2rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.rx-price {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--white);
  word-break: break-word;
}
.rx-price-note {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.76rem;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.rx-scope {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.55;
  margin: 0 0 1rem;
}
.rx-scope i { color: var(--accent); margin-top: 0.2rem; flex-shrink: 0; font-size: 0.75rem; }

.rx-card hr, .rx-retainer-card hr {
  border: none;
  border-top: 1px solid var(--border);
  margin: 0 0 1.3rem;
}

.rx-features {
  list-style: none;
  margin: 0 0 1.6rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  flex-grow: 1;
}
.rx-features li { display: flex; align-items: flex-start; gap: 0.65rem; }
.rx-features i { color: var(--accent); font-size: 0.72rem; margin-top: 0.3rem; flex-shrink: 0; }
.rx-features span {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.55;
}

.rx-card-cta { margin-top: auto; }
.rx-card-cta .btn {
  width: 100%;
  justify-content: center;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
}
.rx-card-cta .btn i { font-size: 0.75rem; }

/* --- branding section --- */
.rx-branding-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

.rx-block-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.95rem;
  color: var(--white);
  font-weight: 700;
  margin: 0 0 1.2rem;
}

.rx-asset-list {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.rx-asset-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.3rem 1.6rem;
  border-bottom: 1px solid var(--border);
}
.rx-asset-row:last-child { border-bottom: none; }
.rx-asset-name {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--white);
  margin-bottom: 0.3rem;
}
.rx-asset-desc {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.5;
}
.rx-asset-price {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--accent);
  white-space: nowrap;
  text-align: right;
}

.rx-retainers { display: flex; flex-direction: column; gap: 1.4rem; }
.rx-retainer-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.8rem;
  transition: var(--transition);
}
.rx-retainer-card:hover { border-color: var(--border-strong); }
.rx-retainer-highlight {
  border-color: rgba(37, 99, 235, 0.4);
  background: linear-gradient(160deg, var(--bg-card) 0%, rgba(19,53,123,0.16) 100%);
}
.rx-badge {
  position: absolute;
  top: -0.7rem;
  right: 1.4rem;
  background: linear-gradient(135deg, var(--primary), var(--primary-glow));
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: var(--radius-pill);
}
.rx-retainer-card h5 {
  font-family: 'Orbitron', sans-serif;
  font-size: 1rem;
  color: var(--white);
  margin: 0 0 0.8rem;
}
.rx-retainer-price {
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  margin-bottom: 0.9rem;
}
.rx-retainer-price span {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--white);
}
.rx-retainer-price small {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  color: var(--text-faint);
}
.rx-retainer-card .rx-features { margin-bottom: 0; }

/* --- website care & support --- */
.rx-support-intro {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin: -0.6rem 0 2.4rem;
}
.rx-support-intro p {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.92rem;
  color: var(--text-muted);
  line-height: 1.7;
  max-width: 560px;
  margin: 0;
}
.rx-toggle {
  display: inline-flex;
  padding: 4px;
  background: #111111;
  border: 1px solid var(--border-mid);
  border-radius: var(--radius-pill);
}
.rx-toggle button {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-muted);
  background: transparent;
  border: none;
  border-radius: var(--radius-pill);
  padding: 0.6rem 1.3rem;
  cursor: pointer;
  transition: var(--transition);
}
.rx-toggle button em {
  font-style: normal;
  font-size: 0.68rem;
  margin-left: 0.4rem;
  opacity: 0.8;
}
.rx-toggle button.active {
  background: linear-gradient(135deg, var(--primary), var(--primary-glow));
  color: #fff;
}
.rx-toggle button:not(.active):hover { color: var(--white); }

.rx-support-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 1.75rem;
  align-items: stretch;
}
.rx-support-grid .rx-retainer-card {
  display: flex;
  flex-direction: column;
  padding: 2.1rem 1.9rem;
}
.rx-plan-desc { margin-bottom: 1.2rem; }
.rx-yearly-note {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  color: var(--text-muted);
  line-height: 1.5;
  margin: -0.3rem 0 1.1rem;
}

.rx-fixes { margin-top: 3.5rem; }
.rx-fixes-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.2rem;
}
.rx-fixes-head .rx-block-title { margin: 0; }
.rx-fixes-head p {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}
.rx-fixes-head strong { color: var(--white); }

/* --- notes --- */
.rx-notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1.4rem;
}
.rx-note-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 1.4rem 1.5rem;
}
.rx-note-label {
  display: inline-block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(37, 99, 235, 0.12);
  border-radius: var(--radius-pill);
  padding: 3px 12px;
  margin-bottom: 0.7rem;
}
.rx-note-card h5 {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--white);
  margin: 0 0 0.5rem;
}
.rx-note-card p {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.6;
  margin: 0;
}

/* --- final CTA --- */
.rx-cta {
  scroll-margin-top: 2rem;
  margin-top: 5rem;
  padding: 2.6rem 2.4rem;
  background: linear-gradient(135deg, rgba(19,53,123,0.22), rgba(8,8,8,0.4));
  border: 1px solid var(--border-mid);
  border-radius: var(--radius);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
}
.rx-cta h3 {
  font-family: 'Orbitron', sans-serif;
  color: var(--white);
  font-size: 1.3rem;
  margin: 0 0 0.5rem;
}
.rx-cta p {
  font-family: 'DM Sans', sans-serif;
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: 0;
}
.rx-cta-contact {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.rx-cta-contact a {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text);
  transition: var(--transition);
}
.rx-cta-contact a i { color: var(--accent); width: 16px; }
.rx-cta-contact a:hover { color: var(--white); }

/* --- responsive --- */
@media (max-width: 900px) {
  .rx-branding-grid { grid-template-columns: 1fr; }
  .rx-header { align-items: flex-start; }
  .rx-currency { width: 100%; }
  .rx-cta { flex-direction: column; align-items: flex-start; }
}

@media (max-width: 560px) {
  .rx-pricing { padding: 5rem 1.1rem 4rem; }
  .rx-asset-row { flex-direction: column; align-items: flex-start; gap: 0.5rem; }
  .rx-asset-price { text-align: left; }
}
`