import { community } from '../../content/community.js'
import { launchById } from '../../os/launch.js'
import BrowserFrame from '../browser/BrowserFrame.jsx'

const photoFiles = {
  ...import.meta.glob('../../assets/community/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default', query: '?url' }),
  ...import.meta.glob('../../assets/experience/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default', query: '?url' }),
}
const photoSources = Object.fromEntries(
  Object.entries(photoFiles).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(), url]),
)

const pages = [
  { path: '', label: 'Home' },
  ...community.stories.map((story) => ({ path: story.path, label: story.nav })),
]

function SiteLink({ to, tools, className, children }) {
  const address = to ? `${community.domain}/${to}` : community.domain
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

/** Files that are not there yet are skipped, never broken. */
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
      <h1 className="site-headline">{community.headline}</h1>
      <p className="site-intro">{community.intro}</p>
      <Section title="Top Stories">
        {community.stories.map((story) => (
          <article className="site-story" key={story.path}>
            <span className="site-tile" aria-hidden="true">{story.tile}</span>
            <div>
              <SiteLink className="site-story-title" to={story.path} tools={tools}>
                {story.title}
              </SiteLink>
              <p className="site-meta">{story.org}</p>
              <p>{story.blurb}</p>
              <p className="site-meta">{story.dates}</p>
            </div>
          </article>
        ))}
      </Section>
    </>
  )
}

function Story({ story }) {
  return (
    <>
      <h1 className="site-headline">{story.nav}</h1>
      <p className="site-role">{story.title}</p>
      <p className="site-meta">{story.org}</p>
      <p className="site-intro">{story.intro}</p>
      <Photos photos={story.photos} />
      {story.sections.map((section) => (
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
      <h1 className="site-headline">Page not found</h1>
      <p className="site-intro">That page does not exist on this site.</p>
      <SiteLink className="site-story-title" to="" tools={tools}>Go to the home page</SiteLink>
    </>
  )
}

/** "my-community.com": events and community work, a small site inside the browser frame. */
function Community({ windowId }) {
  function render(path, tools) {
    const story = community.stories.find((entry) => entry.path === path)
    const aside = story?.glance ?? [['Stories', String(community.stories.length)]]

    return (
      <div className="site">
        <header className="site-header">
          <div className="site-brand">
            {community.siteName}
            <sup>{community.siteTag}</sup>
          </div>
          <div className="site-crumb">
            <SiteLink to="" tools={tools}>{community.siteName}&apos;s {community.siteTag} home</SiteLink>
          </div>
        </header>
        <div className="site-columns">
          <nav className="site-nav" aria-label="Site">
            <SiteLink to="" tools={tools}>Home</SiteLink>
            {community.stories.map((entry) => (
              <SiteLink key={entry.path} to={entry.path} tools={tools}>{entry.nav}</SiteLink>
            ))}
            <button onClick={() => launchById('experience')} type="button">Experience</button>
            <button onClick={() => launchById('mail')} type="button">Contact me</button>
          </nav>
          <main className="site-main">
            {path === null && <NotFound tools={tools} />}
            {path === '' && <Home tools={tools} />}
            {story && <Story story={story} />}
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
          <span>&copy; 2026 Meghana Pidaparthi. {community.footerNote}</span>
        </footer>
      </div>
    )
  }

  return (
    <BrowserFrame
      domain={community.domain}
      onEmail={() => launchById('mail')}
      pages={pages}
      render={render}
      windowId={windowId}
    />
  )
}

export default Community