import { useState, useRef, useEffect } from 'react'
import VideoModal from './VideoModal.jsx'
import FeaturedWork from './FeaturedWork.jsx'

/* ------------------------------------------------------------------
   PRODUCT WALKTHROUGHS — two screen recordings, shown in device frames.
   (The design and data pictures now live in FeaturedWork.)
   ------------------------------------------------------------------ */
const WALKS = [
  {
    src: '/assets/video/ecommerce.mp4',
    kind: 'browser',
    url: 'online store',
    title: 'E-commerce storefront',
    text: 'A fashion store with curated collections, product pages and a clear path from browsing to checkout.',
    tags: ['Storefront', 'Product pages', 'Checkout'],
  },
  {
    src: '/assets/video/app-1.MP4',
    kind: 'phone',
    url: 'platform dashboard',
    title: 'Custom web & software platform',
    text: 'A customer dashboard with wallet funding, transactions, airtime and data purchase, SIM and eSIM management.',
    tags: ['Dashboard', 'Wallet', 'eSIM'],
  },
]

const CSS = `
.pw{margin-top:.5rem}
.pw-grid{display:grid;grid-template-columns:1.7fr 1fr;gap:1.6rem;align-items:stretch}
.pw-card{position:relative;display:flex;flex-direction:column;gap:1.2rem;padding:1.4rem;border-radius:26px;border:1px solid rgba(255,255,255,.08);background:radial-gradient(90% 70% at 50% 0%,rgba(37,99,235,.16),transparent 70%),#0b0b0d;overflow:hidden;transition:transform .4s cubic-bezier(.4,0,.2,1),border-color .3s,box-shadow .4s}
.pw-card:hover{transform:translateY(-6px);border-color:rgba(122,167,255,.4);box-shadow:0 28px 70px rgba(0,0,0,.6)}
.pw-frame{position:relative;border-radius:14px;overflow:hidden;background:#111;border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 60px rgba(0,0,0,.55);cursor:pointer;flex:1;display:flex;flex-direction:column;min-height:0}
.pw-bar{display:flex;align-items:center;gap:6px;padding:9px 12px;background:#1d1d20;border-bottom:1px solid rgba(255,255,255,.08)}
.pw-bar i{width:9px;height:9px;border-radius:50%;background:#ff5f57}
.pw-bar i:nth-child(2){background:#febc2e}.pw-bar i:nth-child(3){background:#28c840}
.pw-bar span{margin-left:10px;padding:3px 12px;border-radius:999px;background:#0f0f11;font-size:.7rem;color:#9aa0ac}
.pw-vid{display:block;width:100%;height:100%;object-fit:cover;background:#0a0a0a}
.pw-card.browser .pw-frame{flex:none;margin-block:auto}
.pw-card.browser .pw-vid{height:auto;aspect-ratio:16/10}
.pw-cap{margin-top:auto}
.pw-card.phone .pw-frame{width:min(100%,300px);margin:0 auto;border-radius:34px;padding:9px;background:#18181b;border:1px solid rgba(255,255,255,.18)}
.pw-card.phone .pw-vid{border-radius:26px}
.pw-card.phone .pw-notch{position:absolute;top:13px;left:50%;transform:translateX(-50%);width:70px;height:6px;border-radius:6px;background:#050505;z-index:3}
.pw-play{position:absolute;right:14px;bottom:14px;z-index:4;display:inline-flex;align-items:center;gap:.5rem;padding:.5rem 1rem .5rem .6rem;border-radius:999px;background:rgba(8,8,10,.85);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:.78rem;font-weight:600;cursor:pointer;transition:background .25s,transform .25s;font-family:inherit}
.pw-play i{width:26px;height:26px;border-radius:50%;background:#2563eb;display:grid;place-items:center;font-size:.62rem;padding-left:2px}
.pw-card:hover .pw-play{background:#2563eb}
.pw-card:hover .pw-play i{background:#fff;color:#2563eb}
.pw-cap h4{margin:0;font-size:1.2rem;font-weight:600;color:#fff}
.pw-cap p{margin:.4rem 0 0;color:var(--text-muted,#909090);font-size:.92rem;line-height:1.65}
.pw-tags{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.8rem}
.pw-tags span{font-size:.68rem;padding:.22rem .65rem;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#d3d9e6}
.pw-head{text-align:center;margin:4.6rem 0 2.2rem}
.pw-head h3{margin:0;font-size:1.7rem;font-weight:600;color:#fff}
.pw-head p{margin:.6rem auto 0;color:var(--text-muted,#909090);max-width:520px}
@media(max-width:991px){.pw-grid{grid-template-columns:1fr}.pw-card.phone .pw-frame{width:min(100%,280px)}}
@media (prefers-reduced-motion:reduce){.pw-card{transition:none}}
`

function WalkCard({ w, onPlay }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // React does not apply the `muted` prop while hydrating prerendered HTML, and browsers
    // block un-muted autoplay, so set the property explicitly.
    el.muted = true
    const obs = new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? el.play().catch(() => {}) : el.pause() },
      { rootMargin: '100px', threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <article className={`pw-card ${w.kind}`}>
      <div className="pw-frame" onClick={() => onPlay(w.src)} role="button" tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPlay(w.src)} aria-label={`Play: ${w.title}`}>
        {w.kind === 'browser'
          ? <div className="pw-bar"><i /><i /><i /><span>{w.url}</span></div>
          : <span className="pw-notch" />}
        <video
          ref={ref}
          className="pw-vid"
          loop
          muted
          playsInline
          preload="none"
          suppressHydrationWarning
          aria-label={w.title}
          poster="/assets/img/loading-placeholder.png"
        >
          <source src={w.src} type="video/mp4" />
        </video>
        <span className="pw-play"><i className="fas fa-play" /> Watch full</span>
      </div>
      <div className="pw-cap">
        <h4>{w.title}</h4>
        <p>{w.text}</p>
        <div className="pw-tags">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [modalSrc, setModalSrc] = useState(null)

  return (
    <>
      <div className="container-fluid destination py-5" id="projects">
        <div className="container py-5">
          <FeaturedWork />

          <style dangerouslySetInnerHTML={{ __html: CSS }} />
          <div className="pw">
            <div className="pw-head reveal">
              <h3>Product walkthroughs</h3>
              <p>Two platforms in motion: a storefront and a customer dashboard.</p>
            </div>
            <div className="pw-grid">
              {WALKS.map((w) => <WalkCard key={w.src} w={w} onPlay={setModalSrc} />)}
            </div>
          </div>
        </div>
      </div>

      {modalSrc && <VideoModal src={modalSrc} onClose={() => setModalSrc(null)} />}
    </>
  )
}
