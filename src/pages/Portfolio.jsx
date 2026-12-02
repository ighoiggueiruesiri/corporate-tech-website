import { useState, useEffect } from 'react'
import Seo from '../components/Seo.jsx'
import { EmailText } from '../components/Email.jsx' // hydration-safe e-mail

/* ------------------------------------------------------------------ */
/*  CONTENT — every figure below comes from the résumé                  */
/* ------------------------------------------------------------------ */

const LINKEDIN = 'https://www.linkedin.com/in/iruesiri-igho-iggue-a26621193'
const GITHUB   = 'https://github.com/ighoiggueiruesiri'
const RESUME   = '/Iruesiri-Igho-Iggue-Resume.pdf'
const WHATSAPP = 'https://wa.me/2348037654168'

const STATS = [
  { v: '5+',      l: 'Years building production software' },
  { v: '20+',     l: 'Projects shipped' },
  { v: '57,000+', l: 'People enrolled on a platform I built' },
  { v: '15+',     l: 'Clients and organisations served' },
]

const INDUSTRIES = ['Fintech', 'Telecom', 'HealthTech', 'EdTech', 'Supply-chain finance', 'Public sector', 'Community platforms']

const CASES = [
  {
    kicker: 'Fintech · Telecom',
    title: 'Univasa platform & dashboard',
    role: 'Technical Lead',
    metric: '70%',
    metricLabel: 'faster customer dispute resolution',
    img: '/assets/img/web2.png',
    problem: 'eSIM, banking, value-added services and BVN verification lived in separate places, and operations and finance could not see every transaction the same day.',
    built: 'Led the team that built one central dashboard, integrated with CoralPay, Squad, Unified Payments and Vbank, plus a real-time transaction reporting portal. Also shipped an MVNO API gateway that turns the carrier’s XML/SOAP interface into a clean JSON REST API, and a maker-checker approval flow for customer credit top-ups.',
    tags: ['Laravel', 'PHP', 'MySQL', 'REST microservices', 'SOAP/XML', 'Payments'],
    links: [{ label: 'univasa.com', href: 'https://univasa.com/' }],
  },
  {
    kicker: 'EdTech · Public sector',
    title: 'University of Lagos Smart ID & EDMS',
    role: 'Frontend Engineer · HeckerBella',
    metric: '57,000+',
    metricLabel: 'students and staff enrolled',
    problem: 'A university needed to enrol tens of thousands of people securely, and official memoranda were slow to move between departments.',
    built: 'Architected the biometric data-capture frontend with automated validation at the point of capture, cutting registration processing time by 30%. Optimised the four-tier frontend of the Electronic Document Management System, cutting memo turnaround by 50%.',
    tags: ['React', 'Biometric capture', 'Validation', 'State-driven UI', 'Multi-tenant'],
    links: [
      { label: 'EDMS', href: 'https://edms.heckerbellaapps.com' },
      { label: 'HeckerData', href: 'https://heckerdata.com' },
    ],
  },
  {
    kicker: 'HealthTech',
    title: 'HeckerCare hospital ERP',
    role: 'Full-Stack Developer · HeckerBella',
    metric: '60%',
    metricLabel: 'less administrative overhead',
    problem: 'A live hospital system carried legacy code that made upgrades slow and day-to-day administration heavy for clinical and billing staff.',
    built: 'Lead maintenance and core-module upgrades across electronic medical records, billing and pharmacy, refactoring legacy code into modular components.',
    tags: ['EMR', 'Billing', 'Pharmacy', 'Refactoring', 'ERP'],
    links: [{ label: 'next.heckercare.com', href: 'https://next.heckercare.com' }],
  },
  {
    kicker: 'Community platform',
    title: 'Dominion City Chevron',
    role: 'Full-Stack Developer',
    metric: 'End to end',
    metricLabel: 'website, admin dashboard and API',
    img: '/assets/img/web1.png',
    problem: 'A growing church needed one platform for sermons, events, blogs, ministries, testimonies and live streams, with a safe way for staff to manage it.',
    built: 'Built the public site, the admin dashboard and the backend API: role-based access (admin, editor, user), strict validation, Redis caching, automatic WebP image optimisation, interactive API docs and integration tests.',
    tags: ['React', 'Node.js', 'Express 5', 'MongoDB', 'Redis', 'Tailwind', 'JWT', 'Swagger', 'Jest'],
    links: [
      { label: 'dcchevron.com', href: 'https://dcchevron.com/' },
    ],
  },
]

const MORE = [
  { title: 'Factorex Ghana', text: 'Cross-border supply-chain finance platform helping SMEs in Nigeria and Ghana access working capital against invoices.', href: 'https://www.ghana.factorex.io', label: 'Live site' },
  { title: 'ResourceXity', text: 'This site: a fast, prerendered, installable web platform for my studio, built and run end to end.', href: '/', label: 'Studio home' },
]

const OSS = [
  { title: 'PayPulse Microservices', text: 'API gateway with auth, payment, wallet and notification services over Apache Kafka. Paystack checkout, HMAC-verified webhooks, idempotent transfers, integer money handling.', tags: 'Node.js · Kafka · MongoDB · Docker', href: `${GITHUB}/paypulse-microservices` },
  { title: 'School Management API', text: 'Students, attendance, invoices, payments and reports with JWT rotation, rate limiting and versioned Redis caching. 236 automated tests.', tags: 'Django REST · PostgreSQL · Redis', href: `${GITHUB}/school-api-system` },
  { title: 'ClockIn API', text: 'Staff attendance with GPS and selfie verification and row-level locking so nobody can clock in twice.', tags: 'Laravel 10 · Sanctum · MySQL', href: `${GITHUB}/clockin-api` },
  { title: 'Huawei Cloud CI/CD', text: 'Push-to-deploy pipeline from GitHub Actions to Huawei Cloud ECS, served with Nginx and PM2.', tags: 'GitHub Actions · Nginx · PM2', href: `${GITHUB}/huawei-cloud-cicd-todo-app` },
]

