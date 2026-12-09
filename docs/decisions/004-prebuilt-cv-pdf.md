# ADR 004 — Pre-built CV PDF, downloaded directly

**Status:** Accepted (supersedes the export mechanism in ADR 001)  
**Date:** 2026-12-09  
**Route:** `/cv`, served file `/portfolio/jose-perdigao-cv.pdf`

---

## Context

ADR 001 exported the CV with `react-to-print`, which opens the browser's print dialog. That had three costs
for a document mostly sent to hiring managers:

- **It took extra steps.** Visitors had to choose "Save as PDF", the paper size and the margins.
- **The result depended on the visitor's settings.** With "Headers and footers" ticked, the PDF carried the
  print date, the page URL (`localhost:3000/portfolio/cv` when printed locally) and page numbers. Paper size
  followed the dialog, not A4 (ADR 002, issue 4).
- **The page budget was unguarded.** The CV fills two A4 pages to the last line, and nothing caught a content
  change that pushed it onto a third.

## Decision

Render the PDF once, at deploy time, and link to the file.

- `npm run build:cv` (`scripts/build-cv.mjs`) runs after `vite build`. It serves `dist/` with Vite's preview
  server and prints `/cv` with headless Chrome (`scripts/cv-pdf.mjs`), using the same flags the CV was
  validated with: `--print-to-pdf --no-pdf-header-footer`, and the page's own `@page` size and margins.
- **The build checks the result:** A4, no more than `CV_MAX_PAGES` (2) pages, and the links still clickable.
  If any check fails, the step exits with an error, writes nothing, and the deploy stops.
  A mutation check (limit set to 1) confirmed that the step fails and no file is written.
- **The GitHub Pages workflow** runs it as its own step, "Build CV PDF", with the runner's Google Chrome.
- **"Download PDF"** on `/cv` and **"Download CV (PDF)"** in the hero are plain links with
  `download="José Perdigão - CV.pdf"`.
  The header's "Resume" and About's "View Resume" still open `/cv` to read.
- **In dev,** a small Vite plugin (`vite.config.js`) renders the PDF on request from the dev server's own
  `/cv`, so the buttons work locally without a build.
- **`react-to-print` is removed.** `/cv` sets `document.title`, which becomes the PDF's title.
- **The contact icons on the CV are SVGs, not emoji.** The PDF is rendered on a Linux runner that may have no
  emoji font.

## Verification (2026-12-09)

- **macOS:** `npm run build && npm run build:cv` produced 2 A4 pages with 7 links. Inter and Space Grotesk are
  embedded. The text and line breaks match the previously validated print, apart from the icons.
- **Linux:** the same build ran in Docker (`node:24-bookworm`, Debian Chromium 156) with the same result:
  2 A4 pages, 7 links, identical line breaks.
- **This is not the GitHub runner itself.** The runner-images README for Ubuntu 24.04 (image 20261129)
  lists Google Chrome 158, but `ubuntu-latest` is due to move to 26.04 and the binary name on `PATH` isn't
  documented there. The first deploy after this change is the first real run.
- **Browser:** a click on "Download PDF" in Chrome saved `José Perdigão - CV.pdf` (2 pages, A4) and stayed on
  `/cv`. The dev server answered `application/pdf`.

## Consequences

- **Every deploy needs Chrome.** `build:cv` looks for `google-chrome`, `google-chrome-stable`, `chromium` or
  `chromium-browser` on Linux, and the standard app on macOS; `CHROME_PATH` overrides it. If Chrome is missing
  or a check fails, the step errors out before upload, so the live site stays as it was: no broken CV ships.
- **The page limit is enforced.** Content that pushes the CV to a third page fails the deploy instead of
  shipping. Trim the content, or raise `CV_MAX_PAGES` in `src/data/cvPdf.js` on purpose.
- **ADR 002's cross-browser notes now cover only manual printing** of `/cv` (Cmd/Ctrl+P). The downloaded file
  is the same for everyone.
- **ADR 001 and ADR 003 describe `react-to-print` as it was.** The photo is still captured, because it is an
  `<img>` on the page Chrome prints.
