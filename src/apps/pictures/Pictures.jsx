import { useEffect, useRef, useState } from 'react'
import { gallery } from '../../content/gallery.js'
import { launchById } from '../../os/launch.js'
import { useWindowStore } from '../../windows/windowStore.js'
import Arrow from '../shared/XpArrow.jsx'

const files = {
  ...import.meta.glob('../../assets/experience/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default', query: '?url' }),
  ...import.meta.glob('../../assets/community/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default', query: '?url' }),
  ...import.meta.glob('../../assets/gallery/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default', query: '?url' }),
}
const sources = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(), url]),
)
const pictures = gallery
  .filter((picture) => sources[picture.file.toLowerCase()])
  .map((picture) => ({ ...picture, src: sources[picture.file.toLowerCase()] }))

function Panel({ title, children }) {
  return (
    <section className="px-panel">
      <h3>
        <button type="button" tabIndex={-1}>
          <span>{title}</span>
        </button>
      </h3>
      <div className="px-panel-body">{children}</div>
    </section>
  )
}

const albums = [...new Set(pictures.map((picture) => picture.album ?? 'Pictures'))]

/** My Pictures: thumbnails, and a larger view of one picture with previous and next. */
function Pictures({ windowId }) {
  const close = useWindowStore((state) => state.close)
  const [shown, setShown] = useState(null) // index of the picture being viewed, or null
  const [selected, setSelected] = useState(null)
  const [openMenu, setOpenMenu] = useState(null)
  const barRef = useRef(null)
  const rootRef = useRef(null)

  const viewing = shown === null ? null : pictures[shown]

  useEffect(() => {
    if (!openMenu) return undefined
    function down(event) {
      if (!barRef.current?.contains(event.target)) setOpenMenu(null)
    }
    document.addEventListener('pointerdown', down)
    return () => document.removeEventListener('pointerdown', down)
  }, [openMenu])

  function step(delta) {
    setShown((value) => (value === null ? value : (value + delta + pictures.length) % pictures.length))
  }
  function handleKey(event) {
    if (shown === null) return
    if (event.key === 'ArrowRight') step(1)
    else if (event.key === 'ArrowLeft') step(-1)
    else if (event.key === 'Escape') setShown(null)
  }
  function pick(id) {
    setOpenMenu(null)
    if (id === 'open' && selected !== null) setShown(selected)
    else if (id === 'close') close(windowId)
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div className="px-root" ref={rootRef} onKeyDown={handleKey}>
      <div className="px-menubar" ref={barRef}>
        <div className="px-menu">
          <button
            type="button"
            className={openMenu === 'File' ? 'px-menu-button open' : 'px-menu-button'}
            onClick={() => setOpenMenu(openMenu ? null : 'File')}
          >
            File
          </button>
          {openMenu === 'File' && (
            <div className="px-dropdown" role="menu">
              <button type="button" role="menuitem" disabled={selected === null || shown !== null} onClick={() => pick('open')}>
                <span className="px-check" />
                Open
              </button>
              <button type="button" role="menuitem" onClick={() => pick('close')}>
                <span className="px-check" />
                Close
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="px-toolbar">
        <button type="button" onClick={() => step(-1)} disabled={shown === null} title="Previous picture">
          <Arrow dir="back" />
          <span>Back</span>
        </button>
        <button type="button" onClick={() => step(1)} disabled={shown === null} title="Next picture">
          <Arrow dir="forward" />
        </button>
        <button type="button" onClick={() => setShown(null)} disabled={shown === null} title="Up to all pictures">
          <Arrow dir="up" />
        </button>
      </div>

      <div className="px-address">
        <span>Address</span>
        <div className="px-address-box">
          <span className="px-addr-text">{viewing ? `My Pictures\\${viewing.file}` : 'My Pictures'}</span>
        </div>
      </div>

      <div className="px-body">
        <aside className="px-pane">
          <Panel title="Picture Tasks">
            {viewing ? (
              <>
                <button type="button" className="px-link" onClick={() => step(1)}>Next picture</button>
                <button type="button" className="px-link" onClick={() => step(-1)}>Previous picture</button>
                <button type="button" className="px-link" onClick={() => setShown(null)}>Back to all pictures</button>
              </>
            ) : (
              <button
                type="button"
                className="px-link"
                disabled={selected === null}
                onClick={() => selected !== null && setShown(selected)}
              >
                View this picture
              </button>
            )}
          </Panel>
          <Panel title="Other Places">
            <button type="button" className="px-link" onClick={() => launchById('experience')}>Experience</button>
            <button type="button" className="px-link" onClick={() => launchById('projects')}>My Projects</button>
            <button type="button" className="px-link" onClick={() => launchById('mail')}>Contact me</button>
          </Panel>
          {viewing && (
            <Panel title="Details">
              <p className="px-note first">{viewing.caption}</p>
            </Panel>
          )}
        </aside>

        <div className="px-main">
          {viewing ? (
            <figure className="pic-view">
              <img src={viewing.src} alt={viewing.alt} draggable="false" />
              <figcaption>
                {viewing.caption}
                {viewing.verify && (
                  <>
                    {' '}
                    <a href={viewing.verify} target="_blank" rel="noopener noreferrer">Check this certificate</a>
                  </>
                )}
              </figcaption>
            </figure>
          ) : pictures.length === 0 ? (
            <p className="pic-empty">No pictures yet.</p>
          ) : (
            albums.map((album) => (
              <section key={album} className="pic-album">
                <h2>{album}</h2>
                <ul className="pic-grid">
                  {pictures.map((picture, index) =>
                    (picture.album ?? 'Pictures') !== album ? null : (
                      <li key={picture.file}>
                        <button
                          type="button"
                          className={selected === index ? 'pic-thumb selected' : 'pic-thumb'}
                          onClick={() => (selected === index ? setShown(index) : setSelected(index))}
                          onDoubleClick={() => setShown(index)}
                        >
                          <img src={picture.src} alt={picture.alt} draggable="false" loading="lazy" />
                          <span>{picture.label ?? picture.file}</span>
                        </button>
                      </li>
                    ),
                  )}
                </ul>
              </section>
            ))
          )}
        </div>
      </div>

      <div className="px-status">
        <span>{viewing ? `${shown + 1} of ${pictures.length}` : `${pictures.length} objects`}</span>
        <span>My Computer</span>
      </div>
    </div>
  )
}

export default Pictures