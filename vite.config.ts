import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { headersFile, securityHeaders } from './security-headers.ts'

/** Writes dist/_headers so Cloudflare Pages serves the same headers as `npm run preview`. */
const cloudflareHeaders = (): Plugin => ({
  name: 'cloudflare-headers',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: '_headers', source: headersFile() })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflareHeaders()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  // Two pages: the site, and 404.html (Cloudflare Pages serves it, with a 404 status, for unknown paths).
  build: {
    rolldownOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        notFound: path.resolve(import.meta.dirname, '404.html'),
      },
    },
  },
  preview: { headers: securityHeaders },
})
