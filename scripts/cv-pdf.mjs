// Renders the /cv page to PDF with headless Chrome, and reads back what it produced.
// Used by `npm run build:cv` (scripts/build-cv.mjs) and by the dev server (vite.config.js). See ADR 004.
import { spawn, execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const MAC_CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const LINUX_CHROMES = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']
const RENDER_TIMEOUT_MS = 60_000

/** Chrome from CHROME_PATH, else the usual install for this platform. */
export function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  if (process.platform === 'darwin' && existsSync(MAC_CHROME)) return MAC_CHROME
  for (const name of LINUX_CHROMES) {
    try {
      return execFileSync('which', [name], { encoding: 'utf8' }).trim()
    } catch {
      // not installed under this name: try the next one
    }
  }
  throw new Error('Google Chrome not found: install it or set CHROME_PATH.')
}

/**
 * Prints `url` to PDF the way the CV was validated: headless Chrome, the page's own @page size and
 * margins, no browser header or footer (date, URL, page numbers). Returns the PDF bytes.
 */
export async function renderPdf(url) {
  const dir = await mkdtemp(join(tmpdir(), 'cv-pdf-'))
  const out = join(dir, 'cv.pdf')
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${join(dir, 'profile')}`, // never touches anyone's own Chrome profile
    '--no-pdf-header-footer',
    // Time for the web fonts and the photo to load. Idle time is fast-forwarded, so it rarely takes this long.
    '--virtual-time-budget=10000',
    `--print-to-pdf=${out}`,
    // CI runners are throwaway Linux VMs where Chrome's sandbox often can't start; the page printed is our own.
    ...(process.env.CI ? ['--no-sandbox'] : []),
    url,
  ]

  try {
    await new Promise((resolve, reject) => {
      const chrome = spawn(findChrome(), args, { stdio: ['ignore', 'ignore', 'pipe'] })
      let stderr = ''
      chrome.stderr.on('data', chunk => { stderr += chunk })
      const timer = setTimeout(() => {
        chrome.kill()
        reject(new Error(`Chrome took longer than ${RENDER_TIMEOUT_MS / 1000}s to print ${url}`))
      }, RENDER_TIMEOUT_MS)
      chrome.on('error', err => { clearTimeout(timer); reject(err) })
      chrome.on('exit', code => {
        clearTimeout(timer)
        if (existsSync(out) && statSync(out).size > 0) resolve()
        else reject(new Error(`Chrome (exit ${code}) printed no PDF for ${url}:\n${stderr.slice(-2000)}`))
      })
    })
    return await readFile(out)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

/**
 * Page count, page sizes (points) and link targets, read straight from Chrome's PDF: it writes page and
 * link objects uncompressed. If that ever changes, `pages` comes back 0 and the check fails loudly.
 */
export function inspectPdf(bytes) {
  const text = Buffer.from(bytes).toString('latin1')
  return {
    pages: (text.match(/\/Type\s*\/Page(?![A-Za-z])/g) ?? []).length,
    sizes: [...text.matchAll(/\/MediaBox\s*\[\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)\s*\]/g)]
      .map(match => [Number(match[1]), Number(match[2])]),
    links: [...text.matchAll(/\/URI\s*\(([^)]*)\)/g)].map(match => match[1]),
  }
}

const A4_POINTS = [595.28, 841.89]
const SIZE_TOLERANCE_POINTS = 2

/** What's wrong with a CV PDF, as readable sentences: empty when it's A4, within `maxPages` and still has its links. */
export function cvPdfProblems({ pages, sizes, links }, maxPages) {
  const problems = []
  if (pages === 0) problems.push('no pages found in the PDF')
  if (pages > maxPages) problems.push(`${pages} pages, over the limit of ${maxPages}`)
  const notA4 = sizes.filter(([width, height]) =>
    Math.abs(width - A4_POINTS[0]) > SIZE_TOLERANCE_POINTS || Math.abs(height - A4_POINTS[1]) > SIZE_TOLERANCE_POINTS)
  if (sizes.length === 0 || notA4.length > 0) problems.push(`page size is not A4 (${JSON.stringify(sizes)})`)
  if (links.length === 0) problems.push('no clickable links')
  return problems
}
