// `npm run build:cv`, after `npm run build`: serves dist/, prints its /cv page to the downloadable PDF and
// writes it to dist/. Exits with an error, and writes nothing, if the PDF isn't A4, runs past CV_MAX_PAGES
// or lost its links, so a broken CV never deploys. See ADR 004.
import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { preview } from 'vite'
import { CV_PDF_FILE, CV_MAX_PAGES } from '../src/data/cvPdf.js'
import { renderPdf, inspectPdf, cvPdfProblems } from './cv-pdf.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = fileURLToPath(new URL('../dist/', import.meta.url))

if (!existsSync(`${dist}index.html`)) {
  console.error('build:cv: dist/ has no site in it. Run `npm run build` first.')
  process.exit(1)
}

const server = await preview({ root, logLevel: 'warn', preview: { port: 4173, strictPort: false, open: false } })
try {
  const cvUrl = new URL('cv', server.resolvedUrls.local[0]).href
  const pdf = await renderPdf(cvUrl)
  const info = inspectPdf(pdf)
  const problems = cvPdfProblems(info, CV_MAX_PAGES)

  if (problems.length > 0) {
    console.error(`build:cv: the CV PDF failed its checks, so it wasn't written:\n- ${problems.join('\n- ')}`)
    process.exitCode = 1
  } else {
    await writeFile(`${dist}${CV_PDF_FILE}`, pdf)
    console.log(`build:cv: dist/${CV_PDF_FILE}, ${info.pages} A4 pages, ${info.links.length} links, ${Math.round(pdf.length / 1024)} KB`)
  }
} finally {
  await server.close()
}
