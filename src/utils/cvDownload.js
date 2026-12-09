import profile from '../data/profile.js'
import { CV_PDF_FILE } from '../data/cvPdf.js'

/** Where the CV PDF is served (built by `npm run build:cv`; rendered on request by the dev server). */
export const cvPdfHref = `${import.meta.env.BASE_URL}${CV_PDF_FILE}`

/** File name the browser suggests when the CV is downloaded. */
export const cvPdfDownloadName = `${profile.fullName} - CV.pdf`
