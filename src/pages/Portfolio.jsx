import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const PORTFOLIO_ITEMS = [
  { id:1, category:'web', title:'DCChevron Web App', img:'assets/img/web1.png',                   link:'https://dcchevron.com/' },
  { id:2, category:'web', title:'Univasa Corporate Website', img:'assets/img/web2.png',                  link:'https://univasa.com/' },
  { id:3, category:'web', title:'Ecommerce Web App', img:'assets/img/web3.png',                     link:'https://alegowiseluxurywears.com/' },
  { id:4, category:'graphic', title:'Sales Flier Design', img:'assets/img/grap2.png',           link:null },
  { id:5, category:'graphic', title:'Conference Design', img:'assets/img/grap1.jpg',                    link:null },
  { id:6, category:'graphic', title:'Company Flier Design', img:'assets/img/grap3.jpg',                  link:null },
  { id:7, category:'data', title:'Car Sales Excel Dashboard', img:'assets/img/data1.png',                link:null },
  { id:8, category:'data', title:'PowerBI Report', img:'assets/img/data2.png', link:null },
  { id:9, category:'data',    title:'Road Accident Excel Dashboard', img:'assets/img/data3.JPG',             link:null },
]

const SKILLS = [
  { name:'PHP',         pct:94, color:'#818cf8' },
  { name:'Python',      pct:72, color:'#3b82f6' },
  { name:'Django',      pct:82, color:'#34d399' },
  { name:'MySQL',       pct:90, color:'#f59e0b' },
  { name:'Git',         pct:76, color:'#f87171' },
  { name:'HTML/CSS/JS', pct:70, color:'#fb923c' },
  { name:'Bootstrap',   pct:95, color:'#a78bfa' },
  { name:'Adobe Suite', pct:85, color:'#f472b6' },
  { name:'Laravel',     pct:85, color:'#ff2d20' },
  { name:'MS Office',   pct:95, color:'#2563eb' },
  { name:'React',       pct:50, color:'#61dafb' },
  { name:'Node JS',     pct:70, color:'#3a15e0ff' },
  { name:'Mongo DB',    pct:67, color:'#f00f47ff' },
]

const SERVICES = [
  { icon:'fas fa-paint-brush',   title:'Web Design',      desc:'Plan, conceptualize, and implement functional website designs that deliver outstanding user experiences.' },
  { icon:'fas fa-code',          title:'Web Development', desc:'Build full-stack web applications covering design, programming, and database management.' },
  { icon:'fas fa-vector-square', title:'Graphic Design',  desc:'Bring your brand to life with stunning logos, flyers, and visual identity materials.' },
  { icon:'fas fa-chart-bar',     title:'Data Analysis',   desc:'Examine datasets to uncover trends, patterns, and actionable business insights.' },
]

const ROLES = ['Web Designer','Web Developer','Back-End Developer','Graphic Designer','Data Analyst']
const C = 2 * Math.PI * 52

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Syne:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

.pf-wrap {
  --pr:      #13357B;
  --pr-lt:   #1e4db8;
  --ac:      #3b82f6;
  --ac-glow: #2563eb;
  --ac-soft: rgba(37,99,235,.12);
  --bg:      #080808;
  --dark:    #111111;
  --card:    #161616;
  --surf:    #1a1a1a;
  --txt:     #e8e8e8;
  --muted:   #909090;
  --faint:   #555555;
  --bd:      rgba(255,255,255,.08);
  --bd-mid:  rgba(255,255,255,.12);
  --bd-str:  rgba(255,255,255,.18);
  --bd-blue: rgba(37,99,235,.35);
  --sh:      0 8px 32px rgba(0,0,0,.5);
  --sh-lg:   0 20px 60px rgba(0,0,0,.6);
  --r:       16px;
  --pill:    50px;
  --ease:    all .35s cubic-bezier(.4,0,.2,1);
}

.pf-wrap*,.pf-wrap*::before,.pf-wrap*::after{box-sizing:border-box}
.pf-wrap{font-family:'DM Sans','Syne',sans-serif;background:var(--bg);color:var(--txt);overflow-x:hidden;line-height:1.7}
.pf-wrap a{text-decoration:none;transition:var(--ease)}
.pf-wrap h1,.pf-wrap h2,.pf-wrap h3,.pf-wrap h4,.pf-wrap h5{font-family:'Orbitron',sans-serif;font-weight:700;line-height:1.25}
.pf-wrap{scrollbar-width:thin;scrollbar-color:#333 #080808}
.pf-wrap::-webkit-scrollbar{width:5px}
.pf-wrap::-webkit-scrollbar-track{background:#080808}
.pf-wrap::-webkit-scrollbar-thumb{background:#333;border-radius:3px}
.pf-wrap::-webkit-scrollbar-thumb:hover{background:var(--ac)}

/* reveal */
.pfr{opacity:0;transform:translateY(36px);transition:opacity .8s ease,transform .8s ease}
.pfr.in{opacity:1;transform:translateY(0)}
.pfr.d1{transition-delay:.15s}
.pfr.d2{transition-delay:.3s}

/* NAV */
.pf-nav{position:fixed;top:0;left:0;right:0;z-index:900;display:flex;flex-direction:column;background:rgba(8,8,8,.92);backdrop-filter:blur(20px);border-bottom:1px solid var(--bd)}
.pf-nav-inner{max-width:1180px;margin:0 auto;padding:0 2rem;width:100%;height:68px;display:flex;align-items:center;justify-content:space-between}
.pf-logo{font-family:'Orbitron',sans-serif;font-size:1rem;font-weight:700;color:var(--ac)!important;display:flex;align-items:center;gap:.6rem;letter-spacing:.04em}
.pf-nav-links{display:flex;gap:1.75rem}
.pf-nav-links a{font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;font-weight:500;color:rgba(255,255,255,.7)!important;position:relative;padding-bottom:2px;transition:var(--ease)}
.pf-nav-links a::after{content:'';position:absolute;bottom:-2px;left:50%;transform:translateX(-50%);width:0;height:2px;background:linear-gradient(90deg,var(--ac-glow),var(--ac));border-radius:2px;transition:var(--ease)}
.pf-nav-links a:hover{color:var(--ac)!important}
.pf-nav-links a:hover::after{width:70%}

/* HERO */
.pf-hero{min-height:100vh;padding:68px 2rem 0;display:flex;align-items:center;position:relative;overflow:hidden;background:var(--bg)}
.pf-hero::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:60px 60px;pointer-events:none;z-index:0}
.pf-hero::after{content:'';position:absolute;top:10%;right:5%;z-index:0;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle,rgba(19,53,123,.25) 0%,transparent 70%);pointer-events:none;animation:pfPulse 5s ease-in-out infinite}
@keyframes pfPulse{0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(1.08);opacity:1}}
.pf-hero-inner{max-width:1180px;margin:0 auto;width:100%;display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;position:relative;z-index:1}
.pf-hi-text{animation:pfSlideUp .9s ease both}

