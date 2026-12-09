/** @import { Profile } from '../../types/profile.js' */
/** @import { ExperienceItem } from '../../types/experience.js' */
import { useEffect } from 'react'
import profile from '../../data/profile.js'
import experiences from '../../data/experience.js'
import projects from '../../data/projects.js'
import skills, { skillCategories } from '../../data/skills.js'
import { educationItems, certifications } from '../../data/education.js'
import { parseDateString } from '../../utils/experienceUtils.js'
import { cvPdfHref, cvPdfDownloadName } from '../../utils/cvDownload.js'
import './CV.css'

/**
 * How many of the most recent roles show their responsibilities on the CV.
 * Older roles show results only (their stack line stays), which keeps the PDF to two A4 pages.
 * The website still shows everything. At 2 the PDF runs onto a third page.
 */
const CV_DETAILED_ROLES = 1

/** Only projects with a `brief` appear on the CV. */
const cvProjects = projects.filter(project => project.brief)

/** Core skills grouped by category, as plain text (easier to skim and to parse than chips). */
const coreSkillGroups = skillCategories
  .map(cat => ({
    label: cat.label,
    names: skills.filter(s => s.category === cat.id && !s.enthusiast).map(s => s.name),
  }))
  .filter(group => group.names.length > 0)

/** AI skills get their own line on the CV: it's the area being learned in depth. */
const AI_CATEGORY = 'ai'
const aiSkills = skills.filter(s => s.enthusiast && s.category === AI_CATEGORY).map(s => s.name)
const exploringSkills = skills.filter(s => s.enthusiast && s.category !== AI_CATEGORY).map(s => s.name)

/** "https://kabenz.github.io/portfolio/" → "kabenz.github.io/portfolio" */
const displayUrl = url => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

/* Contact icons are SVGs, not emoji: the PDF is rendered on a Linux build runner that may have no emoji font. */
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
)

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

