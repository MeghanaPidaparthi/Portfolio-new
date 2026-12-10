import { linkedin } from '../../content/linkedin.js'
import { projects } from '../../content/projects.js'
import { github } from '../../content/github.js'
import { web } from '../../content/web.js'
import { resume } from '../../content/resume.js'
import { links } from '../../content/links.js'
import { launchById } from '../../os/launch.js'
import BrowserFrame from '../browser/BrowserFrame.jsx'

const imageFiles = import.meta.glob('../../assets/linkedin/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})
const images = Object.fromEntries(
  Object.entries(imageFiles).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(), url]),
)
const image = (name) => (name ? images[name.toLowerCase()] : undefined)

const pages = [
  { path: '', label: 'My places online' },
  { path: 'linkedin', label: 'LinkedIn' },
  { path: 'github', label: 'GitHub' },
]

const visibleSites = web.sites.filter((site) => site.path || links[site.link]?.url)

function SiteLink({ to, tools, className, children }) {
  const address = to ? `${web.domain}/${to}` : web.domain
  return (
    <a
      className={className}
      href={`#${to}`}
      onClick={(event) => {
        event.preventDefault()
        tools.go(to)
      }}
      onMouseEnter={() => tools.hover(address)}
      onMouseLeave={() => tools.hover('Done')}
    >
      {children}
    </a>
  )
}

function jump(id) {
  document.getElementById(id)?.scrollIntoView({ block: 'start' })
}

function Start({ tools }) {
  return (
    <div className="web-start">
      <h1>{web.startTitle}</h1>
      <p>{web.startIntro}</p>
      <ul>
        {visibleSites.map((site) => (
          <li key={site.label}>
            {site.path ? (
              <SiteLink to={site.path} tools={tools}>{site.label}</SiteLink>
            ) : (
              <a href={links[site.link].url} target="_blank" rel="noopener noreferrer">{site.label}</a>
            )}
            <span> - {site.blurb}</span>
          </li>
        ))}
      </ul>
      <p className="web-note">{web.footerNote}</p>
    </div>
  )
}

function Row({ label, children }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      <td>{children}</td>
    </tr>
  )
}

