import { renderToString, renderToStaticMarkup } from 'react-dom/server'
import AppShell from './AppShell.jsx'
import { SeoTags } from './components/Seo.jsx'
import { pages } from './routes.js'

// ✅ NEW: server-side entry used by scripts/prerender.mjs at build time only.
export function render(name) {
  const page = pages.find((p) => p.name === name)
  globalThis.__rxSeo = null
  const html = renderToString(<AppShell Component={page.Component} />)
  const head = renderToStaticMarkup(<SeoTags {...globalThis.__rxSeo} />)
  return { html, head, file: page.file }
}
export const pageNames = pages.map((p) => p.name)