export default function CV() {
  // The tab title, and the title inside the PDF that Chrome renders from this page.
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${profile.fullName} - CV`
    return () => { document.title = previousTitle }
  }, [])

  /** Full name initials for the avatar placeholder */
  const initials = profile.fullName
    .split(' ')
    .filter(n => n.length > 0)
    .slice(0, 2)
    .map(n => n[0])
    .join('')

  return (
    <div className="cv">
      <div className="cv__container">
        <header className="cv__header">
          <div className="cv__header-inner">
            {/* Avatar */}
            <div className="cv__avatar" aria-hidden="true">
              {profile.photo
                ? <img src={profile.photo} alt={profile.fullName} className="cv__avatar-photo" />
                : <span className="cv__avatar-initials">{initials}</span>
              }
            </div>

            {/* Identity + contact */}
            <div className="cv__header-text">
              <div className="cv__header-top">
                <div className="cv__identity">
                  <h1 className="cv__name">{profile.fullName}</h1>
                  {profile.headline && (
                    <p className="cv__headline">{profile.headline}</p>
                  )}
                </div>
                <div className="cv__actions">
                  <a className="cv__download-btn" href={cvPdfHref} download={cvPdfDownloadName}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download PDF
                  </a>
                </div>
              </div>

              {profile.pitch ? (
                <p className="cv__summary">
                  <strong className="cv__pitch">{profile.pitch}</strong>
                  {profile.pitchDetail && <> {profile.pitchDetail}</>}
                </p>
              ) : profile.summary && (
                <p className="cv__summary">{profile.summary}</p>
              )}

              {profile.keyResults?.length > 0 && (
                <ul className="cv__key-results" aria-label="Key results">
                  {profile.keyResults.map(result => (
                    <li key={result.label} className="cv__key-result">
                      <span className="cv__key-result-value">{result.value}</span>
                      <span className="cv__key-result-label">{result.label}</span>
                    </li>
                  ))}
                </ul>
              )}

              <ul className="cv__contact-strip">
                {profile.portfolio && (
                  <li className="cv__contact-item">
                    <GlobeIcon />
                    <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="cv__contact-link">{displayUrl(profile.portfolio)}</a>
                  </li>
                )}
                {profile.email && (
                  <li className="cv__contact-item">
                    <MailIcon />
                    <a href={`mailto:${profile.email}`} className="cv__contact-link">{profile.email}</a>
                  </li>
                )}
                {(profile.address || profile.location) && (
                  <li className="cv__contact-item">
                    <PinIcon />
                    <span>{profile.address ?? profile.location}</span>
                  </li>
                )}
                {profile.phone && (
                  <li className="cv__contact-item">
                    <PhoneIcon />
                    <a href={`tel:${profile.phone}`} className="cv__contact-link">{profile.phone}</a>
                  </li>
                )}
                {profile.github && (
                  <li className="cv__contact-item">
                    <GitHubIcon />
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="cv__contact-link">{profile.github.replace(/^https?:\/\//, '')}</a>
                  </li>
                )}
                {profile.linkedin && (
                  <li className="cv__contact-item">
                    <LinkedInIcon />
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="cv__contact-link">{profile.linkedin.replace(/^https?:\/\//, '')}</a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </header>

        <main className="cv__main">
          <section className="cv__experience">
            <h2 className="cv__section-title">Professional Experience</h2>

            <ul className="cv__exp-list">
              {[...experiences]
                .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
                .map((exp, index) => {
                  const period = `${exp.startDate} – ${exp.endDate ?? 'Present'}`
                  const showResponsibilities = index < CV_DETAILED_ROLES
                  return (
                    <li key={exp.id} className="cv__exp-entry">
                      <div className="cv__exp-header">
                        <div>
                          <span className="cv__exp-role">{exp.role}</span>
                          <span className="cv__exp-company"> · {exp.company}</span>
                        </div>
                        <div className="cv__exp-meta">
                          <span className="cv__exp-period">{period}</span>
                          {exp.location && (
                            <span className="cv__exp-location">{exp.location}</span>
                          )}
                        </div>
                      </div>
                      <p className="cv__exp-description">{exp.summary}</p>
                      {exp.achievements?.length > 0 && (
                        <>
                          <p className="cv__exp-label">Results</p>
                          <ul className="cv__exp-achievements">
                            {exp.achievements.map((a, i) => (
                              <li key={`${exp.id}-a-${i}`} className="cv__exp-achievement">{a}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      {showResponsibilities && exp.responsibilities?.length > 0 && (
                        <>
                          <p className="cv__exp-label">Responsibilities</p>
                          <ul className="cv__exp-achievements">
                            {exp.responsibilities.map((r, i) => (
                              <li key={`${exp.id}-r-${i}`} className="cv__exp-achievement">{r}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      {exp.technologies?.length > 0 && (
                        <div className="cv__exp-tags">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="cv__exp-tag">{tech}</span>
                          ))}
                        </div>
                      )}
                    </li>
                  )
                })}
            </ul>
          </section>

          {cvProjects.length > 0 && (
            <section className="cv__projects">
              <h2 className="cv__section-title cv__section-title--with-aside">
                Side Projects
                {profile.portfolio && (
                  <span className="cv__section-aside">
                    More on each:{' '}
                    <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="cv__contact-link">
                      {displayUrl(profile.portfolio)}
                    </a>
                  </span>
                )}
              </h2>

              <ul className="cv__proj-list">
                {cvProjects.map((project) => (
                  <li key={project.id} className="cv__proj-entry">
                    <div className="cv__proj-header">
                      <span className="cv__proj-name">{project.name}</span>
                      {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="cv__contact-link cv__proj-link">
                          {displayUrl(project.demoUrl)}
                        </a>
                      )}
                    </div>
                    <p className="cv__proj-brief">{project.brief}</p>
                  </li>
                ))}
              </ul>

            </section>
          )}

          <section className="cv__skills">
            <h2 className="cv__section-title">Skills</h2>

            <dl className="cv__skill-lines">
              {coreSkillGroups.map((group) => (
                <div key={group.label} className="cv__skill-line">
                  <dt className="cv__skill-category">{group.label}</dt>
                  <dd className="cv__skill-names">{group.names.join(', ')}</dd>
                </div>
              ))}
              {exploringSkills.length > 0 && (
                <div className="cv__skill-line">
                  <dt className="cv__skill-category">Also exploring</dt>
                  <dd className="cv__skill-names">{exploringSkills.join(', ')}</dd>
                </div>
              )}
              {aiSkills.length > 0 && (
                <div className="cv__skill-line">
                  <dt className="cv__skill-category">AI, learning in depth</dt>
                  <dd className="cv__skill-names">{aiSkills.join(', ')}</dd>
                </div>
              )}
              {profile.interests?.length > 0 && (
                <div className="cv__skill-line">
                  <dt className="cv__skill-category">Interests</dt>
                  <dd className="cv__skill-names">{profile.interests.join(', ')}</dd>
                </div>
              )}
            </dl>
          </section>

          <section className="cv__education">
            <h2 className="cv__section-title">Education &amp; Certifications</h2>

            <ul className="cv__edu-list">
              {[...educationItems]
                .sort((a, b) => {
                  const aYear = a.endDate ? parseDateString(a.endDate)?.getTime() ?? -Infinity : Infinity
                  const bYear = b.endDate ? parseDateString(b.endDate)?.getTime() ?? -Infinity : Infinity
                  return bYear - aYear
                })
                .map((edu) => {
                  const period = `${edu.startDate} – ${edu.endDate ?? 'Present'}`
                  return (
                    <li key={edu.id} className="cv__edu-entry">
                      <div className="cv__edu-header">
                        <div>
                          <span className="cv__edu-degree">{edu.degree}</span>
                          <span className="cv__edu-institution"> · {edu.institution}</span>
                        </div>
                        <span className="cv__edu-period">{period}</span>
                      </div>
                      {(edu.concentration || edu.specialization) && (
                        <p className="cv__edu-details">
                          {[edu.concentration, edu.specialization]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {edu.courses?.length > 0 && (
                        <p className="cv__edu-courses">
                          {edu.courses.join(', ')}
                        </p>
                      )}
                    </li>
                  )
                })}
            </ul>

            {certifications?.length > 0 && (
              <div className="cv__cert-group">
                <h3 className="cv__cert-group-title">Certifications</h3>
                <ul className="cv__cert-list">
                  {certifications.map((cert) => (
                    <li key={cert.id} className="cv__cert-entry">
                      <div className="cv__cert-header">
                        <span className="cv__cert-name">{cert.name}</span>
                        <span className="cv__cert-meta">
                          <span className="cv__cert-issuer">{cert.issuer}</span>
                          {cert.date && (
                            <span className="cv__cert-date"> · {cert.date}</span>
                          )}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

        </main>
      </div>
    </div>
  )
}