/** The LinkedIn page, in the plain boxed style of its early years. */
function Profile({ tools }) {
  const url = links.linkedin?.url
  const avatar = image('avatar')
  const currentRole = linkedin.experience[0]
  const past = linkedin.experience.slice(1).flatMap((group) => group.roles.map((role) => `${role.title} at ${group.org}`))
  const initials = linkedin.name.split(' ').map((part) => part[0]).slice(0, 2).join('')

  return (
    <div className="lin">
      <header className="lin-top">
        <span className="lin-logo">LinkedIn</span>
        <nav aria-label="This profile">
          <button type="button" onClick={() => jump('lin-summary')}>Summary</button>
          <button type="button" onClick={() => jump('lin-experience')}>Experience</button>
          <button type="button" onClick={() => jump('lin-education')}>Education</button>
          <button type="button" onClick={() => jump('lin-more')}>More</button>
          <button type="button" onClick={() => launchById('mail')}>Contact</button>
        </nav>
      </header>
      <p className="lin-crumb">
        <SiteLink to="" tools={tools}>My places online</SiteLink> &gt; Profile
      </p>

      <div className="lin-body">
        <main>
          <section className="lin-head">
            <div className="lin-photo">
              {avatar ? <img src={avatar} alt={linkedin.name} draggable="false" /> : <span aria-hidden="true">{initials}</span>}
            </div>
            <div>
              <h1>{linkedin.name}</h1>
              <p className="lin-headline">{linkedin.headline}</p>
              <p className="lin-loc">{linkedin.location}</p>
            </div>
          </section>

          <table className="lin-facts">
            <tbody>
              <Row label="Current">
                {currentRole.roles[0].title} at {currentRole.org}
              </Row>
              <Row label="Past">
                <ul>
                  {past.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Row>
              <Row label="Education">
                <ul>
                  {linkedin.education.map((item) => (
                    <li key={item.school}>{item.school}</li>
                  ))}
                </ul>
              </Row>
              <Row label="Languages">{linkedin.languages.map(([name]) => name).join(', ')}</Row>
              <Row label="Connections">{linkedin.connections}</Row>
              {url && (
                <Row label="Public profile">
                  <a href={url} target="_blank" rel="noopener noreferrer">{url.replace(/^https?:\/\//, '')}</a>
                </Row>
              )}
            </tbody>
          </table>

          <section className="lin-box" id="lin-summary">
            <h2>Summary</h2>
            <p className="lin-pre">{linkedin.about}</p>
            <p><b>Specialties:</b> {linkedin.topSkills.join(', ')}</p>
          </section>

          <section className="lin-box" id="lin-experience">
            <h2>Experience</h2>
            {linkedin.experience.map((group) => (
              <div className="lin-org" key={group.org}>
                <h3>{group.org}</h3>
                {group.roles.map((role) => (
                  <div className="lin-role" key={role.title}>
                    <h4>{role.title}</h4>
                    <p className="lin-dates">{[role.dates, role.location].filter(Boolean).join(' | ')}</p>
                    <ul>
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </section>

          <section className="lin-box" id="lin-education">
            <h2>Education</h2>
            {linkedin.education.map((item) => (
              <div className="lin-role" key={item.school}>
                <h4>{item.school}</h4>
                <p>{item.degree}</p>
                <p className="lin-dates">{item.dates}</p>
                {item.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            ))}
          </section>

          <section className="lin-box" id="lin-more">
            <h2>Certifications</h2>
            <ul>
              {linkedin.certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Languages</h2>
            <ul>
              {linkedin.languages.map(([name, level]) => (
                <li key={name}>
                  {name} <span className="lin-dates">({level})</span>
                </li>
              ))}
            </ul>
            {linkedin.featured.length > 0 && (
              <>
                <h2>Featured posts</h2>
                <ul>
                  {linkedin.featured.map((item) => (
                    <li key={item.title}>
                      {item.url ? (
                        <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                      ) : (
                        item.title
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </main>

        <aside>
          <section className="lin-side">
            <h2>Contact {linkedin.name.split(' ')[0]}</h2>
            <p>
              <button type="button" className="lin-action" onClick={() => launchById('mail')}>
                Send a message
              </button>
            </p>
            <p>
              <a href={`mailto:${resume.email}`}>{resume.email}</a>
            </p>
            {url && (
              <p>
                <a href={url} target="_blank" rel="noopener noreferrer">{linkedin.buttons.view}</a>
              </p>
            )}
          </section>
        </aside>
      </div>
      <p className="lin-foot">{linkedin.footnote} {web.footerNote}</p>
    </div>
  )
}

/** The GitHub page, in the plain style of its early years, laid out like a profile with a README. */
function GitHubPage({ tools }) {
  const url = links.github?.url
  const username = url ? url.replace(/\/$/, '').split('/').pop() : ''
  const avatar = image('avatar')
  const initials = linkedin.name.split(' ').map((part) => part[0]).slice(0, 2).join('')
  const { readme } = github

  return (
    <div className="gh">
      <header className="gh-top">
        <span className="gh-logo">GitHub</span>
        <span className="gh-path">
          <SiteLink to="" tools={tools}>My places online</SiteLink> / {username}
        </span>
      </header>
      <div className="gh-body">
        <aside className="gh-profile">
          <div className="gh-photo">
            {avatar ? <img src={avatar} alt={linkedin.name} draggable="false" /> : <span aria-hidden="true">{initials}</span>}
          </div>
          <h1>{linkedin.name}</h1>
          <p className="gh-user">
            {username} &middot; {github.pronouns}
          </p>
          <p>
            <button type="button" className="gh-action" onClick={() => launchById('mail')}>
              Contact me
            </button>
          </p>
          <ul className="gh-facts">
            {github.location && <li>{github.location}</li>}
            {github.website && (
              <li>
                <a href={github.website} target="_blank" rel="noopener noreferrer">{github.website.replace(/^https?:\/\//, '')}</a>
              </li>
            )}
            {links.linkedin?.url && (
              <li>
                <a href={links.linkedin.url} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
            )}
            {url && (
              <li>
                <a href={url} target="_blank" rel="noopener noreferrer">My real GitHub profile</a>
              </li>
            )}
          </ul>
        </aside>
        <main>
          <section className="gh-readme">
            <h2 className="gh-file">
              {username} / <b>README.md</b>
            </h2>
            <div className="gh-readme-body">
              <h3>{readme.heading}</h3>
              <ul>
                {readme.intro.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <h4>Tech Stack</h4>
              <ul>
                {readme.stack.map(([label, value]) => (
                  <li key={label}>
                    <b>{label}:</b> {value}
                  </li>
                ))}
              </ul>
              <h4>What I&apos;m Up To</h4>
              <ul>
                {readme.upTo.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <h4>Featured Projects</h4>
              <ul>
                {readme.featured.map((item) => (
                  <li key={item.name}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name}</a>
                    ) : (
                      <b>{item.name}</b>
                    )}{' '}
                    - {item.blurb}
                  </li>
                ))}
              </ul>
              <p><i>{readme.featuredNote}</i></p>
              <h4>{readme.connectHeading}</h4>
              <ul>
                <li>
                  <button type="button" className="gh-linkbtn" onClick={() => launchById('mail')}>Send me a message</button>
                </li>
                {links.linkedin?.url && (
                  <li>
                    <a href={links.linkedin.url} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  </li>
                )}
              </ul>
            </div>
          </section>

          <h2 className="gh-heading">Repositories ({projects.length})</h2>
          <ul className="gh-repos">
            {projects.map((project) => (
              <li key={project.id}>
                <h3>
                  {project.repo ? (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer">{project.name}</a>
                  ) : (
                    <span>{project.name}</span>
                  )}
                  {project.status && <span className="gh-tag">{project.status}</span>}
                </h3>
                <p>{project.blurb}</p>
                <p className="gh-meta">
                  {project.stack.length > 0 && <span>{project.stack.join(', ')}</span>}
                  {!project.repo && <span>Code link coming soon</span>}
                </p>
              </li>
            ))}
          </ul>
        </main>
      </div>
      <p className="lin-foot">{web.footerNote}</p>
    </div>
  )
}

/** "my-socials.com": Internet Explorer, with a start page and the LinkedIn page. */
function WebExplorer({ windowId, initialPath = '' }) {
  function render(path, tools) {
    if (path === 'linkedin') return <Profile tools={tools} />
    if (path === 'github') return <GitHubPage tools={tools} />
    if (path === '') return <Start tools={tools} />
    return (
      <div className="web-start">
        <h1>Page not found</h1>
        <p>
          <SiteLink to="" tools={tools}>Go to the start page</SiteLink>
        </p>
      </div>
    )
  }

  return (
    <BrowserFrame
      domain={web.domain}
      initialPath={initialPath}
      onEmail={() => launchById('mail')}
      pages={pages}
      render={render}
      windowId={windowId}
    />
  )
}

export default WebExplorer