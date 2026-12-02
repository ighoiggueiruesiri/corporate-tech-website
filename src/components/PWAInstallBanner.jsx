import { usePWAInstall } from "../hooks/usePWAInstall"

const S = {
  banner: {
    position: 'fixed',
    bottom: '1.25rem',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 9999,
    width: 'calc(100% - 2rem)',
    maxWidth: '480px',
    background: 'linear-gradient(135deg, #111111 0%, #1a1a1a 100%)',
    border: '1px solid rgba(37,99,235,0.35)',
    borderRadius: '16px',
    boxShadow: '0 8px 40px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)',
    padding: '1rem 1.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    backdropFilter: 'blur(20px)',
    animation: 'pwaSlideUp 0.4s cubic-bezier(0.4,0,0.2,1)',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    minWidth: 0,
  },
  iconWrap: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #13357B, #2563eb)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 4px 12px rgba(37,99,235,0.4)',
  },
  texts: { minWidth: 0 },
  title: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#ffffff',
    letterSpacing: '0.05em',
    margin: 0,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  sub: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.75rem',
    color: '#909090',
    margin: '2px 0 0',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    flexShrink: 0,
  },
  installBtn: {
    background: 'linear-gradient(135deg, #13357B, #2563eb)',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    padding: '0.5rem 1.1rem',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(37,99,235,0.45)',
    whiteSpace: 'nowrap',
    transition: 'all 0.25s ease',
  },
  closeBtn: {
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: '50%',
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: '#909090',
    flexShrink: 0,
    transition: 'all 0.25s ease',
    fontSize: '0.75rem',
  },
  // iOS card
  iosCard: {
    position: 'fixed',
    bottom: '1.25rem',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 9999,
    width: 'calc(100% - 2rem)',
    maxWidth: '420px',
    background: 'linear-gradient(135deg, #111111, #1a1a1a)',
    border: '1px solid rgba(37,99,235,0.35)',
    borderRadius: '16px',
    boxShadow: '0 8px 40px rgba(0,0,0,0.7)',
    padding: '1.25rem',
    backdropFilter: 'blur(20px)',
    animation: 'pwaSlideUp 0.4s cubic-bezier(0.4,0,0.2,1)',
  },
  iosHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '0.75rem',
  },
  iosTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#ffffff',
    letterSpacing: '0.04em',
    margin: 0,
  },
  iosDivider: {
    height: '1px',
    background: 'rgba(255,255,255,0.07)',
    margin: '0.75rem 0',
  },
  iosBody: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.83rem',
    color: '#909090',
    lineHeight: 1.65,
    margin: 0,
  },
  iosHighlight: {
    color: '#e8e8e8',
    fontWeight: 600,
  },
  shareIcon: {
    display: 'inline-block',
    width: '18px',
    height: '18px',
    verticalAlign: 'middle',
    marginBottom: '2px',
    color: '#3b82f6',
  },
}

const keyframes = `
@keyframes pwaSlideUp {
  from { opacity: 0; transform: translateX(-50%) translateY(20px); }
  to   { opacity: 1; transform: translateX(-50%) translateY(0); }
}
`

export default function PWAInstallBanner() {
  const { isInstallable, promptInstall, showIOSGuide, dismissIOSGuide, dismissInstall } = usePWAInstall()

  if (!isInstallable && !showIOSGuide) return null

  return (
    <>
      {/* ✅ FIX (hydration + broken CSS): React escapes text children on the server, so quotes/&lt;/&gt; in <style> text became &#x27; etc.
                Browsers do not decode entities inside <style>, so server text != client text (React errors #418/#423/#425). dangerouslySetInnerHTML keeps the CSS exact. */}
            <style dangerouslySetInnerHTML={{ __html: keyframes }} />

      {/* ── Android / Chrome native prompt ── */}
      {isInstallable && (
        <div style={S.banner} role="region" aria-label="Install app">
          <div style={S.left}>
            <div style={S.iconWrap}>
              {/* Simple R logo in SVG */}
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <text x="3" y="17" fontFamily="Orbitron,sans-serif" fontSize="14" fontWeight="900" fill="#fff">R</text>
              </svg>
            </div>
            <div style={S.texts}>
              <p style={S.title}>Resourcexity</p>
              <p style={S.sub}>Install for quick access</p>
            </div>
          </div>

          <div style={S.actions}>
            <button
              style={S.installBtn}
              onClick={promptInstall}
              onMouseOver={e => e.currentTarget.style.opacity = '0.88'}
              onMouseOut={e  => e.currentTarget.style.opacity = '1'}
            >
              Install
            </button>
            <button
              style={S.closeBtn}
              onClick={dismissInstall}
              aria-label="Dismiss"
              onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff' }}
              onMouseOut={e  => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#909090' }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ── iOS manual guide ── */}
      {showIOSGuide && (
        <div style={S.iosCard} role="region" aria-label="Install app">
          <div style={S.iosHeader}>
            <p style={S.iosTitle}>Install Resourcexity</p>
            <button
              style={S.closeBtn}
              onClick={dismissIOSGuide}
              aria-label="Dismiss"
              onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff' }}
              onMouseOut={e  => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#909090' }}
            >
              ✕
            </button>
          </div>

          <div style={S.iosDivider} />

          <p style={S.iosBody}>
            Tap the{' '}
            {/* Share icon inline SVG */}
            <svg style={S.shareIcon} viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
              <polyline points="16 6 12 2 8 6"/>
              <line x1="12" y1="2" x2="12" y2="15"/>
            </svg>{' '}
            <span style={S.iosHighlight}>Share</span> button at the bottom of Safari,
            then tap <span style={S.iosHighlight}>"Add to Home Screen"</span> to install the app.
          </p>
        </div>
      )}
    </>
  )
}