.pf-pill-tag{display:inline-block;font-family:'DM Sans',sans-serif;font-size:.7rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,.75);background:rgba(255,255,255,.07);border:1px solid var(--bd-mid);border-radius:var(--pill);padding:6px 20px;margin-bottom:1.25rem}
.pf-name{font-family:'Orbitron',sans-serif;font-size:clamp(2rem,4.5vw,3.4rem);font-weight:900;line-height:1.1;background:linear-gradient(135deg,#fff 40%,var(--ac) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin:0 0 .75rem}
.pf-role-line{font-family:'DM Sans',sans-serif;font-size:1.1rem;color:var(--muted);min-height:1.8rem;margin-bottom:1.25rem}
.pf-tw{color:var(--txt)}
.pf-cur{color:var(--ac);animation:pfBlink .7s infinite}
@keyframes pfBlink{0%,100%{opacity:1}50%{opacity:0}}
.pf-bio{font-family:'DM Sans',sans-serif;color:var(--muted);font-size:.95rem;line-height:1.8;max-width:460px}
.pf-hero-btns{display:flex;gap:1rem;margin:1.75rem 0;flex-wrap:wrap}

.pf-socials{display:flex;gap:.75rem}
.pf-soc{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.04);border:1px solid var(--bd-mid);color:var(--muted)!important;display:flex;align-items:center;justify-content:center;transition:var(--ease)}
.pf-soc:hover{background:rgba(37,99,235,.15);border-color:var(--bd-blue);color:var(--ac)!important;transform:translateY(-3px);box-shadow:0 6px 20px rgba(37,99,235,.3)}

/* hero image */
.pf-hi-img{display:flex;align-items:center;justify-content:center;position:relative;animation:pfSlideUp .9s ease .2s both}
.pf-img-frame{position:relative;width:300px;height:300px;display:flex;align-items:center;justify-content:center}
.pf-img-frame img{width:260px;height:260px;border-radius:50%;object-fit:cover;object-position:top;border:3px solid var(--bd-blue);box-shadow:0 0 0 8px rgba(19,53,123,.15),0 0 60px rgba(37,99,235,.2);position:relative;z-index:2}
.pf-ring{position:absolute;border-radius:50%;border:1px solid rgba(37,99,235,.25)}
.pf-ring-1{width:300px;height:300px;animation:pfSpin 12s linear infinite}
.pf-ring-2{width:345px;height:345px;border-style:dashed;border-color:rgba(37,99,235,.12);animation:pfSpin 18s linear infinite reverse}
.pf-ring-3{width:390px;height:390px;border-style:dotted;border-color:rgba(19,53,123,.15);animation:pfSpin 24s linear infinite}
@keyframes pfSpin{to{transform:rotate(360deg)}}
@keyframes pfSlideUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}

/* SCROLL INDICATOR — sleek animated line */
.pf-scroll{position:absolute;bottom:2.5rem;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.6rem;z-index:10}
.pf-scroll-line{width:1px;height:56px;background:rgba(255,255,255,.1);position:relative;overflow:hidden;border-radius:1px}
.pf-scroll-dot{position:absolute;top:-14px;left:0;right:0;margin:0 auto;width:1px;height:14px;background:linear-gradient(to bottom,transparent,var(--ac));animation:pfScrollDown 1.8s cubic-bezier(.4,0,.6,1) infinite}
@keyframes pfScrollDown{0%{top:-14px;opacity:0}15%{opacity:1}85%{opacity:1}100%{top:56px;opacity:0}}
.pf-scroll-txt{font-family:'DM Sans',sans-serif;font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.3);margin:0}

