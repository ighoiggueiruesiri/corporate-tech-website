/* A slow marquee of organisations Resourcexity has built for (all appear in the portfolio or testimonials). */
const NAMES = [
  'Univasa', 'Dominion City Chevron', 'Redport Consulting', 'Giant Step Academy',
  'Hope & Tochukwu', 'Oases Helping Hands Foundation', 'IYF Studio', 'TalentSphere Hub',
  'Proactive Guard Corporation',
]

const CSS = `
.ts{position:relative;border-block:1px solid rgba(255,255,255,.07);background:linear-gradient(180deg,#0b0d14,#07080c);padding:1.15rem 0;overflow:hidden}
.ts-in{display:flex;align-items:center;gap:1.6rem}
.ts-label{flex:none;padding-left:max(1.5rem,calc((100vw - 1320px)/2 + 12px));font-size:.7rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7aa7ff;white-space:nowrap}
.ts-mask{flex:1;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.ts-track{display:flex;gap:2.8rem;width:max-content;animation:tsMove 46s linear infinite}
.ts-track:hover{animation-play-state:paused}
.ts-track span{display:flex;align-items:center;gap:2.8rem;font-weight:600;font-size:1rem;color:#8d94a5;white-space:nowrap;letter-spacing:.01em}
.ts-track span::after{content:'';width:5px;height:5px;border-radius:50%;background:#2563eb;opacity:.8}
@keyframes tsMove{to{transform:translateX(-50%)}}
@media(max-width:700px){.ts-label{display:none}.ts-mask{padding-left:0}}
@media (prefers-reduced-motion:reduce){.ts-track{animation:none}}
`

export default function TrustStrip() {
  const list = [...NAMES, ...NAMES]
  return (
    <section className="ts" aria-label="Organisations we have built for">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ts-in">
        <span className="ts-label">Recent work for</span>
        <div className="ts-mask" aria-hidden="true">
          <div className="ts-track">{list.map((n, i) => <span key={i}>{n}</span>)}</div>
        </div>
        <ul style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', margin: 0, padding: 0 }}>
          {NAMES.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </div>
    </section>
  )
}
