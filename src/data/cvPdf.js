/**
 * The downloadable CV: a PDF of the /cv page that headless Chrome renders after `vite build`
 * (`npm run build:cv`; see scripts/build-cv.mjs and ADR 004). No imports, so the Node scripts can use it too.
 */

/** Served from the site root. ASCII, so the URL needs no escaping; the download link suggests a friendlier name. */
export const CV_PDF_FILE = 'jose-perdigao-cv.pdf'

/** `npm run build:cv` fails, and the deploy stops, when the CV runs past this many A4 pages. */
export const CV_MAX_PAGES = 2
