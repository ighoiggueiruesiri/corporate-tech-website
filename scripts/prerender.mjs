// ✅ NEW: runs after the client + server builds.
//   1. renders every page to static HTML (same result vite-react-ssg produced)
//   2. generates the service worker (same settings the old vite-plugin-pwa config had)
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { generateSW } from 'workbox-build'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr/entry-server.js')
const { render, pageNames } = await import(pathToFileURL(ssr).href)

// The client build produced a shell index.html (empty #root). Use it as the template.
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html template markers missing (<!--app-head--> / <div id="root"></div>)')
}

for (const name of pageNames) {
  const { html, head, file } = render(name)
  const out = template
    .replace('<!--app-head-->', () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${name}">${html}</div>`)
  fs.writeFileSync(path.join(dist, file), out)
  console.log(`prerendered ${file}  (${(out.length / 1024).toFixed(1)} KiB)`)
}
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })

// ---- service worker --------------------------------------------------------
const { count, size } = await generateSW({
  globDirectory: dist,
  globPatterns: ['**/*.{html,js,css,webmanifest}', 'icons/*.png'],
  globIgnores: ['sw.js', 'workbox-*.js'],
  swDest: path.join(dist, 'sw.js'),
  skipWaiting: true,
  clientsClaim: true,
  cleanupOutdatedCaches: true,
  // Unknown URLs fall back to the 404 page, not the home page
  navigateFallback: '/404.html',
  // real files must never be replaced by the 404 page
  navigateFallbackDenylist: [
    /^\/sitemap\.xml$/, /^\/robots\.txt$/, /^\/manifest\.webmanifest$/, /^\/sw\.js$/,
    /\.(?:png|jpe?g|webp|svg|ico|mp4|xml|txt|json)$/i
  ],
  // makes the site look right offline (fonts, icon CSS, images are cached as you browse)
  runtimeCaching: [
    {
      urlPattern: ({ url }) =>
        /(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|use\.fontawesome\.com)$/.test(url.hostname),
      handler: 'StaleWhileRevalidate',
      options: { cacheName: 'rx-cdn', expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 } }
    },
    {
      urlPattern: ({ request, url }) => request.destination === 'image' && url.origin === self.location.origin,
      handler: 'CacheFirst',
      options: { cacheName: 'rx-images', expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 } }
    }
  ]
})
console.log(`service worker: precaching ${count} files (${(size / 1024).toFixed(0)} KiB)`)