/* STATS */
.pf-stats{background:linear-gradient(135deg,var(--pr) 0%,var(--ac-glow) 60%,var(--ac) 100%);padding:2.5rem 2rem;display:flex;justify-content:center;flex-wrap:wrap;position:relative;overflow:hidden}
.pf-stats::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:50px 50px}
.pf-stat{flex:1;min-width:140px;text-align:center;padding:1rem 2rem;border-right:1px solid rgba(255,255,255,.2);position:relative;z-index:1}
.pf-stat:last-child{border-right:none}
.pf-stat-v{display:block;font-family:'Orbitron',sans-serif;font-size:2.4rem;font-weight:900;color:#fff;line-height:1}
.pf-stat-l{font-size:.7rem;color:rgba(255,255,255,.65);text-transform:uppercase;letter-spacing:.12em}

/* SECTIONS */
.pf-sec{padding:6rem 2rem;background:var(--bg)}
.pf-sec-alt{padding:6rem 2rem;background:var(--dark)}
.pf-cont{max-width:1180px;margin:0 auto}
.pf-sec-hd{text-align:center;margin-bottom:4rem}
.pf-tag{display:inline-block;font-family:'DM Sans',sans-serif;font-size:.72rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,.65);background:rgba(255,255,255,.07);border:1px solid var(--bd-mid);border-radius:var(--pill);padding:6px 20px;margin-bottom:1rem}
.pf-sec-title{font-family:'Orbitron',sans-serif;font-size:clamp(1.5rem,3.5vw,2.2rem);color:#fff;font-weight:700;margin:0}
.pf-sec-title span{background:linear-gradient(135deg,var(--ac-glow),var(--ac));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}

/* BUTTONS */
.pf-btn-p{background:linear-gradient(135deg,var(--pr) 0%,var(--ac-glow) 100%);color:#fff!important;padding:.8rem 2rem;border-radius:var(--pill);font-family:'DM Sans',sans-serif;font-weight:600;font-size:.9rem;letter-spacing:.4px;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:.5rem;transition:var(--ease);box-shadow:0 4px 20px rgba(37,99,235,.4);position:relative;overflow:hidden}
.pf-btn-p::after{content:'';position:absolute;inset:0;background:rgba(255,255,255,.1);opacity:0;transition:opacity .3s}
.pf-btn-p:hover{transform:translateY(-3px);box-shadow:0 8px 30px rgba(37,99,235,.6);color:#fff!important}
.pf-btn-p:hover::after{opacity:1}
.pf-btn-o{background:rgba(255,255,255,.06);border:1px solid var(--bd-mid);color:var(--txt)!important;padding:.8rem 2rem;border-radius:var(--pill);font-family:'DM Sans',sans-serif;font-weight:600;font-size:.9rem;display:inline-flex;align-items:center;gap:.5rem;transition:var(--ease);backdrop-filter:blur(10px)}
.pf-btn-o:hover{background:rgba(255,255,255,.04);border-color:var(--ac);color:#fff!important;box-shadow:var(--sh)}
.pf-btn-wa{background:linear-gradient(135deg,#075e54 0%,#25d366 100%);color:#fff!important;padding:.8rem 2rem;border-radius:var(--pill);font-family:'DM Sans',sans-serif;font-weight:600;font-size:.9rem;display:inline-flex;align-items:center;gap:.5rem;transition:var(--ease);box-shadow:0 4px 20px rgba(37,211,102,.35);border:none}
.pf-btn-wa:hover{transform:translateY(-3px);box-shadow:0 8px 30px rgba(37,211,102,.5);color:#fff!important}
.pf-btn-full{width:100%;justify-content:center}

/* ABOUT */
.pf-ab-grid{display:grid;grid-template-columns:1fr 1.3fr;gap:4.5rem;align-items:center}
.pf-ab-imgwrap{position:relative;padding:0 1.5rem 1.5rem 0}
.pf-ab-imgwrap img{width:100%;border-radius:var(--r);display:block;box-shadow:14px 14px 0 var(--ac-glow),var(--sh-lg);border:1px solid var(--bd)}
.pf-ab-badge{position:absolute;bottom:-10px;right:-10px;background:linear-gradient(135deg,var(--pr),var(--ac-glow));color:#fff;padding:1.4rem 1.2rem;border-radius:var(--r);text-align:center;box-shadow:0 8px 24px rgba(37,99,235,.4)}
.pf-badge-n{display:block;font-family:'Orbitron',sans-serif;font-size:2rem;font-weight:900;line-height:1}
.pf-badge-t{font-family:'DM Sans',sans-serif;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;opacity:.85}
.pf-ab-text p{color:var(--muted);line-height:1.8;font-size:.95rem;margin-bottom:1rem}
.pf-ab-details{margin:1.5rem 0;display:flex;flex-direction:column;gap:.6rem}
.pf-ab-details span{color:var(--muted);font-size:.88rem;display:flex;align-items:center;gap:.65rem;padding:9px 14px;background:rgba(255,255,255,.03);border:1px solid var(--bd);border-radius:10px;transition:var(--ease)}
.pf-ab-details span:hover{background:rgba(255,255,255,.06);border-color:var(--bd-mid);color:#fff}
.pf-ab-details i{color:var(--ac);width:14px;flex-shrink:0}
.pf-ab-btns{display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem}

/* SKILLS */
.pf-sk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:2.5rem;justify-items:center}
.pf-sk-item{text-align:center}
.pf-sk-svg{width:100px;height:100px;overflow:visible;transform:rotate(-90deg)}
.pf-sk-bg{fill:none;stroke:rgba(255,255,255,.05);stroke-width:8}
.pf-sk-fill{fill:none;stroke-width:8;stroke-linecap:round;stroke-dasharray:0 327;filter:drop-shadow(0 0 5px currentColor);transition:stroke-dasharray 1.6s cubic-bezier(.4,0,.2,1)}
.pf-sk-pct{font-size:16px;font-weight:700;fill:var(--txt);transform:rotate(90deg);transform-origin:52px 52px;text-anchor:middle;font-family:'Orbitron',sans-serif}
.pf-sk-name{font-family:'DM Sans',sans-serif;font-size:.7rem;color:var(--muted);margin-top:.5rem;text-transform:uppercase;letter-spacing:.06em}

/* SERVICES */
.pf-sv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:2rem}
.pf-sv-card{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:2.5rem 2rem;position:relative;overflow:hidden;transition:var(--ease)}
.pf-sv-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--pr),var(--ac));transform:scaleX(0);transform-origin:left;transition:transform .4s}
.pf-sv-card:hover{transform:translateY(-8px);border-color:var(--bd-mid);box-shadow:0 20px 50px rgba(0,0,0,.6);background:#1c1c1c}
.pf-sv-card:hover::before{transform:scaleX(1)}
.pf-sv-ico{width:56px;height:56px;border-radius:14px;background:var(--ac-soft);display:flex;align-items:center;justify-content:center;font-size:1.35rem;color:var(--ac);margin-bottom:1.5rem;transition:var(--ease)}
.pf-sv-card:hover .pf-sv-ico{background:rgba(37,99,235,.2);transform:scale(1.05)}
.pf-sv-card h3{color:#fff;font-size:.85rem;margin:0 0 .75rem;letter-spacing:.04em}
.pf-sv-card p{color:var(--muted);font-size:.875rem;line-height:1.7;margin:0}

/* PORTFOLIO */
.pf-fil-wrap{display:flex;gap:.65rem;justify-content:center;flex-wrap:wrap;margin-bottom:3rem}
.pf-fil-btn{padding:.55rem 1.5rem;border-radius:var(--pill);border:1px solid var(--bd);background:rgba(255,255,255,.04);color:var(--muted);font-family:'DM Sans',sans-serif;font-size:.8rem;font-weight:600;letter-spacing:.04em;cursor:pointer;transition:var(--ease)}
.pf-fil-btn:hover{background:rgba(255,255,255,.08);border-color:var(--bd-mid);color:#fff}
.pf-fil-btn.on{background:linear-gradient(135deg,var(--pr),var(--ac-glow));border-color:transparent;color:#fff;box-shadow:0 4px 16px rgba(19,53,123,.5)}
.pf-pt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:2rem}
.pf-pt-card{border-radius:var(--r);overflow:hidden;background:var(--card);border:1px solid var(--bd);transition:var(--ease)}
.pf-pt-card:hover{transform:translateY(-6px);border-color:var(--bd-mid);box-shadow:0 20px 50px rgba(0,0,0,.6)}
.pf-pt-thumb{position:relative;aspect-ratio:16/10;overflow:hidden}
.pf-pt-thumb img{width:100%;height:100%;object-fit:cover;transition:.55s}
.pf-pt-card:hover .pf-pt-thumb img{transform:scale(1.07)}
.pf-pt-ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.9) 0%,rgba(0,0,0,.5) 55%,transparent 100%);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:1.5rem;gap:.75rem;opacity:0;transition:opacity .4s}
.pf-pt-card:hover .pf-pt-ov{opacity:1}
.pf-pt-ov h4{font-family:'Orbitron',sans-serif;color:#fff;margin:0;text-align:center;font-size:.82rem;letter-spacing:.04em}
.pf-pt-acts{display:flex;gap:.65rem}
.pf-pt-btn{width:40px;height:40px;border-radius:50%;border:1px solid var(--bd-str);background:rgba(255,255,255,.08);color:#fff!important;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:var(--ease);font-size:.82rem;backdrop-filter:blur(10px)}
.pf-pt-btn:hover{background:linear-gradient(135deg,var(--pr),var(--ac-glow));border-color:transparent;box-shadow:0 4px 16px rgba(19,53,123,.5)}
.pf-pt-info{padding:1.2rem}
.pf-pt-cat{font-family:'DM Sans',sans-serif;font-size:.7rem;color:var(--ac);text-transform:uppercase;letter-spacing:.1em}
.pf-pt-info h4{font-family:'Orbitron',sans-serif;color:#fff;font-size:.85rem;margin:.3rem 0 0;letter-spacing:.03em}

/* CTA */
.pf-cta{padding:6rem 2rem;text-align:center;background:linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,.6)),linear-gradient(135deg,rgba(19,53,123,.3),rgba(37,99,235,.15));border-top:1px solid var(--bd);border-bottom:1px solid var(--bd);position:relative;overflow:hidden}
.pf-cta::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);background-size:60px 60px}
.pf-cta>*{position:relative;z-index:1}
.pf-cta h2{color:#fff;font-size:clamp(1.5rem,3.5vw,2.2rem);margin:0 0 1rem}
.pf-cta p{color:var(--muted);font-size:1rem;margin:0 auto 2.5rem;max-width:520px}
.pf-cta-btns{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap}

/* CONTACT */
.pf-ct-grid{display:grid;grid-template-columns:1fr 1.6fr;gap:4rem;align-items:start}
.pf-ct-info h3{color:#fff;font-size:1.1rem;margin:0 0 1rem}
.pf-ct-info p{color:var(--muted);line-height:1.8;font-size:.93rem}
.pf-ct-dets{margin:2rem 0;display:flex;flex-direction:column;gap:1.1rem}
.pf-ct-row{display:flex;align-items:flex-start;gap:1rem}
.pf-ct-ico{width:44px;height:44px;flex-shrink:0;border-radius:12px;background:var(--ac-soft);display:flex;align-items:center;justify-content:center;color:var(--ac);font-size:.9rem}
.pf-ct-row strong{display:block;font-family:'DM Sans',sans-serif;font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:#fff}
.pf-ct-row span{font-family:'DM Sans',sans-serif;font-size:.88rem;color:var(--muted)}
.pf-ct-socs{display:flex;gap:.6rem;margin-top:1.5rem}
.pf-ct-soc{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.04);border:1px solid var(--bd-mid);color:var(--muted)!important;display:flex;align-items:center;justify-content:center;transition:var(--ease)}
.pf-ct-soc:hover{background:rgba(37,99,235,.15);border-color:var(--bd-blue);color:var(--ac)!important;transform:translateY(-2px)}
.pf-ct-form{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:2.5rem}
.pf-f-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.pf-f-grp{margin-bottom:1.25rem}
.pf-f-grp input,.pf-f-grp textarea{width:100%;padding:.85rem 1.2rem;background:#111;border:1px solid var(--bd);border-radius:10px;color:var(--txt);font-family:'DM Sans',sans-serif;font-size:.88rem;outline:none;transition:var(--ease)}
.pf-f-grp input:focus,.pf-f-grp textarea:focus{background:#1a1a1a;border-color:var(--bd-mid);box-shadow:0 0 0 3px rgba(255,255,255,.06);color:#fff}
.pf-f-grp input::placeholder,.pf-f-grp textarea::placeholder{color:var(--faint)}
.pf-f-grp textarea{resize:vertical;min-height:120px}

/* FOOTER */
.pf-footer{background:#0d0d0d;border-top:1px solid var(--bd);padding:3rem 2rem 2rem}
.pf-ft-top{max-width:1180px;margin:0 auto 2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1.5rem}
.pf-ft-name{color:#fff;font-size:.9rem;margin:0;letter-spacing:.06em}
.pf-ft-sub{font-family:'DM Sans',sans-serif;font-size:.8rem;color:var(--muted);margin:.25rem 0 0}
.pf-ft-back{font-family:'DM Sans',sans-serif;border:1px solid var(--bd-mid);background:rgba(255,255,255,.04);color:var(--txt)!important;padding:.55rem 1.4rem;border-radius:var(--pill);font-size:.82rem;display:flex;align-items:center;gap:.5rem;transition:var(--ease)}
.pf-ft-back:hover{background:rgba(255,255,255,.06);border-color:var(--ac);color:#fff!important;box-shadow:var(--sh)}
.pf-ft-bot{max-width:1180px;margin:0 auto;border-top:1px solid var(--bd);padding-top:1.5rem;text-align:center}
.pf-ft-bot p{font-family:'DM Sans',sans-serif;font-size:.82rem;color:var(--faint);margin:0}
.pf-ft-bot a{color:rgba(255,255,255,.6)!important;font-weight:600}
.pf-ft-bot a:hover{color:#fff!important}

/* LIGHTBOX */
.pf-lb{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;padding:2rem;animation:pfFadeIn .3s ease;cursor:pointer}
.pf-lb-inner{position:relative;max-width:920px;max-height:85vh;cursor:default}
.pf-lb-inner img{max-width:100%;max-height:85vh;border-radius:var(--r);object-fit:contain;display:block;border:1px solid var(--bd)}
.pf-lb-close{position:absolute;top:-12px;right:-12px;width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--pr),var(--ac-glow));color:#fff;border:none;cursor:pointer;font-size:.85rem;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(19,53,123,.5)}
@keyframes pfFadeIn{from{opacity:0}to{opacity:1}}

/* RESPONSIVE */
@media(max-width:900px){
  .pf-hero-inner{grid-template-columns:1fr;text-align:center}
  .pf-hi-img{order:-1}
  .pf-bio{max-width:100%}
  .pf-hero-btns,.pf-socials{justify-content:center}
  .pf-ab-grid{grid-template-columns:1fr}
  .pf-ct-grid{grid-template-columns:1fr}
  /* hide scroll indicator — no room on mobile */
  .pf-scroll{display:none}
  /* hero padding so content isn't clipped at bottom */
  .pf-hero{padding-bottom:3rem}
  /* social icons: centre + breathing room from edges */
  .pf-socials{padding:0 1rem;justify-content:center;flex-wrap:wrap;gap:1rem}
}
/* HAMBURGER BUTTON */
.pf-burger{
  display:none;flex-direction:column;justify-content:center;align-items:center;
  gap:5px;width:38px;height:38px;padding:0;
  background:rgba(255,255,255,.06);border:1px solid var(--bd-mid);
  border-radius:8px;cursor:pointer;transition:var(--ease);flex-shrink:0;
}
.pf-burger:hover{background:rgba(37,99,235,.15);border-color:var(--bd-blue)}
.pf-burger span{
  display:block;width:18px;height:1.5px;
  background:var(--txt);border-radius:2px;
  transition:transform .3s ease, opacity .3s ease;
  transform-origin:center;
}
.pf-burger.is-open span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}
.pf-burger.is-open span:nth-child(2){opacity:0;transform:scaleX(0)}
.pf-burger.is-open span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}

/* MOBILE DRAWER */
.pf-drawer{
  display:none;
  flex-direction:column;
  background:rgba(8,8,8,.97);
  backdrop-filter:blur(20px);
  border-top:1px solid var(--bd);
  border-bottom:1px solid var(--bd);
  max-height:0;overflow:hidden;
  transition:max-height .4s cubic-bezier(.4,0,.2,1);
}
.pf-drawer.open{max-height:400px}
.pf-drawer-link{
  font-family:'DM Sans',sans-serif;
  font-size:.85rem;font-weight:500;letter-spacing:.08em;text-transform:uppercase;
  color:rgba(255,255,255,.7)!important;
  padding:1rem 2rem;
  border-bottom:1px solid var(--bd);
  transition:var(--ease);display:block;
}
.pf-drawer-link:last-child{border-bottom:none}
.pf-drawer-link:hover{color:var(--ac)!important;background:rgba(37,99,235,.08);padding-left:2.5rem}

@media(max-width:768px){
  .pf-nav-links{display:none}
  .pf-burger{display:flex}
  .pf-drawer{display:flex}
}

@media(max-width:600px){
  .pf-img-frame img{width:180px;height:180px}
  .pf-ring-1{width:200px;height:200px}.pf-ring-2{width:230px;height:230px}.pf-ring-3{width:260px;height:260px}
  .pf-stats{flex-direction:column;align-items:center}
  .pf-stat{border-right:none;border-bottom:1px solid rgba(255,255,255,.15);width:100%}
  .pf-stat:last-child{border-bottom:none}
  .pf-f-row{grid-template-columns:1fr}
  .pf-img-frame{width:220px;height:220px}
}
`

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter,   setFilter]   = useState('all')
  const [roleIdx,  setRoleIdx]  = useState(0)
  const [typed,    setTyped]    = useState('')
  const [deleting, setDeleting] = useState(false)
  const [skillsOn, setSkillsOn] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const skillRef = useRef(null)

  // Web3Forms Form Submission Flow State Definitions
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState(null) // 'success' | 'error' | null

  // Handling input field changes dynamically
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Submission handler pushing form state payload to Web3Forms API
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

  useEffect(() => {
    const role = ROLES[roleIdx]
    let t
    if (!deleting) {
      if (typed.length < role.length) t = setTimeout(() => setTyped(role.slice(0, typed.length + 1)), 95)
      else t = setTimeout(() => setDeleting(true), 2200)
    } else {
      if (typed.length > 0) t = setTimeout(() => setTyped(typed.slice(0, -1)), 48)
      else { setDeleting(false); setRoleIdx(i => (i + 1) % ROLES.length) }
    }
    return () => clearTimeout(t)
  }, [typed, deleting, roleIdx])

  useEffect(() => {
    const el = skillRef.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillsOn(true) }, { threshold: 0.25 })
    obs.observe(el); return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.pfr')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach(el => obs.observe(el)); return () => obs.disconnect()
  }, [filter])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const shown = filter === 'all' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter(p => p.category === filter)

  return (
    <div className="pf-wrap">
      <style>{CSS}</style>

      <nav className="pf-nav">
        <div className="pf-nav-inner">
          <Link to="/" className="pf-logo">
            <i className="fas fa-arrow-left" style={{ fontSize:'.8rem' }} />
            Resourcexity
          </Link>

          {/* Desktop links */}
          <div className="pf-nav-links">
            <a href="#pf-about">About</a>
            <a href="#pf-skills">Skills</a>
            <a href="#pf-services">Services</a>
            <a href="#pf-portfolio">Portfolio</a>
            <a href="#pf-contact">Contact</a>
          </div>

          {/* Hamburger — mobile only */}
          <button
            className={`pf-burger${menuOpen ? ' is-open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span/><span/><span/>
          </button>
        </div>

        {/* Mobile drawer */}
        <div className={`pf-drawer${menuOpen ? ' open' : ''}`}>
          {[['#pf-about','About'],['#pf-skills','Skills'],['#pf-services','Services'],['#pf-portfolio','Portfolio'],['#pf-contact','Contact']].map(([href, label]) => (
            <a key={href} href={href} className="pf-drawer-link" onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section className="pf-hero">
        <div className="pf-hero-inner">
          <div className="pf-hi-text">
            <span className="pf-pill-tag">Portfolio</span>
            <h1 className="pf-name">Igho-Iggue<br />Iruesiri</h1>
            <p className="pf-role-line">
              <span className="pf-tw">{typed}</span>
              <span className="pf-cur">|</span>
            </p>
            <p className="pf-bio">
              Certified IT professional · MSc Software Engineering · 4+ years building bespoke
              digital products across full-stack development, API design, data analysis &amp; graphic design.
            </p>
            <div className="pf-hero-btns">
              <a href="#pf-portfolio" className="pf-btn-p">View My Work</a>
              <a href="#pf-contact"   className="pf-btn-o">Hire Me</a>
            </div>
            <div className="pf-socials">
              <a href="https://twitter.com/iruesiri154"                           target="_blank" rel="noreferrer" className="pf-soc"><i className="fab fa-twitter"/></a>
              <a href="https://github.com/ighoiggueiruesiri "                                target="_blank" rel="noreferrer" className="pf-soc"><i className="fab fa-github"/></a>
              <a href="https://ng.linkedin.com/in/iruesiri-igho-iggue-a26621193" target="_blank" rel="noreferrer" className="pf-soc"><i className="fab fa-linkedin"/></a>
              <a href="https://wa.me/2348037654168"                               target="_blank" rel="noreferrer" className="pf-soc"><i className="fab fa-whatsapp"/></a>
            </div>
          </div>
          <div className="pf-hi-img">
            <div className="pf-img-frame">
              <div className="pf-ring pf-ring-1"/>
              <div className="pf-ring pf-ring-2"/>
              <div className="pf-ring pf-ring-3"/>
              <img src="assets/img/about-img3.jpg" alt="Igho-Iggue Iruesiri"/>
            </div>
          </div>
        </div>

        <div className="pf-scroll">
          <div className="pf-scroll-line"><div className="pf-scroll-dot"/></div>
          <p className="pf-scroll-txt">Scroll</p>
        </div>
      </section>

      <div className="pf-stats pfr">
        {[['6+','Years Experience'],['20+','Projects Completed'],['15+','Happy Clients'],['11','Technologies']].map(([v,l]) => (
          <div key={l} className="pf-stat">
            <span className="pf-stat-v">{v}</span>
            <span className="pf-stat-l">{l}</span>
          </div>
        ))}
      </div>

      <section className="pf-sec" id="pf-about">
        <div className="pf-cont">
          <div className="pf-ab-grid">
            <div className="pf-ab-imgwrap pfr">
              <img src="assets/img/p2.jpg" alt="About"/>
              <div className="pf-ab-badge">
                <span className="pf-badge-n">6+</span>
                <span className="pf-badge-t">Years of Excellence</span>
              </div>
            </div>
            <div className="pf-ab-text pfr d1">
              <span className="pf-tag">Learn About Me</span>
              <h2 className="pf-sec-title" style={{ marginBottom:'1.25rem' }}>Crafting Digital <span>Experiences</span></h2>
              <p>Certified IT professional with a Master's Degree in Software Engineering and a Postgraduate Diploma in Computer Science, backed by 4+ years of hands-on experience in full-stack web development, API development, data analysis, and graphic design.</p>
              <p>I transform ideas into clean code and stunning visuals — from bespoke web apps to graphical branding that helps brands stand out and connect with their audience online.</p>
              <div className="pf-ab-details">
                <span><i className="fas fa-map-marker-alt"/>Lagos State, Nigeria</span>
                <span><i className="fas fa-phone"/>+234 (0) 8037 6541 68</span>
                <span><i className="fas fa-envelope"/>ighoiggueiruesiri@gmail.com</span>
                <span><i className="fas fa-graduation-cap"/>MSc Software Engineering</span>
              </div>
              <div className="pf-ab-btns">
                <a href="#pf-contact" className="pf-btn-p">Let's Talk</a>
                <a href="https://wa.me/2348037654168" className="pf-btn-wa" target="_blank" rel="noreferrer"><i className="fab fa-whatsapp"/>WhatsApp Me</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pf-sec-alt" id="pf-skills" ref={skillRef}>
        <div className="pf-cont">
          <div className="pf-sec-hd pfr">
            <span className="pf-tag">What I Know</span>
            <h2 className="pf-sec-title">Technical <span>Skills</span></h2>
          </div>
          <div className="pf-sk-grid pfr d1">
            {SKILLS.map(s => {
              const dash = skillsOn ? (s.pct / 100) * C : 0
              return (
                <div key={s.name} className="pf-sk-item">
                  <svg viewBox="0 0 104 104" className="pf-sk-svg">
                    <circle cx="52" cy="52" r="52" className="pf-sk-bg"/>
                    <circle cx="52" cy="52" r="52" className="pf-sk-fill" style={{ stroke:s.color, strokeDasharray:`${dash} ${C}` }}/>
                    <text x="52" y="57" className="pf-sk-pct">{skillsOn ? `${s.pct}%` : '0%'}</text>
                  </svg>
                  <p className="pf-sk-name">{s.name}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pf-sec" id="pf-services">
        <div className="pf-cont">
          <div className="pf-sec-hd pfr">
            <span className="pf-tag">What I Do</span>
            <h2 className="pf-sec-title">Quality <span>Services</span></h2>
          </div>
          <div className="pf-sv-grid">
            {SERVICES.map((s,i) => (
              <div key={s.title} className={`pf-sv-card pfr${i%2===1?' d1':''}`}>
                <div className="pf-sv-ico"><i className={s.icon}/></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-sec-alt" id="pf-portfolio">
        <div className="pf-cont">
          <div className="pf-sec-hd pfr">
            <span className="pf-tag">My Work</span>
            <h2 className="pf-sec-title">Excellent <span>Portfolio</span></h2>
          </div>
          <div className="pf-fil-wrap pfr">
            {[['all','All'],['web','Web Design'],['graphic','Graphic Design'],['data','Data Analysis']].map(([val,label]) => (
              <button key={val} className={`pf-fil-btn${filter===val?' on':''}`} onClick={() => setFilter(val)}>{label}</button>
            ))}
          </div>
          <div className="pf-pt-grid">
            {shown.map(item => (
              <div key={item.id} className="pf-pt-card pfr">
                <div className="pf-pt-thumb">
                  <img src={item.img} alt={item.title} loading="lazy"/>
                  <div className="pf-pt-ov">
                    <div className="pf-pt-acts">
                      <button className="pf-pt-btn" onClick={() => setLightbox(item.img)}><i className="fas fa-expand"/></button>
                      {item.link && <a className="pf-pt-btn" href={item.link} target="_blank" rel="noreferrer"><i className="fas fa-external-link-alt"/></a>}
                    </div>
                    <h4>{item.title}</h4>
                  </div>
                </div>
                <div className="pf-pt-info">
                  <span className="pf-pt-cat">{item.category==='web'?'Web Design':item.category==='graphic'?'Graphic Design':'Data Analysis'}</span>
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-cta pfr">
        <h2>Ready to Work Together?</h2>
        <p>Let's take your business to the next level. Get a tailored quote based on your project scope.</p>
        <div className="pf-cta-btns">
          <a href="#pf-contact" className="pf-btn-p">Start a Project</a>
          <a href="tel:+2348037654168" className="pf-btn-o"><i className="fas fa-phone"/>Call Now</a>
        </div>
      </section>

      <section className="pf-sec" id="pf-contact">
        <div className="pf-cont">
          <div className="pf-sec-hd pfr">
            <span className="pf-tag">Get In Touch</span>
            <h2 className="pf-sec-title">Contact <span>Me</span></h2>
          </div>
          <div className="pf-ct-grid pfr">
            <div className="pf-ct-info">
              <h3>Let's Build Something Great</h3>
              <p>Fill out the form and I'll get back to you as soon as possible. Whether you need a new website, a brand identity, or data insights — I'm here to help.</p>
              <div className="pf-ct-dets">
                <div className="pf-ct-row"><div className="pf-ct-ico"><i className="fas fa-map-marker-alt"/></div><div><strong>Location</strong><span>Lagos State, Nigeria</span></div></div>
                <div className="pf-ct-row"><div className="pf-ct-ico"><i className="fas fa-phone"/></div><div><strong>Phone</strong><span>+234 (0) 8037 6541 68</span></div></div>
                <div className="pf-ct-row"><div className="pf-ct-ico"><i className="fas fa-envelope"/></div><div><strong>Email</strong><span>ighoiggueiruesiri@gmail.com</span></div></div>
              </div>
              <div className="pf-ct-socs">
                <a href="https://twitter.com/iruesiri154"                           target="_blank" rel="noreferrer" className="pf-ct-soc"><i className="fab fa-twitter"/></a>
                <a href="https://github.com/ighoiggueiruesiri"                                target="_blank" rel="noreferrer" className="pf-ct-soc"><i className="fab fa-github"/></a>
                <a href="https://ng.linkedin.com/in/iruesiri-igho-iggue-a26621193" target="_blank" rel="noreferrer" className="pf-ct-soc"><i className="fab fa-linkedin"/></a>
                <a href="https://wa.me/2348037654168"                               target="_blank" rel="noreferrer" className="pf-ct-soc"><i className="fab fa-whatsapp"/></a>
              </div>
            </div>

            {/*
            <form className="pf-ct-form" onSubmit={e => e.preventDefault()}>
              <div className="pf-f-row">
                <div className="pf-f-grp"><input type="text"  placeholder="Your Name"  required/></div>
                <div className="pf-f-grp"><input type="email" placeholder="Your Email" required/></div>
              </div>
              <div className="pf-f-grp"><input type="text" placeholder="Subject"/></div>
              <div className="pf-f-grp"><textarea rows="5" placeholder="Your Message" required/></div>
              <button type="submit" className="pf-btn-p pf-btn-full"><i className="fas fa-paper-plane"/>Send Message</button>
            </form>
            */}

            {/* Integrated Submission Flow into Portfolio Contact Form */}
            <form className="pf-ct-form" onSubmit={handleSubmit}>
              <div className="pf-f-row">
                <div className="pf-f-grp">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="pf-f-grp">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="pf-f-grp">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="pf-f-grp">
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="pf-btn-p pf-btn-full">
                <i className="fas fa-paper-plane"/>Send Message
              </button>

              {/* Submission Status Response Boxes */}
              {status === 'success' && (
                <div
                  style={{
                    marginTop: '1.25rem',
                    padding: '12px',
                    background: 'rgba(37,211,102,0.1)',
                    border: '1px solid rgba(37,211,102,0.3)',
                    color: '#25d366',
                    borderRadius: '10px',
                    fontSize: '0.88rem'
                  }}
                >
                  <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div
                  style={{
                    marginTop: '1.25rem',
                    padding: '12px',
                    background: 'rgba(239,68,68,0.1)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    color: '#f87171',
                    borderRadius: '10px',
                    fontSize: '0.88rem'
                  }}
                >
                  <i className="fas fa-exclamation-circle" style={{ marginRight: '8px' }}></i>
                  Something went wrong. Please try again or email us directly.
                </div>
              )}
            </form>

          </div>
        </div>
      </section>

      <footer className="pf-footer">
        <div className="pf-ft-top">
          <div>
            <h3 className="pf-ft-name">Igho-Iggue Iruesiri</h3>
            <p className="pf-ft-sub">Full Stack Developer · Graphic Designer · Data Analyst</p>
          </div>
          <Link to="/" className="pf-ft-back"><i className="fas fa-home"/>Back to Resourcexity</Link>
        </div>
        <div className="pf-ft-bot">
          <p>&copy; {new Date().getFullYear()} All rights reserved · <a href="https://resourcexity.com">Resourcexity</a></p>
        </div>
      </footer>

      {lightbox && (
        <div className="pf-lb" onClick={() => setLightbox(null)}>
          <div className="pf-lb-inner" onClick={e => e.stopPropagation()}>
            <button className="pf-lb-close" onClick={() => setLightbox(null)}>&#x2715;</button>
            <img src={lightbox} alt="Portfolio preview"/>
          </div>
        </div>
      )}
    </div>
  )
}