const STACK = [
  { g: 'Backend & APIs', items: ['Node.js', 'Express', 'Laravel', 'Django REST', 'Microservices', 'Apache Kafka', 'Webhooks', 'JWT / OAuth 2.0', 'SOAP/XML integration'] },
  { g: 'Frontend', items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Responsive design'] },
  { g: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server', 'Redis', 'Power BI', 'Advanced Excel'] },
  { g: 'Cloud & DevOps', items: ['AWS', 'Huawei Cloud', 'Docker', 'GitHub Actions', 'Nginx', 'PM2', 'Cloudflare', 'Linux'] },
  { g: 'Payments', items: ['Paystack', 'Squad', 'CoralPay', 'Unified Payments', 'Vbank', 'BVN verification', 'Ledger reconciliation'] },
  { g: 'Quality & leadership', items: ['Jest / Supertest', 'Postman', 'Swagger / OpenAPI', 'Code review', 'Mentoring', 'Agile / Scrum', 'System design'] },
]

const EXPERIENCE = [
  { when: 'Feb 2023 – Present', role: 'Technical Lead', org: 'Univasa Nigeria Limited' },
  { when: 'Jun 2025 – Present', role: 'Full-Stack Engineer', org: 'HeckerBella Limited' },
  { when: 'Oct 2021 – Feb 2023', role: 'Software Developer', org: 'Univasa Nigeria Limited' },
]

/* Add real recommendations here and the "Kind words" section appears
   automatically. Leave empty until you have them. Shape:
   { quote: '…', name: 'Full Name', role: 'Title, Company' }                 */
const VOICES = []

const GALLERY = [
  { id: 1, cat: 'web',     title: 'Dominion City Chevron',      img: '/assets/img/web1.png',  link: 'https://dcchevron.com/' },
  { id: 2, cat: 'web',     title: 'Univasa corporate website',  img: '/assets/img/web2.png',  link: 'https://univasa.com/' },
  { id: 3, cat: 'web',     title: 'Alegowise luxury e-commerce', img: '/assets/img/web3.png', link: 'https://alegowiseluxurywears.com/' },
  { id: 4, cat: 'design',  title: 'Sales flyer',                img: '/assets/img/grap2.png', link: null },
  { id: 5, cat: 'design',  title: 'Conference design',          img: '/assets/img/grap1.jpg', link: null },
  { id: 6, cat: 'design',  title: 'Company flyer',              img: '/assets/img/grap3.jpg', link: null },
  { id: 7, cat: 'data',    title: 'Car sales dashboard',        img: '/assets/img/data1.png', link: null },
  { id: 8, cat: 'data',    title: 'Power BI report',            img: '/assets/img/data2.png', link: null },
  { id: 9, cat: 'data',    title: 'Road accident dashboard',    img: '/assets/img/data3.JPG', link: null },
]
const CAT_LABEL = { web: 'Websites', design: 'Graphic design', data: 'Data & dashboards' }

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Iruesiri Igho-Iggue',
  alternateName: 'Igho-Iggue Iruesiri',
  jobTitle: 'Full-Stack Engineer & Technical Lead',
  description: 'Full-Stack Engineer and Technical Lead building fintech, telecom, healthcare and education platforms.',
  url: 'https://resourcexity.com/portfolio',
  image: 'https://resourcexity.com/assets/img/about-img3.jpg',
  worksFor: { '@id': 'https://resourcexity.com/#business' },
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
  knowsAbout: ['Full-stack development', 'API design', 'Microservices', 'Payment integrations', 'Node.js', 'Laravel', 'Django', 'React', 'Cloud deployment'],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Babcock University' },
    { '@type': 'CollegeOrUniversity', name: 'University of Port Harcourt' },
  ],
  sameAs: [LINKEDIN, GITHUB],
}

/* ------------------------------------------------------------------ */
/*  STYLES                                                              */
/* ------------------------------------------------------------------ */

