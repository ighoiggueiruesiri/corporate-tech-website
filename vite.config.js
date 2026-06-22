/*
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
*/

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true    
      },
      manifest: {
        name: 'Resourcexity | Future Tech Solutions',
        short_name: 'Resourcexity',
        description: 'Custom web and software development, branding, and tech solutions',
        start_url: '/',          
        scope: '/', 
        theme_color: '#06091a',
        background_color: '#080808',
        display: 'standalone',
        icons: [
          {
            src: '/assets/img/logo192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/assets/img/logo512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/assets/img/logo512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
        
        screenshots: [
          {
            src: '/assets/img/screenshot-desktop.png', 
            sizes: '1353x618',
            type: 'image/png',
            form_factor: 'wide',
            label: 'Resourcexity Desktop View'
          },
          {
            src: '/assets/img/screenshot-mobile.png', 
            sizes: '390x844',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'Resourcexity Mobile View'
          }
        ]
      }
    })
  ],
  server: {
    port: 3000
  }
})
