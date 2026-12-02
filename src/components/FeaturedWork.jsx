import { useState, useEffect, useRef, useCallback } from 'react'

/* ------------------------------------------------------------------
   PORTFOLIO SHOWCASE — "Build it. Brand it. Measure it."
   01  BUILD   five live websites on an interactive stage
   02  BRAND   graphic-design pieces, fanned out
   03  MEASURE data dashboards
   Screenshots live in /public/assets/img (work-*.jpg).
   ------------------------------------------------------------------ */

const SITES = [
  {
    id: 'univasa', n: '01', sector: 'Telecom & Fintech', acc: '#e0443a',
    title: 'Univasa', url: 'univasa.com', href: 'https://univasa.com/',
    text: 'Global eSIM and physical SIM for travellers in 150+ countries, plus white-label eSIM, assisted flight booking and A2P messaging for businesses.',
    tags: ['eSIM', 'Telecom', 'White-label'],
    shot: '/assets/img/work-univasa.jpg',
  },
  {
    id: 'dcc', n: '02', sector: 'Faith & Community', acc: '#f5b82e',
    title: 'Dominion City Chevron', url: 'dcchevron.com', href: 'https://dcchevron.com/',
    text: 'Service times, live stream, 23 ministries, sermons, events and online giving for a church, with an admin dashboard behind it.',
    tags: ['React', 'Node.js', 'Admin dashboard'],
    shot: '/assets/img/work-dcc.jpg',
  },
  {
    id: 'redport', n: '03', sector: 'Consulting', acc: '#ff4d4d',
    title: 'Redport Consulting', url: 'redportconsulting.com', href: 'https://www.redportconsulting.com',
    text: 'Brand site for a technology consultancy: cybersecurity, AI governance, cloud and managed services.',
    tags: ['Brand site', 'Cybersecurity', 'Corporate'],
    shot: '/assets/img/work-redport.jpg',
  },
  {
    id: 'giantstep', n: '04', sector: 'Education', acc: '#c8283f',
    title: 'Giant Step Academy', url: 'giantstepacademy.com', href: 'https://giantstepacademy.com',
    text: 'A school website with an admissions form, a parent portal link and a video tour, built around one promise: every child discovers their best.',
    tags: ['School website', 'Admissions', 'Parent portal'],
    shot: '/assets/img/work-giantstep.jpg',
  },
  {
    id: 'wedding', n: '05', sector: 'Weddings', acc: '#c9a35b',
    title: 'Hope & Tochukwu', url: 'hopewedstochukwu', href: 'https://hopewedstochukwu.com.ng',
    text: 'A wedding invitation site with a live countdown, photo gallery and an RSVP-gated access flow for guests.',
    tags: ['Wedding site', 'Countdown', 'RSVP'],
    shot: '/assets/img/work-wedding.jpg',
  },
]

const BRAND = [
  { src: '/assets/img/grap1.jpg',    title: 'Financial literacy event flyer' },
  { src: '/assets/img/grap2.png',    title: 'Denim City Easter sale' },
  { src: '/assets/img/grap3.jpg',    title: 'A1 Credit loan campaign' },
  { src: '/assets/img/design-2.jpg', title: 'A1 Credit Eid greeting' },
  { src: '/assets/img/sads-2.jpg',   title: 'ResourceXity service promo' },
]

const DATA = [
  { src: '/assets/img/data2.png', title: 'Transactions: success vs failure', tool: 'Power BI report' },
  { src: '/assets/img/data3.JPG', title: 'Road accident dashboard', tool: 'Excel dashboard' },
]

const INTERVAL = 6000

