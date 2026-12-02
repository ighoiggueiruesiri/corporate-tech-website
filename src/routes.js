import Home from './pages/Home.jsx'
import Pricing from './pages/Pricing.jsx'
import Portfolio from './pages/Portfolio.jsx'
import NotFound from './pages/NotFound.jsx'

// ✅ NEW: replaces App.jsx + the router library. One entry per prerendered page.
// `file` is the HTML file written to dist/ (flat style: /pricing -> pricing.html).
export const pages = [
  { name: 'home',      path: '/',          file: 'index.html',     Component: Home },
  { name: 'pricing',   path: '/pricing',   file: 'pricing.html',   Component: Pricing },
  { name: 'portfolio', path: '/portfolio', file: 'portfolio.html', Component: Portfolio },
  { name: 'notfound',  path: '/404',       file: '404.html',       Component: NotFound }
]

export const byName = Object.fromEntries(pages.map((p) => [p.name, p]))

/** Used only when there is no prerendered HTML (npm run dev). Unknown URL -> 404 page. */
export function byPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return pages.find((p) => p.path === clean) || byName.notfound
}
