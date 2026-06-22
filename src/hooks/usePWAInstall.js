import { useState, useEffect } from 'react'

const DISMISS_KEY = 'rxty-pwa-dismissed'

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstallable,  setIsInstallable]  = useState(false)
  const [showIOSGuide,   setShowIOSGuide]   = useState(false)

  useEffect(() => {
    // Don't show again if user already dismissed this session
    if (sessionStorage.getItem(DISMISS_KEY)) return

    // If already running as installed PWA, do nothing
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    if (isStandalone) return

    // iOS — no beforeinstallprompt, show manual guide instead
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent)
    if (isIOS) {
      // Small delay so the page renders first
      const t = setTimeout(() => setShowIOSGuide(true), 3000)
      return () => clearTimeout(t)
    }

    // Android / Chrome / Edge — capture the native prompt
    const onBeforeInstall = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsInstallable(true)
    }

    const onInstalled = () => {
      setIsInstallable(false)
      setDeferredPrompt(null)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  /** Trigger the native install prompt */
  const promptInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      setIsInstallable(false)
      setDeferredPrompt(null)
    }
  }

  /** Dismiss the Android banner for this session */
  const dismissInstall = () => {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setIsInstallable(false)
    setDeferredPrompt(null)
  }

  /** Dismiss the iOS guide for this session */
  const dismissIOSGuide = () => {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setShowIOSGuide(false)
  }

  return { isInstallable, promptInstall, showIOSGuide, dismissIOSGuide, dismissInstall }
}