const CSS = `
.pf-wrap{
  --bg:#06080f; --bg2:#0a0e18; --card:#0d121e; --card2:#111827;
  --txt:#e9edf5; --mut:#97a1b5; --faint:#5d677c;
  --ac:#4f8cff; --ac2:#7aa7ff; --pr:#13357B; --glow:rgba(79,140,255,.18);
  --bd:rgba(255,255,255,.07); --bd2:rgba(255,255,255,.14); --bdb:rgba(79,140,255,.4);
  --r:18px; --pill:999px; --ease:.3s cubic-bezier(.4,0,.2,1);
  --head:'DM Sans',system-ui,sans-serif; --body:'DM Sans',system-ui,sans-serif;
  font-family:var(--body);background:var(--bg);color:var(--txt);line-height:1.75;letter-spacing:.005em;overflow-x:hidden;
  -webkit-font-smoothing:antialiased;
}
.pf-wrap *,.pf-wrap *::before,.pf-wrap *::after{box-sizing:border-box}
.pf-wrap a{text-decoration:none;color:inherit;transition:var(--ease)}
.pf-wrap h1,.pf-wrap h2,.pf-wrap h3,.pf-wrap h4{font-family:var(--head);font-weight:600;line-height:1.2;letter-spacing:0;margin:0;color:#fff}
.pf-wrap p{margin:0}
.pf-wrap :focus-visible{outline:2px solid var(--ac2);outline-offset:3px;border-radius:8px}
.pf-wrap ::selection{background:rgba(79,140,255,.35)}
.pf-cont{max-width:1180px;margin:0 auto;padding:0 1.5rem}

/* reveal — only hidden once JS has marked the page, so no-JS / crawlers see everything */
.pf-js .pfr{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s ease}
.pf-js .pfr.in{opacity:1;transform:none}
.pf-js .pfr.d1{transition-delay:.12s}.pf-js .pfr.d2{transition-delay:.24s}.pf-js .pfr.d3{transition-delay:.36s}
@media (prefers-reduced-motion:reduce){
  .pf-js .pfr{opacity:1;transform:none;transition:none}
  .pf-wrap *{animation:none!important}
}

/* NAV */
.pf-nav{position:fixed;inset:0 0 auto 0;z-index:900;background:rgba(6,8,15,.72);backdrop-filter:blur(18px);border-bottom:1px solid var(--bd)}
.pf-nav-in{max-width:1180px;margin:0 auto;padding:0 1.5rem;height:70px;display:flex;align-items:center;justify-content:space-between;gap:1rem}
.pf-logo{display:flex;align-items:center;gap:.7rem;font-family:var(--head);font-weight:600;font-size:1rem;color:#fff}
.pf-mark{width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,var(--pr),var(--ac));display:grid;place-items:center;font-size:.78rem;font-weight:600;letter-spacing:.02em;box-shadow:0 6px 20px rgba(37,99,235,.4)}
.pf-back{display:inline-flex;align-items:center;gap:.5rem;padding:.5rem .95rem;border:1px solid var(--bd2);border-radius:var(--pill);font-size:.82rem;font-weight:600;color:#fff;background:rgba(255,255,255,.04);white-space:nowrap}
.pf-back:hover{border-color:var(--ac);background:rgba(79,140,255,.12);gap:.7rem}
.pf-links{display:flex;gap:1.9rem}
.pf-links a{font-size:.85rem;font-weight:500;color:var(--mut)}
.pf-links a:hover{color:#fff}
.pf-nav-cta{display:flex;align-items:center;gap:.6rem}
.pf-burger{display:none;width:40px;height:40px;border-radius:10px;border:1px solid var(--bd2);background:rgba(255,255,255,.04);cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:0}
.pf-burger span{display:block;width:18px;height:1.5px;background:#fff;border-radius:2px;transition:transform .3s,opacity .3s}
.pf-burger.on span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}
.pf-burger.on span:nth-child(2){opacity:0}
.pf-burger.on span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}
.pf-drawer{display:none;max-height:0;overflow:hidden;transition:max-height .4s ease;background:rgba(6,8,15,.97);border-top:1px solid var(--bd)}
.pf-drawer.on{max-height:420px}
.pf-drawer a{display:block;padding:1rem 1.5rem;font-size:.95rem;color:var(--txt);border-bottom:1px solid var(--bd)}

/* BUTTONS */
.pf-btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;padding:.85rem 1.55rem;border-radius:var(--pill);font-weight:600;font-size:.9rem;cursor:pointer;border:1px solid transparent;font-family:var(--body);line-height:1.2}
.pf-btn.p{background:linear-gradient(135deg,var(--pr),#2563eb);color:#fff;box-shadow:0 8px 26px rgba(37,99,235,.38)}
.pf-btn.p:hover{transform:translateY(-2px);box-shadow:0 12px 34px rgba(37,99,235,.55)}
.pf-btn.g{background:rgba(255,255,255,.05);border-color:var(--bd2);color:#fff}
.pf-btn.g:hover{border-color:var(--ac);background:rgba(79,140,255,.1)}
.pf-btn.sm{padding:.6rem 1.15rem;font-size:.82rem}
.pf-btn.wa{background:rgba(37,211,102,.1);border-color:rgba(37,211,102,.35);color:#5ee89a}
.pf-btn.wa:hover{background:rgba(37,211,102,.18)}
.pf-btn.full{width:100%}

/* HERO */
.pf-hero{position:relative;padding:calc(70px + 5.5rem) 0 4.5rem;overflow:hidden}
.pf-hero::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse 75% 70% at 50% 30%,#000 30%,transparent 80%);-webkit-mask-image:radial-gradient(ellipse 75% 70% at 50% 30%,#000 30%,transparent 80%);pointer-events:none}
.pf-hero::after{content:'';position:absolute;top:-10%;right:-8%;width:640px;height:640px;border-radius:50%;background:radial-gradient(circle,rgba(37,99,235,.28),transparent 68%);pointer-events:none}
.pf-hero-grid{position:relative;z-index:1;display:grid;grid-template-columns:1.25fr .85fr;gap:4rem;align-items:center}
.pf-eyebrow{display:inline-flex;align-items:center;gap:.6rem;font-size:.78rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ac2);margin-bottom:1.4rem}
.pf-eyebrow::before{content:'';width:28px;height:1px;background:var(--ac2)}
.pf-h1{font-size:clamp(2.3rem,4.6vw,3.8rem);font-weight:600;line-height:1.14;letter-spacing:-.005em}
.pf-h1 em{font-style:normal;background:linear-gradient(120deg,#fff 0%,var(--ac2) 55%,var(--ac) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.pf-wrap .pf-lede{margin-top:1.6rem;max-width:560px;font-size:1.1rem;color:var(--mut);line-height:1.85}
.pf-lede strong{color:#fff;font-weight:600}
.pf-hero-btns{display:flex;flex-wrap:wrap;gap:.85rem;margin-top:2.2rem}
.pf-soc{display:flex;gap:.6rem;margin-top:2rem}
.pf-soc a{width:42px;height:42px;border-radius:50%;border:1px solid var(--bd2);background:rgba(255,255,255,.03);display:grid;place-items:center;color:var(--mut)}
.pf-soc a:hover{color:#fff;border-color:var(--ac);transform:translateY(-3px);background:rgba(79,140,255,.12)}
.pf-photo{position:relative;justify-self:center;width:min(100%,380px)}
.pf-photo::before{content:'';position:absolute;inset:-14px;border-radius:30px;background:linear-gradient(135deg,rgba(79,140,255,.5),transparent 55%);filter:blur(26px);opacity:.55}
.pf-photo img{position:relative;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top;border-radius:26px;border:1px solid var(--bd2);display:block}
.pf-chip{position:absolute;z-index:2;display:flex;align-items:center;gap:.7rem;padding:.7rem 1rem;border-radius:14px;background:rgba(10,14,24,.88);backdrop-filter:blur(14px);border:1px solid var(--bd2);box-shadow:0 14px 40px rgba(0,0,0,.5);font-size:.78rem;line-height:1.35}
.pf-chip b{display:block;color:#fff;font-size:.92rem;font-family:var(--head)}
.pf-chip span{color:var(--mut)}
.pf-chip i{width:34px;height:34px;border-radius:10px;background:var(--glow);color:var(--ac2);display:grid;place-items:center;font-size:.85rem}
.pf-chip.a{left:-2rem;bottom:2.2rem}
.pf-chip.b{right:-1.6rem;top:-1.1rem}

/* PROOF */
.pf-proof{border-block:1px solid var(--bd);background:linear-gradient(180deg,var(--bg2),var(--bg))}
.pf-proof-grid{display:grid;grid-template-columns:repeat(4,1fr)}
.pf-stat{padding:2.2rem 1.5rem;border-right:1px solid var(--bd)}
.pf-stat:last-child{border-right:none}
.pf-stat b{display:block;font-family:var(--head);font-size:clamp(1.9rem,3.4vw,2.6rem);font-weight:600;color:#fff;letter-spacing:0;line-height:1.1}
.pf-stat span{display:block;margin-top:.6rem;font-size:.82rem;color:var(--mut);line-height:1.5;max-width:190px}
.pf-marq{overflow:hidden;padding:1.1rem 0;border-bottom:1px solid var(--bd);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.pf-track{display:flex;gap:2.6rem;width:max-content;animation:pfMarq 38s linear infinite}
.pf-track span{display:flex;align-items:center;gap:2.6rem;font-family:var(--head);font-weight:600;font-size:1rem;color:var(--faint);white-space:nowrap}
.pf-track span::after{content:'';width:6px;height:6px;border-radius:50%;background:var(--ac);opacity:.7}
@keyframes pfMarq{to{transform:translateX(-50%)}}

/* SECTIONS */
.pf-sec{padding:6.5rem 0}
.pf-sec.alt{background:var(--bg2);border-block:1px solid var(--bd)}
.pf-hd{max-width:680px;margin-bottom:3.2rem}
.pf-kick{display:block;font-size:.76rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--ac2);margin-bottom:.9rem}
.pf-h2{font-size:clamp(1.8rem,3.6vw,2.7rem);font-weight:600;line-height:1.18;letter-spacing:0}
.pf-wrap .pf-sub{margin-top:1rem;color:var(--mut);font-size:1.02rem}

/* ABOUT */
.pf-about{display:grid;grid-template-columns:1fr 1fr;gap:4.5rem;align-items:start}
.pf-about p{color:var(--mut);font-size:1.02rem;margin-bottom:1.1rem}
.pf-about p strong{color:#fff;font-weight:600}
.pf-fact{display:grid;grid-template-columns:repeat(2,1fr);gap:.8rem;margin-top:1.6rem}
.pf-fact div{padding:1rem 1.1rem;border:1px solid var(--bd);border-radius:14px;background:var(--card);font-size:.84rem;color:var(--mut);line-height:1.45}
.pf-fact b{display:block;color:#fff;font-size:.9rem;margin-bottom:.15rem;font-family:var(--head)}
.pf-tl{border-left:1px solid var(--bd2);padding-left:1.6rem;display:flex;flex-direction:column;gap:1.7rem}
.pf-tl div{position:relative}
.pf-tl div::before{content:'';position:absolute;left:calc(-1.6rem - 4.5px);top:.45rem;width:9px;height:9px;border-radius:50%;background:var(--ac);box-shadow:0 0 0 4px var(--glow)}
.pf-tl small{font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;color:var(--faint);font-weight:600}
.pf-tl h3{font-size:1.15rem;margin:.2rem 0}
.pf-tl p{margin:0!important;font-size:.92rem!important}
.pf-tl-title{font-family:var(--head);font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ac2);margin-bottom:1.4rem;font-weight:600}

/* CASES */
.pf-cases{display:grid;grid-template-columns:repeat(2,1fr);gap:1.6rem}
.pf-case{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--bd);border-radius:var(--r);overflow:hidden;transition:var(--ease)}
.pf-case:hover{transform:translateY(-6px);border-color:var(--bd2);box-shadow:0 26px 60px rgba(0,0,0,.5)}
.pf-case-top{position:relative;padding:1.7rem 1.7rem 1.4rem;background:radial-gradient(120% 140% at 0% 0%,rgba(37,99,235,.22),transparent 60%);border-bottom:1px solid var(--bd);display:flex;gap:1.2rem;align-items:flex-end;justify-content:space-between;min-height:176px}
.pf-case-top.has-img{padding-bottom:0}
.pf-case-kick{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ac2);font-weight:600}
.pf-metric{font-family:var(--head);font-weight:600;font-size:clamp(2rem,4vw,2.9rem);letter-spacing:0;color:#fff;line-height:1.1;margin-top:.7rem}
.pf-metric-l{font-size:.82rem;color:var(--mut);margin-top:.45rem;max-width:200px;line-height:1.45}
.pf-case-img{width:46%;max-width:230px;align-self:flex-end;border-radius:12px 12px 0 0;border:1px solid var(--bd2);border-bottom:none;display:block;aspect-ratio:16/10;object-fit:cover;object-position:top}
.pf-case-body{padding:1.9rem;display:flex;flex-direction:column;gap:1.3rem;flex:1}
.pf-case h3{font-size:1.4rem;line-height:1.3}
.pf-wrap .pf-role{font-size:.84rem;color:var(--mut);margin-top:.35rem}
.pf-row dt{font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:var(--faint);font-weight:600;margin-bottom:.25rem}
.pf-row dd{margin:0;font-size:.95rem;color:var(--mut);line-height:1.75}
.pf-tags{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:auto}
.pf-tags span{font-size:.72rem;padding:.3rem .7rem;border-radius:var(--pill);background:rgba(79,140,255,.1);color:var(--ac2);border:1px solid rgba(79,140,255,.18);font-weight:500}
.pf-case-links{display:flex;flex-wrap:wrap;gap:.8rem;padding-top:1rem;border-top:1px solid var(--bd)}
.pf-case-links a{font-size:.84rem;font-weight:600;color:#fff;display:inline-flex;align-items:center;gap:.45rem}
.pf-case-links a:hover{color:var(--ac2);gap:.7rem}

/* MORE + OSS */
.pf-wrap .pf-sub-h{font-size:1.25rem;margin:3.8rem 0 1.4rem}
.pf-mini{display:grid;grid-template-columns:repeat(2,1fr);gap:1.2rem}
.pf-oss{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2rem}
.pf-card{display:flex;flex-direction:column;gap:.7rem;padding:1.5rem;border:1px solid var(--bd);border-radius:var(--r);background:var(--card);transition:var(--ease)}
.pf-card:hover{border-color:var(--bdb);transform:translateY(-4px);background:var(--card2)}
.pf-card h4{font-size:1.02rem}
.pf-card p{font-size:.86rem;color:var(--mut);line-height:1.6}
.pf-card small{font-size:.74rem;color:var(--faint);margin-top:auto;font-weight:500}
.pf-card .go{font-size:.8rem;font-weight:600;color:var(--ac2);display:inline-flex;gap:.4rem;align-items:center}

/* STACK */
.pf-stack{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.pf-stack .pf-card{gap:1rem}
.pf-stack h4{font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ac2);font-family:var(--body);font-weight:600}
.pf-pills{display:flex;flex-wrap:wrap;gap:.45rem}
.pf-pills span{font-size:.8rem;padding:.32rem .75rem;border-radius:var(--pill);background:rgba(255,255,255,.04);border:1px solid var(--bd);color:var(--txt)}

/* VOICES */
.pf-voices{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.4rem}
.pf-voices blockquote{margin:0;padding:1.8rem;border:1px solid var(--bd);border-radius:var(--r);background:var(--card)}
.pf-voices q{display:block;font-size:1.05rem;color:var(--txt);line-height:1.7;quotes:none}
.pf-voices footer{margin-top:1.2rem;font-size:.84rem;color:var(--mut)}
.pf-voices footer b{color:#fff;display:block}

/* GALLERY */
.pf-fil{display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:2rem}
.pf-fil button{padding:.5rem 1.2rem;border-radius:var(--pill);border:1px solid var(--bd);background:rgba(255,255,255,.03);color:var(--mut);font-size:.82rem;font-weight:600;cursor:pointer;font-family:var(--body);transition:var(--ease)}
.pf-fil button:hover{color:#fff;border-color:var(--bd2)}
.pf-fil button.on{background:linear-gradient(135deg,var(--pr),#2563eb);color:#fff;border-color:transparent}
.pf-gal{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.pf-g{position:relative;border-radius:14px;overflow:hidden;border:1px solid var(--bd);background:var(--card);cursor:zoom-in;padding:0;text-align:left;font-family:var(--body);color:inherit;display:block;width:100%}
.pf-g img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;transition:transform .6s ease}
.pf-g:hover img{transform:scale(1.05)}
.pf-g-cap{display:flex;justify-content:space-between;align-items:center;gap:.8rem;padding:.9rem 1.1rem}
.pf-g-cap b{font-size:.88rem;font-weight:600;color:#fff}
.pf-g-cap small{font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--ac2)}
.pf-g-link{position:absolute;top:.7rem;right:.7rem;z-index:2;width:34px;height:34px;border-radius:50%;background:rgba(6,8,15,.8);border:1px solid var(--bd2);display:grid;place-items:center;font-size:.72rem;color:#fff}
.pf-g-link:hover{background:var(--ac)}

/* CTA + CONTACT */
.pf-cta{position:relative;overflow:hidden;text-align:center;padding:6.5rem 0;border-block:1px solid var(--bd);background:radial-gradient(70% 120% at 50% 0%,rgba(37,99,235,.28),transparent 70%),var(--bg2)}
.pf-cta h2{font-size:clamp(1.9rem,4vw,3rem);font-weight:600;line-height:1.2;max-width:760px;margin:0 auto}
.pf-cta p{max-width:540px;margin:1.2rem auto 2.2rem;color:var(--mut);font-size:1.05rem}
.pf-cta .row{display:flex;gap:.85rem;justify-content:center;flex-wrap:wrap}
.pf-ct{display:grid;grid-template-columns:.9fr 1.3fr;gap:4rem;align-items:start}
.pf-ct-l p{color:var(--mut);margin-top:1rem}
.pf-det{display:flex;flex-direction:column;gap:1rem;margin-top:2rem}
.pf-det div{display:flex;gap:1rem;align-items:center}
.pf-det i{width:42px;height:42px;flex:none;border-radius:12px;background:var(--glow);color:var(--ac2);display:grid;place-items:center;font-size:.9rem}
.pf-det small{display:block;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--faint);font-weight:600}
.pf-det span{font-size:.95rem;color:var(--txt)}
.pf-wrap .pf-det p{margin:0}
.pf-form{padding:2.2rem;border:1px solid var(--bd);border-radius:var(--r);background:var(--card)}
.pf-f2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.pf-f{margin-bottom:1rem}
.pf-f input,.pf-f textarea{width:100%;padding:.9rem 1.1rem;background:#080b13;border:1px solid var(--bd);border-radius:12px;color:#fff;font-family:var(--body);font-size:.92rem;outline:none;transition:var(--ease)}
.pf-f input:focus,.pf-f textarea:focus{border-color:var(--ac);box-shadow:0 0 0 3px var(--glow)}
.pf-f input::placeholder,.pf-f textarea::placeholder{color:var(--faint)}
.pf-f textarea{resize:vertical;min-height:130px}
.pf-msg{margin-top:1.1rem;padding:.85rem 1rem;border-radius:12px;font-size:.88rem;display:flex;gap:.6rem;align-items:center}
.pf-msg.ok{background:rgba(37,211,102,.1);border:1px solid rgba(37,211,102,.3);color:#5ee89a}
.pf-msg.er{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#f87171}

/* FOOTER */
.pf-foot{border-top:1px solid var(--bd);padding:2.4rem 0;background:#04060b}
.pf-foot .pf-cont{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1.2rem}
.pf-foot b{font-family:var(--head);color:#fff}
.pf-foot p{font-size:.82rem;color:var(--faint)}
.pf-foot a{font-size:.84rem;color:var(--mut)}
.pf-foot a:hover{color:#fff}

/* LIGHTBOX */
.pf-lb{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;padding:2rem;cursor:zoom-out;animation:pfIn .25s ease}
.pf-lb img{max-width:min(100%,1000px);max-height:86vh;border-radius:14px;border:1px solid var(--bd2);object-fit:contain}
.pf-lb button{position:absolute;top:1.2rem;right:1.2rem;width:42px;height:42px;border-radius:50%;border:1px solid var(--bd2);background:rgba(255,255,255,.08);color:#fff;cursor:pointer;font-size:1rem}
@keyframes pfIn{from{opacity:0}to{opacity:1}}

/* RESPONSIVE */
@media(max-width:1000px){
  .pf-oss{grid-template-columns:repeat(2,1fr)}
  .pf-stack{grid-template-columns:repeat(2,1fr)}
  .pf-gal{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:900px){
  .pf-hero{padding-top:calc(70px + 3rem)}
  .pf-hero-grid,.pf-about,.pf-ct{grid-template-columns:1fr;gap:3rem}
  .pf-photo{order:-1;width:min(100%,300px)}
  .pf-chip.a{left:-.4rem}.pf-chip.b{right:-.4rem}
  .pf-cases,.pf-mini{grid-template-columns:1fr}
  .pf-proof-grid{grid-template-columns:repeat(2,1fr)}
  .pf-stat:nth-child(2){border-right:none}
  .pf-stat:nth-child(-n+2){border-bottom:1px solid var(--bd)}
  .pf-sec{padding:4.6rem 0}
}
@media(max-width:768px){
  .pf-links,.pf-nav-cta .pf-btn{display:none}
  .pf-burger{display:flex}
  .pf-drawer{display:block}
}
@media(max-width:600px){
  .pf-logo-t{display:none}
  .pf-oss,.pf-stack,.pf-gal,.pf-f2,.pf-fact{grid-template-columns:1fr}
  .pf-case-top{flex-direction:column;align-items:flex-start}
  .pf-case-img{width:100%;max-width:none}
  .pf-form{padding:1.4rem}
  .pf-chip{display:none}
}
`

