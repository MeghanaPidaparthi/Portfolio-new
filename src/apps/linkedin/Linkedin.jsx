import { useState } from 'react'
import { linkedin } from '../../content/linkedin.js'
import { resume } from '../../content/resume.js'
import { links } from '../../content/links.js'
import { launchById } from '../../os/launch.js'

const imageFiles = import.meta.glob('../../assets/linkedin/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})
const images = Object.fromEntries(
  Object.entries(imageFiles).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(), url]),
)
const image = (name) => (name ? images[name.toLowerCase()] : undefined)

const tileColours = ['#316ac5', '#3ea53e', '#d98a2b', '#8a6fd0', '#c0392b']

/** Square logo for an organisation. Falls back to a coloured tile with its first letter. */
function Logo({ name, label, size = 48 }) {
  const src = image(name)
  if (src) return <img className="li-logo" src={src} width={size} height={size} alt="" draggable="false" />
  const colour = tileColours[(label ?? name ?? '').length % tileColours.length]
  return (
    <span className="li-logo li-tile" style={{ width: size, height: size, background: colour }} aria-hidden="true">
      {(label ?? name ?? '?')[0]}
    </span>
  )
}

function Card({ title, children }) {
  return (
    <section className="li-card">
      <h2>{title}</h2>
      <div className="li-card-body">{children}</div>
    </section>
  )
}

const initials = linkedin.name
  .split(' ')
  .map((part) => part[0])
  .slice(0, 2)
  .join('')

function Linkedin() {
  const url = links.linkedin?.url
  const [showContact, setShowContact] = useState(false)
  const avatar = image('avatar')
  const banner = image('banner')

  return (
    <div className="li-root">
      <div className="li-scroll">
        <section className="li-card li-top">
          <div className="li-banner" style={banner ? { backgroundImage: `url(${banner})` } : undefined} />
          <div className="li-avatar">
            {avatar ? <img src={avatar} alt={linkedin.name} draggable="false" /> : <span aria-hidden="true">{initials}</span>}
          </div>
          <div className="li-head">
            <div className="li-head-main">
              <h1>
                {linkedin.name} <span className="li-pronouns">{linkedin.pronouns}</span>
              </h1>
              <p className="li-headline">{linkedin.headline}</p>
              <p className="li-muted">
                {linkedin.location} &middot;{' '}
                <button type="button" className="li-linkbtn" onClick={() => setShowContact(!showContact)} aria-expanded={showContact}>
                  {linkedin.buttons.contactInfo}
                </button>
              </p>
              {showContact && (
                <div className="li-contact">
                  <p>
                    <b>Email</b> <a href={`mailto:${resume.email}`}>{resume.email}</a>
                  </p>
                  {url && (
                    <p>
                      <b>Profile</b>{' '}
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {url.replace(/^https?:\/\//, '')}
                      </a>
                    </p>
                  )}
                </div>
              )}
              <p className="li-connections">{linkedin.connections}</p>
              <div className="li-actions">
                {url && (
                  <a className="li-btn primary" href={url} target="_blank" rel="noopener noreferrer">
                    {linkedin.buttons.view}
                  </a>
                )}
                <button className="li-btn" type="button" onClick={() => launchById('mail')}>
                  {linkedin.buttons.contact}
                </button>
              </div>
            </div>
            <ul className="li-affil">
              {linkedin.affiliations.map((item) => (
                <li key={item.name}>
                  <Logo name={item.logo} label={item.name} size={32} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Card title="About">
          <p className="li-pre">{linkedin.about}</p>
          <p className="li-sub">
            <b>Top skills</b> {linkedin.topSkills.join(' · ')}
          </p>
        </Card>

        {linkedin.featured.length > 0 && (
          <Card title="Featured">
            <ul className="li-featured">
              {linkedin.featured.map((item) => {
                const picture = image(item.image)
                const body = (
                  <>
                    <span className="li-muted">{item.kind}</span>
                    <strong>{item.title}</strong>
                    {picture && <img src={picture} alt="" draggable="false" loading="lazy" />}
                  </>
                )
                return (
                  <li key={item.title}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        {body}
                      </a>
                    ) : (
                      <div>{body}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Card>
        )}

        <Card title="Activity">
          <p className="li-followers">{linkedin.followers}</p>
          {url && (
            <p>
              <a href={`${url.replace(/\/$/, '')}/recent-activity/all/`} target="_blank" rel="noopener noreferrer">
                See my posts on LinkedIn
              </a>
            </p>
          )}
        </Card>

        <Card title="Experience">
          {linkedin.experience.map((group) => (
            <article className="li-group" key={group.org}>
              <div className="li-group-head">
                <Logo name={group.logo} label={group.org} />
                <div>
                  <h3>{group.org}</h3>
                  {group.meta && <p className="li-muted">{group.meta}</p>}
                </div>
              </div>
              <div className="li-roles">
                {group.roles.map((role) => (
                  <div className="li-role" key={role.title}>
                    <h4>{role.title}</h4>
                    <p className="li-muted">{[role.meta, role.dates].filter(Boolean).join(' · ')}</p>
                    {role.location && <p className="li-muted">{role.location}</p>}
                    <ul>
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    {role.skills && <p className="li-sub">Skills: {role.skills}</p>}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </Card>

        <Card title="Education">
          {linkedin.education.map((item) => (
            <article className="li-group" key={item.school}>
              <div className="li-group-head">
                <Logo name={item.logo} label={item.school} />
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.degree}</p>
                  <p className="li-muted">{item.dates}</p>
                  {item.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </Card>

        <Card title="Languages">
          <ul className="li-langs">
            {linkedin.languages.map(([name, level]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span className="li-muted">{level}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Licenses and certifications">
          <ul className="li-plain">
            {linkedin.certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        {linkedin.connectedApps.length > 0 && (
          <Card title="Connected apps">
            {linkedin.connectedApps.map((app) => (
              <div className="li-group-head li-app" key={app.name}>
                <Logo name={app.logo} label={app.name} />
                <div>
                  <h3>{app.name}</h3>
                  <p className="li-muted">{app.kind}</p>
                  <p>{app.text}</p>
                </div>
              </div>
            ))}
          </Card>
        )}

        <p className="li-foot">{linkedin.footnote}</p>
      </div>
    </div>
  )
}

export default Linkedin