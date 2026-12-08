import { experience } from '../../content/experience.js'
import { launchById } from '../../os/launch.js'
import BrowserFrame from '../browser/BrowserFrame.jsx'

const photoFiles = import.meta.glob('../../assets/experience/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})
const photoSources = Object.fromEntries(
  Object.entries(photoFiles).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(), url]),
)

const pages = [
  { path: '', label: 'Home' },
  ...experience.roles.map((role) => ({ path: role.path, label: role.nav })),
]

/** A link that moves around inside the fake site. */
function SiteLink({ to, tools, className, children }) {
  const address = to ? `${experience.domain}/${to}` : experience.domain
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

/** Photos from src/assets/experience/. Files that are not there yet are skipped, never broken. */
function Photos({ photos }) {
  const shown = (photos ?? []).filter((photo) => photoSources[photo.file.toLowerCase()])
  if (shown.length === 0) return null
  return (
    <div className="site-photos">
      {shown.map((photo) => {
        const source = photoSources[photo.file.toLowerCase()]
        return (
          <figure key={photo.file}>
            <a href={source} rel="noopener noreferrer" target="_blank">
              <img alt={photo.alt} draggable="false" loading="lazy" src={source} />
            </a>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="site-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Home({ tools }) {
  return (
    <>
      <h1 className="site-headline">{experience.headline}</h1>
      <p className="site-intro">{experience.intro}</p>
      <Section title="Top Stories">
        {experience.roles.map((role) => (
          <article className="site-story" key={role.path}>
            <span className="site-tile" aria-hidden="true">{role.tile}</span>
            <div>
              <SiteLink className="site-story-title" to={role.path} tools={tools}>
                {role.title}
              </SiteLink>
              <p className="site-meta">{role.org}</p>
              <p>{role.blurb}</p>
              <p className="site-meta">{role.dates}</p>
            </div>
          </article>
        ))}
      </Section>
      <Section title="Tools of the trade">
        <ul className="site-list">
          {experience.tools.map(([name, detail]) => (
            <li key={name}>
              <strong>{name}:</strong> {detail}
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}

function Role({ role }) {
  return (
    <>
      <h1 className="site-headline">{role.nav}</h1>
      <p className="site-role">{role.title}</p>
      <p className="site-meta">{role.org}</p>
      <p className="site-intro">{role.intro}</p>
      {role.positions.map((position) => (
        <Section key={position.title} title={position.title}>
          <p className="site-meta">{position.dates}</p>
          <p className="site-story-text">{position.story}</p>
          <ul className="site-list">
            {position.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Photos photos={position.photos} />
        </Section>
      ))}
      {role.sections.map((section) => (
        <Section key={section.heading} title={section.heading}>
          <ul className="site-list">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Photos photos={section.photos} />
        </Section>
      ))}
    </>
  )
}

function NotFound({ tools }) {
  return (
    <>
      <h1 className="site-headline">{experience.notFound.title}</h1>
      <p className="site-intro">{experience.notFound.text}</p>
      <SiteLink className="site-story-title" to="" tools={tools}>
        Go to the home page
      </SiteLink>
    </>
  )
}

/** "my-experience.com": the Experience window, a small site inside the browser frame. */
function Experience({ windowId }) {
  function render(path, tools) {
    const role = experience.roles.find((entry) => entry.path === path)
    const aside = role?.glance ?? [['Places', String(experience.roles.length)]]

    return (
      <div className="site">
        <header className="site-header">
          <div className="site-brand">
            {experience.siteName}
            <sup>{experience.siteTag}</sup>
          </div>
          <div className="site-crumb">
            <SiteLink to="" tools={tools}>
              {experience.siteName}&apos;s {experience.siteTag} home
            </SiteLink>
          </div>
        </header>
        <div className="site-columns">
          <nav className="site-nav" aria-label="Site">
            <SiteLink to="" tools={tools}>Home</SiteLink>
            {experience.roles.map((entry) => (
              <SiteLink key={entry.path} to={entry.path} tools={tools}>{entry.nav}</SiteLink>
            ))}
            <button onClick={() => launchById('mail')} type="button">Contact me</button>
          </nav>
          <main className="site-main">
            {path === null && <NotFound tools={tools} />}
            {path === '' && <Home tools={tools} />}
            {role && <Role role={role} />}
          </main>
          <aside className="site-aside">
            <h3>At a glance</h3>
            <dl>
              {aside.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <footer className="site-footer">
          <button onClick={() => launchById('mail')} type="button">Contact me</button>
          <span>&copy; 2026 Meghana Pidaparthi. {experience.footerNote}</span>
        </footer>
      </div>
    )
  }

  return (
    <BrowserFrame
      domain={experience.domain}
      onEmail={() => launchById('mail')}
      pages={pages}
      render={render}
      windowId={windowId}
    />
  )
}

export default Experience