/* ------------------------------------------------------------------ */
/*  PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // 'success' | 'error' | null

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)
    try {
      if (!import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) {
        console.error("VITE_WEB3FORMS_ACCESS_KEY is missing: set it in your host's build environment variables, then redeploy.")
        setStatus('error')
        return
      }
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY, ...formData }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  // mark the page as JS-ready (enables the reveal animation) — done in an effect so the
  // prerendered HTML is fully visible without JavaScript and hydration never mismatches
  useEffect(() => {
    document.querySelector('.pf-wrap')?.classList.add('pf-js')
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.pfr')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target) } }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [filter])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const shown = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === filter)
  const NAV = [['#pf-about', 'About'], ['#pf-work', 'Work'], ['#pf-stack', 'Stack'], ['#pf-more', 'Design & data'], ['#pf-contact', 'Contact']]
  const marquee = [...INDUSTRIES, ...INDUSTRIES]

  return (
    <div className="pf-wrap">
      <Seo
        title="Iruesiri Igho-Iggue | Full-Stack Engineer & Technical Lead | Lagos"
        description="Iruesiri Igho-Iggue is a Full-Stack Engineer and Technical Lead in Lagos building fintech, telecom, healthcare and education platforms. Case studies, open-source work and contact."
        path="/portfolio"
        jsonLd={PERSON_JSON_LD}
      />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* NAV */}
      <nav className="pf-nav" aria-label="Portfolio">
        <div className="pf-nav-in">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href="/" className="pf-back" aria-label="Back to the Resourcexity main site"><span aria-hidden="true">&larr;</span> Resourcexity</a>
            <a href="#top" className="pf-logo" aria-label="Iruesiri Igho-Iggue, top of page">
              <span className="pf-mark">II</span>
              <span className="pf-logo-t">Iruesiri Igho-Iggue</span>
            </a>
          </div>
          <div className="pf-links">
            {NAV.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
          </div>
          <div className="pf-nav-cta">
            <a className="pf-btn p sm" href={RESUME} download><i className="fas fa-download" /> Résumé</a>
            <button className={`pf-burger${menuOpen ? ' on' : ''}`} onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={menuOpen}>
              <span /><span /><span />
            </button>
          </div>
        </div>
        <div className={`pf-drawer${menuOpen ? ' on' : ''}`}>
          <a href="/">&larr; Back to Resourcexity</a>
          {NAV.map(([h, l]) => <a key={h} href={h} onClick={() => setMenuOpen(false)}>{l}</a>)}
          <a href={RESUME} download onClick={() => setMenuOpen(false)}>Download résumé</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="pf-hero" id="top">
        <div className="pf-cont pf-hero-grid">
          <div>
            <span className="pf-eyebrow">Full-Stack Engineer · Technical Lead · Lagos</span>
            <h1 className="pf-h1">I build the platforms <em>organisations run on.</em></h1>
            <p className="pf-lede">
              Five years of shipping payments, telecom, healthcare and education systems, from API design and
              integrations to the interface people actually use. I lead engineers, own the architecture, and
              <strong> turn business goals into reliable software.</strong>
            </p>
            <div className="pf-hero-btns">
              <a href="#pf-work" className="pf-btn p">View case studies <i className="fas fa-arrow-right" /></a>
              <a href={RESUME} download className="pf-btn g"><i className="fas fa-download" /> Download résumé</a>
              <a href="#pf-contact" className="pf-btn g">Hire me</a>
            </div>
            <div className="pf-soc">
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fab fa-github" /></a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
            </div>
          </div>
          <div className="pf-photo">
            <img src="/assets/img/about-img3.jpg" alt="Portrait of Iruesiri Igho-Iggue" width="380" height="475" fetchpriority="high" />
            <div className="pf-chip b"><i className="fas fa-layer-group" /><div><b>Technical Lead</b><span>Univasa · eSIM, banking, VAS</span></div></div>
            <div className="pf-chip a"><i className="fas fa-id-card" /><div><b>57,000+</b><span>enrolled on Unilag Smart ID</span></div></div>
          </div>
        </div>
      </header>

      {/* PROOF */}
      <section className="pf-proof" aria-label="Highlights">
        <div className="pf-cont pf-proof-grid">
          {STATS.map((s, i) => (
            <div key={s.l} className={`pf-stat pfr d${Math.min(i, 3)}`}><b>{s.v}</b><span>{s.l}</span></div>
          ))}
        </div>
        <div className="pf-marq" aria-hidden="true">
          <div className="pf-track">
            {marquee.map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="pf-sec" id="pf-about">
        <div className="pf-cont pf-about">
          <div className="pfr">
            <span className="pf-kick">About</span>
            <h2 className="pf-h2">Engineering that <br />holds up in production.</h2>
            <div style={{ marginTop: '1.6rem' }}>
              <p>I’m a Full-Stack Engineer and Technical Lead. At <strong>Univasa</strong> I lead the team behind eSIM, banking, value-added-services and payment platforms integrated with CoralPay, Squad, Unified Payments and Vbank. At <strong>HeckerBella</strong> I build and maintain systems for universities, hospitals and supply-chain finance.</p>
              <p>I work across the stack in Node.js, Laravel, Django and React, and I care about the unglamorous parts: audit logs, idempotent payments, tests, documentation and code reviews that make a team faster.</p>
            </div>
            <div className="pf-fact">
              <div><b>M.Sc. Software Engineering</b>Babcock University</div>
              <div><b>PGD Computer Science</b>Babcock University</div>
              <div><b>Published research</b>Predictive classifier for project prequalification</div>
              <div><b>Agile & Scrum certified</b>Certification Edge, 2024</div>
            </div>
          </div>
          <div className="pfr d1">
            <div className="pf-tl-title">Where I work now</div>
            <div className="pf-tl">
              {EXPERIENCE.map((e) => (
                <div key={e.when}>
                  <small>{e.when}</small>
                  <h3>{e.role}</h3>
                  <p>{e.org}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2.2rem' }}>
              <a href={RESUME} download className="pf-btn g sm"><i className="fas fa-file-alt" /> Full résumé (PDF)</a>
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="pf-sec alt" id="pf-work">
        <div className="pf-cont">
          <div className="pf-hd pfr">
            <span className="pf-kick">Selected work</span>
            <h2 className="pf-h2">Problems I solved, and what changed.</h2>
            <p className="pf-sub">Four projects, each with the problem, what I built and the measurable result.</p>
          </div>
          <div className="pf-cases">
            {CASES.map((c, i) => (
              <article key={c.title} className={`pf-case pfr d${i % 2}`}>
                <div className={`pf-case-top${c.img ? ' has-img' : ''}`}>
                  <div>
                    <span className="pf-case-kick">{c.kicker}</span>
                    <div className="pf-metric">{c.metric}</div>
                    <div className="pf-metric-l">{c.metricLabel}</div>
                  </div>
                  {c.img && <img className="pf-case-img" src={c.img} alt={`${c.title} screenshot`} loading="lazy" />}
                </div>
                <div className="pf-case-body">
                  <div>
                    <h3>{c.title}</h3>
                    <p className="pf-role">{c.role}</p>
                  </div>
                  <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="pf-row"><dt>The problem</dt><dd>{c.problem}</dd></div>
                    <div className="pf-row"><dt>What I built</dt><dd>{c.built}</dd></div>
                  </dl>
                  <div className="pf-tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  {c.links.length > 0 && (
                    <div className="pf-case-links">
                      {c.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} <i className="fas fa-external-link-alt" style={{ fontSize: '.68rem' }} /></a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <h3 className="pf-sub-h pfr">More platforms</h3>
          <div className="pf-mini">
            {MORE.map((m) => (
              <a key={m.title} href={m.href} className="pf-card pfr" {...(m.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <h4>{m.title}</h4><p>{m.text}</p><span className="go">{m.label} <i className="fas fa-arrow-right" style={{ fontSize: '.7rem' }} /></span>
              </a>
            ))}
          </div>

          <h3 className="pf-sub-h pfr">Open source on GitHub</h3>
          <div className="pf-oss">
            {OSS.map((o, i) => (
              <a key={o.title} href={o.href} target="_blank" rel="noreferrer" className={`pf-card pfr d${i % 4}`}>
                <h4>{o.title}</h4><p>{o.text}</p><small>{o.tags}</small>
                <span className="go"><i className="fab fa-github" /> View repo</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className="pf-sec" id="pf-stack">
        <div className="pf-cont">
          <div className="pf-hd pfr">
            <span className="pf-kick">Toolbox</span>
            <h2 className="pf-h2">What I build with.</h2>
            <p className="pf-sub">The tools I use in production, grouped by the job they do.</p>
          </div>
          <div className="pf-stack">
            {STACK.map((s, i) => (
              <div key={s.g} className={`pf-card pfr d${i % 3}`}>
                <h4>{s.g}</h4>
                <div className="pf-pills">{s.items.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KIND WORDS — renders only when VOICES has real recommendations */}
      {VOICES.length > 0 && (
        <section className="pf-sec alt" id="pf-voices">
          <div className="pf-cont">
            <div className="pf-hd pfr">
              <span className="pf-kick">Kind words</span>
              <h2 className="pf-h2">What people say about working with me.</h2>
            </div>
            <div className="pf-voices">
              {VOICES.map((v) => (
                <blockquote key={v.name} className="pfr">
                  <q>{v.quote}</q>
                  <footer><b>{v.name}</b>{v.role}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DESIGN & DATA */}
      <section className={`pf-sec${VOICES.length > 0 ? '' : ' alt'}`} id="pf-more">
        <div className="pf-cont">
          <div className="pf-hd pfr">
            <span className="pf-kick">Also</span>
            <h2 className="pf-h2">Websites, design and data work.</h2>
            <p className="pf-sub">Client sites, brand pieces and dashboards from the studio side of my work.</p>
          </div>
          <div className="pf-fil pfr" role="tablist" aria-label="Filter work">
            {[['all', 'All'], ['web', 'Websites'], ['design', 'Graphic design'], ['data', 'Data & dashboards']].map(([v, l]) => (
              <button key={v} className={filter === v ? 'on' : ''} onClick={() => setFilter(v)} role="tab" aria-selected={filter === v}>{l}</button>
            ))}
          </div>
          <div className="pf-gal">
            {shown.map((g) => (
              <div key={g.id} className="pf-g-wrap pfr" style={{ position: 'relative' }}>
                <button className="pf-g" onClick={() => setLightbox(g)} aria-label={`Enlarge ${g.title}`}>
                  <img src={g.img} alt={g.title} loading="lazy" />
                  <span className="pf-g-cap"><b>{g.title}</b><small>{CAT_LABEL[g.cat]}</small></span>
                </button>
                {g.link && <a className="pf-g-link" href={g.link} target="_blank" rel="noreferrer" aria-label={`Open ${g.title}`}><i className="fas fa-external-link-alt" /></a>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pf-cta">
        <div className="pf-cont pfr">
          <h2>Let’s build something that lasts.</h2>
          <p>Hiring a lead engineer, or need a platform designed and shipped? Send a short note and I’ll reply quickly.</p>
          <div className="row">
            <a href="#pf-contact" className="pf-btn p">Start a conversation</a>
            <a href={RESUME} download className="pf-btn g"><i className="fas fa-download" /> Download résumé</a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="pf-sec" id="pf-contact">
        <div className="pf-cont pf-ct">
          <div className="pf-ct-l pfr">
            <span className="pf-kick">Contact</span>
            <h2 className="pf-h2">Say hello.</h2>
            <p>Tell me what you’re building, or the role you’re hiring for. I read every message.</p>
            <div className="pf-det">
              <div><i className="fas fa-map-marker-alt" /><p style={{ margin: 0 }}><small>Based in</small><span>Lagos, Nigeria</span></p></div>
              <div><i className="fas fa-phone" /><p style={{ margin: 0 }}><small>Phone</small><span>+234 803 765 4168</span></p></div>
              <div><i className="fas fa-envelope" /><p style={{ margin: 0 }}><small>Email</small><span><EmailText address="ighoiggueiruesiri@gmail.com" fallback="Use the form" /></span></p></div>
            </div>
            <div className="pf-soc">
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fab fa-github" /></a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
            </div>
          </div>
          <form className="pf-form pfr d1" onSubmit={handleSubmit}>
            <div className="pf-f2">
              <div className="pf-f"><input type="text" name="name" placeholder="Your name" aria-label="Your name" value={formData.name} onChange={handleChange} required /></div>
              <div className="pf-f"><input type="email" name="email" placeholder="Your email" aria-label="Your email" value={formData.email} onChange={handleChange} required /></div>
            </div>
            <div className="pf-f"><input type="text" name="subject" placeholder="Subject" aria-label="Subject" value={formData.subject} onChange={handleChange} /></div>
            <div className="pf-f"><textarea name="message" rows="5" placeholder="How can I help?" aria-label="Message" value={formData.message} onChange={handleChange} required /></div>
            <button type="submit" className="pf-btn p full"><i className="fas fa-paper-plane" /> Send message</button>
            {status === 'success' && <div className="pf-msg ok" role="status"><i className="fas fa-check-circle" /> Message sent. I’ll get back to you soon.</div>}
            {status === 'error' && <div className="pf-msg er" role="alert"><i className="fas fa-exclamation-circle" /> Something went wrong. Please try again or email me directly.</div>}
          </form>
        </div>
      </section>

      <footer className="pf-foot">
        <div className="pf-cont">
          <div>
            <b>Iruesiri Igho-Iggue</b>
            <p>Full-Stack Engineer · Technical Lead · &copy; {new Date().getFullYear()}</p>
          </div>
          <a href="/"><span aria-hidden="true">&larr;</span> Back to Resourcexity</a>
        </div>
      </footer>

      {lightbox && (
        <div className="pf-lb" onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label={lightbox.title}>
          <button onClick={() => setLightbox(null)} aria-label="Close">&#x2715;</button>
          <img src={lightbox.img} alt={lightbox.title} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  )
}
