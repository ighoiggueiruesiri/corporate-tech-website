import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ FIX: vite-plugin-pwa and vite-react-ssg removed. Prerendering + the service worker
// are now done by scripts/prerender.mjs (see "build" in package.json).
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: { port: 3000 },
  // the server bundle needs no copy of /public (images, videos...)
  build: { copyPublicDir: !isSsrBuild }
}))