const CSS = `
.fw{--bd:rgba(255,255,255,.08);--bd2:rgba(255,255,255,.16);--mut:var(--text-muted,#909090);--acc:#3b82f6;position:relative}
.fw *{box-sizing:border-box}

/* header */
.fw-head{display:flex;flex-wrap:wrap;gap:1.4rem 2rem;justify-content:space-between;align-items:flex-end;margin-bottom:3rem}
.fw .fw-head h2{margin:0;line-height:1.08;font-size:clamp(2.1rem,4.6vw,3.7rem);font-weight:600;letter-spacing:-.01em}
.fw-head h2 span{display:inline-block;background:linear-gradient(120deg,#fff,#7aa7ff 60%,#3b82f6);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.fw-sub{color:var(--mut);max-width:540px;margin:1rem 0 0;font-size:1.04rem;line-height:1.75}
.fw-count{display:flex;gap:2.2rem}
.fw-count b{display:block;font-size:2.1rem;font-weight:600;color:#fff;line-height:1}
.fw-count span{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}

/* act label */
.fw-act{display:flex;align-items:baseline;gap:1rem;margin-bottom:1.4rem}
.fw-act i{font-style:normal;font-size:clamp(2.6rem,5vw,4rem);font-weight:700;line-height:1;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.28);letter-spacing:-.02em}
.fw-act h3{margin:0;font-size:1.35rem;font-weight:600;color:#fff}
.fw-act p{margin:0 0 0 auto;max-width:360px;font-size:.9rem;color:var(--mut);text-align:right}

/* STAGE */
.fw-stage{display:grid;grid-template-columns:1.55fr 1fr;gap:2.2rem;align-items:center;padding:2.2rem;border-radius:28px;border:1px solid var(--bd);background:radial-gradient(90% 120% at 15% 0%,color-mix(in srgb,var(--acc) 20%,transparent),transparent 62%),#0b0b0d;position:relative;overflow:hidden;transition:background .8s}
.fw-stage::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:44px 44px;mask-image:radial-gradient(70% 80% at 30% 30%,#000,transparent);-webkit-mask-image:radial-gradient(70% 80% at 30% 30%,#000,transparent);pointer-events:none}
.fw-persp{perspective:1400px;position:relative;z-index:1}
.fw-tilt{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s ease-out;transform-style:preserve-3d;will-change:transform}
.fw-win{border-radius:16px;overflow:hidden;background:#161618;border:1px solid var(--bd2);box-shadow:0 40px 90px rgba(0,0,0,.65),0 0 80px -10px color-mix(in srgb,var(--acc) 45%,transparent);transition:box-shadow .8s}
.fw-bar{display:flex;align-items:center;gap:7px;padding:11px 14px;background:#1d1d20;border-bottom:1px solid var(--bd)}
.fw-bar i{width:10px;height:10px;border-radius:50%;background:#ff5f57}
.fw-bar i:nth-child(2){background:#febc2e}.fw-bar i:nth-child(3){background:#28c840}
.fw-url{margin-left:10px;flex:1;max-width:340px;padding:4px 14px;border-radius:999px;background:#0f0f11;font-size:.74rem;color:#9aa0ac;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fw-url::before{content:'\\1F512\\00a0';font-size:.64rem;opacity:.7}
.fw-live{margin-left:auto;display:inline-flex;align-items:center;gap:.4rem;font-size:.66rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#cfe9d6}
.fw-live::before{content:'';width:7px;height:7px;border-radius:50%;background:#28c840;animation:fwPulse 2s infinite}
@keyframes fwPulse{0%{box-shadow:0 0 0 0 rgba(40,200,64,.6)}70%,100%{box-shadow:0 0 0 7px rgba(40,200,64,0)}}
.fw-screen{position:relative;aspect-ratio:16/10;background:#0a0a0a}
.fw-screen img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;opacity:0;transform:scale(1.04);transition:opacity .9s ease,transform 1.6s cubic-bezier(.2,.7,.2,1)}
.fw-screen img.on{opacity:1;transform:scale(1)}
.fw-float{position:absolute;z-index:4;right:-14px;bottom:-18px;transform:translateZ(60px);padding:.8rem 1.1rem;border-radius:14px;background:rgba(14,14,16,.92);backdrop-filter:blur(12px);border:1px solid var(--bd2);box-shadow:0 20px 50px rgba(0,0,0,.6);font-size:.78rem;color:var(--mut);line-height:1.4}
.fw-float b{display:block;color:#fff;font-size:.95rem}
.fw-float em{font-style:normal;color:var(--acc)}

/* switcher */
.fw-list{position:relative;z-index:1;display:flex;flex-direction:column;gap:.5rem}
.fw-item{position:relative;text-align:left;width:100%;padding:1rem 1.15rem;border-radius:16px;border:1px solid transparent;background:transparent;color:inherit;transition:background .3s,border-color .3s}
.fw-item:hover{background:rgba(255,255,255,.04)}
.fw-item.on{background:rgba(255,255,255,.06);border-color:var(--bd2)}
.fw-pick{all:unset;display:block;width:100%;cursor:pointer;box-sizing:border-box}
.fw-pick:focus-visible{outline:2px solid #7aa7ff;outline-offset:6px;border-radius:10px}
.fw-row{display:flex;align-items:center;gap:.9rem}
.fw-num{font-size:.78rem;font-weight:700;letter-spacing:.1em;color:#5d6370;transition:color .3s;min-width:1.6rem}
.fw-item.on .fw-num{color:var(--acc)}
.fw-ttl{font-size:1.08rem;font-weight:600;color:#c9ced8;transition:color .3s;line-height:1.25}
.fw-item.on .fw-ttl{color:#fff}
.fw-sec{margin-left:auto;font-size:.66rem;letter-spacing:.12em;text-transform:uppercase;color:#5d6370;text-align:right}
.fw-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s ease}
.fw-item.on .fw-more{grid-template-rows:1fr}
.fw-more>div{overflow:hidden}
.fw-more p{margin:.85rem 0 0;font-size:.9rem;line-height:1.7;color:var(--mut)}
.fw-tags{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.8rem}
.fw-tags span{font-size:.68rem;padding:.22rem .65rem;border-radius:999px;border:1px solid var(--bd);background:rgba(255,255,255,.04);color:#d3d9e6}
.fw-visit{display:inline-flex;align-items:center;gap:.5rem;margin:1rem 0 .2rem;padding:.6rem 1.2rem;border-radius:999px;background:var(--acc);color:#111!important;font-weight:700;font-size:.82rem;text-decoration:none;transition:transform .25s,gap .25s;box-shadow:0 8px 24px -6px color-mix(in srgb,var(--acc) 70%,transparent)}
.fw-visit:hover{transform:translateY(-2px);gap:.8rem}
.fw-prog{position:absolute;left:1.15rem;right:1.15rem;bottom:0;height:2px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden;opacity:0;transition:opacity .3s}
.fw-item.on .fw-prog{opacity:1}
.fw-prog i{display:block;height:100%;width:100%;background:var(--acc);transform-origin:left;transform:scaleX(0);animation:fwProg ${INTERVAL}ms linear forwards}
@keyframes fwProg{to{transform:scaleX(1)}}

/* PAIR: brand + measure */
.fw-pair{display:grid;grid-template-columns:1.25fr 1fr;gap:1.6rem;margin-top:3.4rem}
.fw-panel{position:relative;padding:2rem;border-radius:28px;border:1px solid var(--bd);background:#0b0b0d;overflow:hidden;display:flex;flex-direction:column}
.fw-panel.brand{background:radial-gradient(80% 80% at 0% 0%,rgba(255,183,3,.14),transparent 60%),#0b0b0d}
.fw-panel.measure{background:radial-gradient(80% 80% at 100% 0%,rgba(59,130,246,.2),transparent 60%),#0b0b0d}
.fw-panel .fw-act{margin-bottom:.4rem}
.fw-panel>p{margin:.2rem 0 1.6rem;color:var(--mut);font-size:.92rem;max-width:440px;line-height:1.7}

/* fan of flyers */
.fw-fan{display:flex;align-items:center;justify-content:center;padding:2rem 1.4rem 1.4rem;margin-block:auto}
.fw-fan button{flex:none;width:29%;aspect-ratio:1;margin-left:-11%;padding:0;border:0;border-radius:14px;overflow:hidden;cursor:zoom-in;background:#111;box-shadow:0 18px 44px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.12);transform:rotate(var(--r)) translateY(var(--y));transition:transform .45s cubic-bezier(.3,.8,.2,1),box-shadow .45s;position:relative;z-index:var(--z)}
.fw-fan button:first-child{margin-left:0}
.fw-fan img{width:100%;height:100%;object-fit:cover;display:block}
.fw-fan button:hover,.fw-fan button:focus-visible{transform:rotate(0) translateY(-22px) scale(1.18);z-index:20;box-shadow:0 30px 70px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.3)}

/* dashboards */
.fw-dash{position:relative;margin-block:auto;padding:0 1rem}
.fw-dcard{position:absolute;border:0;padding:0;background:#fff;border-radius:14px;overflow:hidden;cursor:zoom-in;box-shadow:0 26px 60px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.14);transition:transform .5s cubic-bezier(.3,.8,.2,1),box-shadow .5s}
.fw-dcard img{display:block;width:100%;height:auto}
.fw-dcard.a{left:1rem;top:0;width:70%;z-index:2;transform:rotate(-2deg)}
.fw-dcard.b{right:1rem;top:30%;width:62%;z-index:1;transform:rotate(2.2deg)}
.fw-dcard:hover,.fw-dcard:focus-visible{transform:rotate(0) translateY(-10px) scale(1.04);z-index:5;box-shadow:0 36px 80px rgba(0,0,0,.8),0 0 0 1px rgba(122,167,255,.6)}
.fw-dcard span{position:absolute;left:10px;bottom:10px;padding:.25rem .65rem;border-radius:999px;background:rgba(8,8,10,.82);color:#fff;font-size:.66rem;font-weight:700;letter-spacing:.06em;z-index:2}
.fw-dcard::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(59,130,246,.22) 50%,transparent 65%);transform:translateX(-120%);animation:fwSweep 5s ease-in-out infinite;pointer-events:none}
.fw-dcard.b::after{animation-delay:2.4s}
@keyframes fwSweep{55%,100%{transform:translateX(120%)}}

/* closing strip */
.fw-cta{margin-top:2.6rem;display:flex;flex-wrap:wrap;gap:1rem 1.6rem;justify-content:space-between;align-items:center;padding:1.5rem 1.8rem;border:1px solid var(--bd);border-radius:20px;background:linear-gradient(120deg,rgba(37,99,235,.16),rgba(255,255,255,.02))}
.fw-cta p{margin:0;color:#dbe3f3;font-size:1.04rem}
.fw-cta a{display:inline-flex;gap:.55rem;align-items:center;padding:.8rem 1.6rem;border-radius:999px;background:linear-gradient(135deg,#13357B,#2563eb);color:#fff;font-weight:600;font-size:.9rem;text-decoration:none;box-shadow:0 8px 26px rgba(37,99,235,.38);transition:transform .25s}
.fw-cta a:hover{transform:translateY(-2px);color:#fff}
.fw-label{margin:4.4rem 0 1.8rem;text-align:center}
.fw-label h3{margin:0;font-size:1.5rem;font-weight:600;color:#fff}
.fw-label p{margin:.6rem auto 0;color:var(--mut);max-width:520px}

/* lightbox */
.fw-lb{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.93);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;padding:1.5rem;cursor:zoom-out;animation:fwIn .25s ease}
.fw-lb img{max-width:min(100%,1100px);max-height:80vh;border-radius:14px;object-fit:contain;box-shadow:0 30px 80px rgba(0,0,0,.7)}
.fw-lb p{margin:0;color:#cfd6e4;font-size:.95rem}
.fw-lb button{position:absolute;top:1.1rem;right:1.1rem;width:44px;height:44px;border-radius:50%;border:1px solid var(--bd2);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;font-size:1rem}
@keyframes fwIn{from{opacity:0}to{opacity:1}}

@media(max-width:1100px){
  .fw-stage{grid-template-columns:1fr;padding:1.4rem}
  .fw-pair{grid-template-columns:1fr}
  .fw-act p{display:none}
}
@media(max-width:600px){
  .fw-fan{min-height:0}
  .fw-fan{padding:1.6rem .6rem 1rem}
  .fw-fan button{width:38%;margin-left:-18%}
  .fw-dash{padding:0;display:flex;flex-direction:column;gap:1rem}
  .fw-dash>div[aria-hidden]{display:none}
  .fw-dcard{position:relative;width:100%!important;left:auto!important;right:auto!important;top:auto!important;transform:none!important}
  .fw-float{display:none}
  .fw-sec{display:none}
  .fw-panel{padding:1.4rem}
}
@media (prefers-reduced-motion:reduce){
  .fw-tilt,.fw-screen img,.fw-fan button,.fw-dcard{transition:none}
  .fw-prog i,.fw-live::before,.fw-dcard::after{animation:none}
}
`

