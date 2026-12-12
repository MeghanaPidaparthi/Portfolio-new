import { useState } from 'react'
import { about } from '../../content/about.js'
import { launchById } from '../../os/launch.js'
import { useWindowStore } from '../../windows/windowStore.js'

const imageFiles = import.meta.glob('../../assets/aboutme/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})
const images = Object.entries(imageFiles).map(([path, url]) => ({
  name: path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(),
  url,
}))
/** Every photo for a tab: "food", "food-2", "food-3" ... in name order. */
const photosFor = (id) =>
  images
    .filter((image) => image.name === id || new RegExp(`^${id}-\\d+$`).test(image.name))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))

/** Turns a Spotify playlist, album or track link into its embed address. Anything else gives null. */
function spotifyEmbed(url) {
  const match = /^https:\/\/open\.spotify\.com\/(playlist|album|track)\/([A-Za-z0-9]+)/.exec((url ?? '').trim())
  return match ? `https://open.spotify.com/embed/${match[1]}/${match[2]}` : null
}

function Photos({ tab }) {
  const photos = photosFor(tab.id)
  const embed = tab.id === 'music' ? spotifyEmbed(about.spotify) : null
  if (embed) {
    return (
      <div className="ab-photos">
        <iframe
          className="ab-spotify"
          src={embed}
          title="Spotify"
          height="152"
          loading="lazy"
          allow="encrypted-media"
        />
      </div>
    )
  }
  if (photos.length === 0) {
    if (!about.placeholders) return null
    return (
      <div className="ab-photos">
        <div className="ab-photo ab-empty">
          <span className="ab-empty-icon" aria-hidden="true">?</span>
          <span>{tab.soon ?? 'photo coming soon'}</span>
          {import.meta.env.DEV && <small>src/assets/aboutme/{tab.id}.jpg</small>}
        </div>
      </div>
    )
  }
  return (
    <div className="ab-photos">
      {photos.map((photo, index) => (
        <figure className="ab-photo" key={photo.name} style={{ '--tilt': `${index % 2 === 0 ? -2 : 2}deg` }}>
          <img src={photo.url} alt="" draggable="false" loading="lazy" />
        </figure>
      ))}
    </div>
  )
}

/** About-me.exe: tabs, a photo area and text, in the shape of an XP properties dialog. */
function About({ windowId }) {
  const close = useWindowStore((state) => state.close)
  const [active, setActive] = useState(about.tabs[0].id)
  const tab = about.tabs.find((entry) => entry.id === active)

  return (
    <div className="ab">
      <div className="ab-frame">
        <div className="ab-tabs" role="tablist" aria-label="About me">
          {about.tabs.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={entry.id === active}
              className={entry.id === active ? 'ab-tab is-active' : 'ab-tab'}
              onClick={() => setActive(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>
        <section className="ab-panel" role="tabpanel">
          <p className="ab-title">{about.title}</p>
          <div className="ab-content">
            <div className="ab-text">
              <h1>{tab.heading}</h1>
              {tab.text &&
                tab.text.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {tab.list && (
                <ul>
                  {tab.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
            <Photos tab={tab} />
          </div>
          <p className="ab-foot">{about.footer}</p>
        </section>
      </div>
      <div className="ab-buttons">
        <button type="button" className="xp-btn is-default" onClick={() => close(windowId)}>
          {about.buttons.ok}
        </button>
        <button type="button" className="xp-btn" onClick={() => close(windowId)}>
          {about.buttons.cancel}
        </button>
        <button type="button" className="xp-btn" onClick={() => launchById('mail')}>
          {about.buttons.hi}
        </button>
      </div>
    </div>
  )
}

export default About