import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { CV_PDF_FILE } from './src/data/cvPdf.js'
import { renderPdf } from './scripts/cv-pdf.mjs'

/**
 * In dev there's no built CV PDF, so this renders one on request from the dev server's own /cv page.
 * The download buttons then work locally too. Production serves the file from `npm run build:cv` (ADR 004).
 */
function cvPdfInDev() {
  return {
    name: 'cv-pdf-in-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0]
        if (path !== `${server.config.base}${CV_PDF_FILE}`) return next()
        try {
          const pdf = await renderPdf(new URL('cv', server.resolvedUrls.local[0]).href)
          res.setHeader('Content-Type', 'application/pdf')
          res.setHeader('Content-Length', pdf.length)
          res.end(pdf)
        } catch (err) {
          next(err)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cvPdfInDev()],
  base: '/portfolio/',
  server: {
    port: 3000,
  },
})