export default function FeaturedWork() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const tiltRef = useRef(null)
  const site = SITES[idx]

  // auto-advance (browser only; skipped for reduced-motion users and while the person is interacting)
  useEffect(() => {
    if (paused) return
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setIdx((i) => (i + 1) % SITES.length), INTERVAL)
    return () => clearTimeout(t)
  }, [idx, paused])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const onMove = useCallback((e) => {
    const el = tiltRef.current
    if (!el) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`)
  }, [])
  const onLeave = useCallback(() => {
    const el = tiltRef.current
    if (!el) return
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }, [])

  return (
    <div className="fw">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="fw-head reveal">
        <div>
          <h5 className="section-title px-3">Portfolio</h5>
          <h2 className="h1 mb-0 mt-3"><span>Build it. Brand it. Measure it.</span></h2>
          <p className="fw-sub">One studio for the whole picture: websites that are live today, the design work that gives them a voice, and the dashboards that show what is working.</p>
        </div>
        <div className="fw-count">
          <div><b>{SITES.length}</b><span>Live sites</span></div>
          <div><b>{BRAND.length}</b><span>Brand pieces</span></div>
          <div><b>{DATA.length}</b><span>Dashboards</span></div>
        </div>
      </div>

      {/* 01 BUILD */}
      <div className="fw-act reveal"><i>01</i><h3>Build it</h3><p>Five live websites. Tap one, or let the stage play.</p></div>
      <div
        className="fw-stage"
        style={{ '--acc': site.acc }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="fw-persp" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="fw-tilt" ref={tiltRef}>
            <div className="fw-win">
              <div className="fw-bar">
                <i /><i /><i />
                <span className="fw-url">{site.url}</span>
                <span className="fw-live">Live</span>
              </div>
              <div className="fw-screen">
                {SITES.map((s, i) => (
                  <img key={s.id} src={s.shot} alt={`${s.title} website`} className={i === idx ? 'on' : ''} loading={i === 0 ? 'eager' : 'lazy'} />
                ))}
              </div>
            </div>
            <div className="fw-float"><b>{site.title}</b><em>{site.sector}</em></div>
          </div>
        </div>

        <div className="fw-list" role="tablist" aria-label="Live websites">
          {SITES.map((s, i) => {
            const on = i === idx
            return (
              <div key={s.id} className={`fw-item${on ? ' on' : ''}`} style={{ '--acc': s.acc }}>
                <button type="button" role="tab" aria-selected={on} className="fw-pick" onClick={() => setIdx(i)}>
                  <span className="fw-row">
                    <span className="fw-num">{s.n}</span>
                    <span className="fw-ttl">{s.title}</span>
                    <span className="fw-sec">{s.sector}</span>
                  </span>
                </button>
                <div className="fw-more">
                  <div>
                    <p>{s.text}</p>
                    <div className="fw-tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
                    <a className="fw-visit" href={s.href} target="_blank" rel="noreferrer" tabIndex={on ? 0 : -1}>
                      Visit live site <i className="fas fa-arrow-right" style={{ fontSize: '.72rem' }} />
                    </a>
                  </div>
                </div>
                <span className="fw-prog" aria-hidden="true">{on && <i key={`${idx}-${paused}`} style={paused ? { animationPlayState: 'paused' } : undefined} />}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* 02 BRAND + 03 MEASURE */}
      <div className="fw-pair">
        <div className="fw-panel brand reveal">
          <div className="fw-act"><i>02</i><h3>Brand it</h3></div>
          <p>Flyers, campaign posts and greetings, designed so a business looks the same on the street, on social media and on its website.</p>
          <div className="fw-fan">
            {BRAND.map((b, i) => {
              const d = i - (BRAND.length - 1) / 2
              return (
                <button
                  key={b.src}
                  type="button"
                  onClick={() => setLightbox(b)}
                  aria-label={`Enlarge: ${b.title}`}
                  style={{ '--r': `${(d * 6).toFixed(1)}deg`, '--y': `${(Math.abs(d) * 9).toFixed(0)}px`, '--z': 10 - Math.round(Math.abs(d) * 2) }}
                >
                  <img src={b.src} alt={b.title} loading="lazy" />
                </button>
              )
            })}
          </div>
        </div>

        <div className="fw-panel measure reveal reveal-delay-1">
          <div className="fw-act"><i>03</i><h3>Measure it</h3></div>
          <p>Dashboards in Power BI and Excel that turn raw transactions and records into something a team can act on.</p>
          <div className="fw-dash">
            {DATA.map((d, i) => (
              <button key={d.src} type="button" className={`fw-dcard ${i === 0 ? 'a' : 'b'}`} onClick={() => setLightbox(d)} aria-label={`Enlarge: ${d.title}`}>
                <img src={d.src} alt={d.title} loading="lazy" />
                <span>{d.tool}</span>
              </button>
            ))}
            <div aria-hidden="true" style={{ paddingBottom: '56%' }} />
          </div>
        </div>
      </div>

      <div className="fw-cta reveal">
        <p>Have a project in mind? Let’s build something people remember.</p>
        <a href="#contact-us">Start a project <i className="fas fa-arrow-right" /></a>
      </div>


      {lightbox && (
        <div className="fw-lb" onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label={lightbox.title}>
          <button type="button" onClick={() => setLightbox(null)} aria-label="Close">&#x2715;</button>
          <img src={lightbox.src} alt={lightbox.title} onClick={(e) => e.stopPropagation()} />
          <p>{lightbox.title}</p>
        </div>
      )}
    </div>
  )
}
