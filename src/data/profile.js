/** @import { Profile } from '../types/profile.js' */
import profilePhoto from '../assets/profile.jpg'
import experiences from './experience.js'
import { calculateYearsOfExperience } from '../utils/experienceUtils.js'

const yearsOfExperience = calculateYearsOfExperience(experiences)

/** @type {Profile} */
const profile = {
  fullName: 'José Perdigão',
  headline: 'Senior Platform & DevOps Engineer',
  email: 'zeperdigao.95@gmail.com',
  linkedin: 'https://linkedin.com/in/jose-perdigao/',
  github: 'https://github.com/kabenz',
  summary:
    `Senior Platform & DevOps Engineer with ${yearsOfExperience}+ years of experience designing and operating cloud-native infrastructure at scale. ` +
    "I specialise in building internal developer platforms, GitOps workflows, and Kubernetes-based foundations " +
    "that empower 30+ product teams to ship reliably and independently — while keeping infrastructure costs under control.",
  location: 'Leiria, Portugal',
  address: 'Leiria, Portugal',
  phone: '+351 924 222 223',

  /**
   * Per-field visibility rules.
   * 'web'  → shown on /contact only
   * 'cv'   → shown on /cv only
   * 'both' → shown everywhere (default when omitted)
   */
  visibility: {
    address: 'cv',
    phone: 'cv',
  },
  status: 'Open to Senior / Lead DevOps & Platform Engineering roles',
  /** Headline written as the reader's outcome: leads the hero and the CV. `summary` stays for About and the contact card. */
  pitch: 'Platforms that let product teams ship without waiting on ops.',
  pitchDetail:
    `${yearsOfExperience}+ years on Azure, Kubernetes and GitHub Actions. ` +
    'I love automating the work that slows teams down, in my job and in my side projects.',
  /**
   * Results, not activity: shown in the hero and at the top of the CV.
   * Each one is backed by an achievement in data/experience.js.
   */
  keyResults: [
    { value: '<2h',        label: 'To set up CI/CD (was days)' },
    { value: '~30%',       label: 'Lower CI runner costs' },
    { value: '30+',        label: 'Teams on shared CI/CD' },
  ],
  /** Professional interests: shown in About's quick facts and on the CV. */
  interests: ['Automation', 'AI', 'Cloud', 'Terraform'],
  /** The online portfolio, linked from the CV. Hard-coded so a local print never links to localhost. */
  portfolio: 'https://kabenz.github.io/portfolio/',
  /**
   * Path to the profile photo.
   * Replace src/assets/profile.svg with your photo (e.g. src/assets/profile.jpg),
   * update the import above, and set this field to the imported value.
   * Set to null to fall back to the initials avatar.
   */
  photo: profilePhoto,
}

export default profile
