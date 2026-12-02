import { useState, useEffect } from 'react'

const DISMISS_KEY = 'rxty-pwa-dismissed'
const DISMISS_DAYS = 7

// ✅ FIX: dismissal used to last only one session (sessionStorage), so the banner
// came back on every visit. Now it stays hidden for 7 days. Wrapped in try/catch
// because storage can be blocked (private mode, strict browsers).
function isDismissed() {
  try {
    const t = Number(localStorage.getItem(DISMISS_KEY))
    return t && Date.now() - t < DISMISS_DAYS * 86400000
  } catch { return false }
}
function rememberDismiss() {
  try { localStorage.setItem(DISMISS_KEY, String(Date.now())) } catch { /* ignore */ }
}

// ✅ FIX: old check matched any iPhone/iPad UA, including Chrome/Firefox/in-app
// browsers (where "tap Share at the bottom of Safari" is wrong) and it MISSED
// iPads (they report as "Macintosh"). Now: real iOS Safari only.
function isIOSSafari() {
  const ua = navigator.userAgent
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  const isIOS = /iphone|ipad|ipod/i.test(ua) || iPadOS
  const otherBrowser = /crios|fxios|edgios|opios|gsa|fban|fbav|instagram|line\//i.test(ua)
  return isIOS && !otherBrowser
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstallable,  setIsInstallable]  = useState(false)
  const [showIOSGuide,   setShowIOSGuide]   = useState(false)

  useEffect(() => {
    if (isDismissed()) return

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    if (isStandalone) return

    if (isIOSSafari()) {
      const t = setTimeout(() => setShowIOSGuide(true), 3000)
      return () => clearTimeout(t)
    }

    // ✅ FIX: pick up a prompt that fired BEFORE hydration (captured by the
    // inline script in index.html), then keep listening for later ones.
    const adopt = (e) => { setDeferredPrompt(e); setIsInstallable(true) }
    if (window.__rxInstallPrompt) adopt(window.__rxInstallPrompt)

    const onReady = () => window.__rxInstallPrompt && adopt(window.__rxInstallPrompt)
    const onInstalled = () => {
      window.__rxInstallPrompt = null
      setIsInstallable(false)
      setDeferredPrompt(null)
    }

    window.addEventListener('rx-install-ready', onReady)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('rx-install-ready', onReady)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const promptInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    // A prompt can only be used once, so clear it either way
    window.__rxInstallPrompt = null
    setDeferredPrompt(null)
    setIsInstallable(false)
    if (outcome !== 'accepted') rememberDismiss()
  }

  const dismissInstall = () => {
    rememberDismiss()
    setIsInstallable(false)
    setDeferredPrompt(null)
  }

  const dismissIOSGuide = () => {
    rememberDismiss()
    setShowIOSGuide(false)
  }

  return { isInstallable, promptInstall, showIOSGuide, dismissIOSGuide, dismissInstall }
}
