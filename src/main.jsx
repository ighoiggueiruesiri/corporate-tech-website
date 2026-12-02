import { createRoot, hydrateRoot } from 'react-dom/client'
import AppShell from './AppShell.jsx'
import { byName, byPath } from './routes.js'
import './index.css'
import './polish.css'

// ✅ FIX: replaces ViteReactSSG + the router. The prerendered HTML says which page it is
// (data-page="..."); that also works for unknown URLs where the host serves 404.html.
const root = document.getElementById('root')
const page = byName[root.dataset.page] || byPath(window.location.pathname)
const app = <AppShell Component={page.Component} />

if (root.hasChildNodes()) hydrateRoot(root, app) // prerendered page
else createRoot(root).render(app)                // npm run dev (nothing prerendered)

// ✅ FIX: service worker registration (was done by vite-plugin-pwa; now explicit).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const hadController = !!navigator.serviceWorker.controller
    navigator.serviceWorker.register('/sw.js').catch(() => {})
    // a new version took over -> reload once so users never run old HTML with new files
    let reloaded = false
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !reloaded) { reloaded = true; window.location.reload() }
    })
  })
}
