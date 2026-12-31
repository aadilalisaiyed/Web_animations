import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

// Keep the repository root usable as a static site. Vite starts from the source
// template instead of reprocessing the production bundle referenced by index.html.
const template = new URL('./src/index.html', import.meta.url)
export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'lab-entry-template',
      transformIndexHtml: {
        order: 'pre',
        handler: (html, ctx) =>
          ctx.path === '/index.html' ? readFileSync(template, 'utf8') : html,
      },
    },
  ],
  server: { host: '127.0.0.1', port: 5318 },
})
