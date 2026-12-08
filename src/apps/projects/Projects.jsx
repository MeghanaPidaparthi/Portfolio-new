import { useEffect, useRef, useState } from 'react'
import { projects } from '../../content/projects.js'
import { links } from '../../content/links.js'
import { launchById } from '../../os/launch.js'
import { useWindowStore } from '../../windows/windowStore.js'

const ROOT = 'My Projects'
const GROUPS = ['Building', 'Concepts']

// Your own folder art: save it as src/assets/icons/project-folder.svg. Until it exists, a drawn folder is used.
const folderArt = Object.values(
  import.meta.glob('../../assets/icons/project-folder.{svg,png}', { eager: true, import: 'default', query: '?url' }),
)[0]

function FolderIcon({ size = 48 }) {
  if (folderArt) return <img src={folderArt} width={size} height={size} alt="" draggable={false} />
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M4 12h14l4 4h22v26H4z" fill="#e8c46a" stroke="#b8902f" strokeWidth="1.2" />
      <path d="M4 20h40l-3 22H4z" fill="#f8e08e" stroke="#b8902f" strokeWidth="1.2" />
      <rect x="14" y="8" width="18" height="16" fill="#fff" stroke="#9aa7bf" transform="rotate(-6 23 16)" />
    </svg>
  )
}

function Arrow({ dir }) {
  const rotate = { back: 180, forward: 0, up: -90 }[dir]
  return (
    <svg width="24" height="24" viewBox="0 0 22 22" aria-hidden="true" style={{ transform: `rotate(${rotate}deg)` }}>
      <circle cx="11" cy="11" r="9.5" fill="#3ea53e" stroke="#1f6d1f" />
      <path d="M5 11h9M11 6l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Badge({ color, children }) {
  return (
    <span className="px-badge-icon" style={{ background: color }} aria-hidden="true">
      {children}
    </span>
  )
}

function Panel({ title, children }) {
  const [open, setOpen] = useState(true)
  return (
    <section className="px-panel">
      <h3>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span>{title}</span>
          <span className="px-chevron">{open ? '⌃' : '⌄'}</span>
        </button>
      </h3>
      {open && <div className="px-panel-body">{children}</div>}
    </section>
  )
}

function Page({ project }) {
  return (
    <article className="px-page">
      <h1>{project.title}</h1>
      {(project.date || project.status) && (
        <p className="px-meta">
          {project.date && <span>{project.date}</span>}
          {project.status && <span className="px-status-chip">{project.status}</span>}
        </p>
      )}
      {project.stack.length > 0 && (
        <ul className="px-chips">
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      )}
      <h2>Context</h2>
      <p>{project.context}</p>
      <h2>What the project covers</h2>
      <ul className="px-bullets">
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {project.role && (
        <>
          <h2>My role</h2>
          <p>{project.role}</p>
        </>
      )}
      {project.result && (
        <>
          <h2>Result</h2>
          <p>{project.result}</p>
        </>
      )}
      {project.repo && (
        <p className="px-repo">
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            Visit the repository
          </a>
        </p>
      )}
    </article>
  )
}

/** XP-style folder window. Selecting a folder shows details; opening it shows the project page. */
function Projects({ windowId }) {
  const close = useWindowStore((state) => state.close)
  const [selected, setSelected] = useState(null)
  const [history, setHistory] = useState([null])
  const [index, setIndex] = useState(0)
  const [openMenu, setOpenMenu] = useState(null)
  const [view, setView] = useState('icons')
  const [typed, setTyped] = useState(null)
  const barRef = useRef(null)

  const current = history[index]
  const currentProject = projects.find((project) => project.id === current)
  const selectedProject = projects.find((project) => project.id === selected)
  const address = currentProject ? `${ROOT}\\${currentProject.name}` : ROOT

  useEffect(() => {
    if (!openMenu) return undefined
    function down(event) {
      if (!barRef.current?.contains(event.target)) setOpenMenu(null)
    }
    function key(event) {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [openMenu])

  function go(id) {
    if (id === current) return
    const next = [...history.slice(0, index + 1), id]
    setHistory(next)
    setIndex(next.length - 1)
    setTyped(null)
  }
  function back() {
    if (index > 0) {
      setIndex(index - 1)
      setTyped(null)
    }
  }
  function forward() {
    if (index < history.length - 1) {
      setIndex(index + 1)
      setTyped(null)
    }
  }
  function up() {
    if (current) go(null)
  }
  function submitAddress(event) {
    event.preventDefault()
    const text = (typed ?? '').trim().toLowerCase().replace(/^my projects[\\/]?/, '')
    const match = projects.find((project) => project.name.toLowerCase() === text || project.id === text)
    go(match ? match.id : null)
    setTyped(null)
  }
  function pick(id) {
    setOpenMenu(null)
    if (id === 'open' && selected) go(selected)
    else if (id === 'close') close(windowId)
    else if (id === 'icons' || id === 'list') setView(id)
  }
  function activate(id) {
    if (selected === id) go(id)
    else setSelected(id)
  }

  const menus = {
    File: [
      { id: 'open', label: 'Open', disabled: !selected || Boolean(current) },
      { id: 'close', label: 'Close' },
    ],
    View: [
      { id: 'icons', label: 'Icons', checked: view === 'icons' },
      { id: 'list', label: 'List', checked: view === 'list' },
    ],
  }

  return (
    <div className="px-root">
      <div className="px-menubar" ref={barRef}>
        {Object.entries(menus).map(([name, items]) => (
          <div className="px-menu" key={name}>
            <button
              type="button"
              className={openMenu === name ? 'px-menu-button open' : 'px-menu-button'}
              onClick={() => setOpenMenu(openMenu === name ? null : name)}
              onMouseEnter={() => openMenu && setOpenMenu(name)}
            >
              {name}
            </button>
            {openMenu === name && (
              <div className="px-dropdown" role="menu">
                {items.map((item) => (
                  <button
                    type="button"
                    role="menuitem"
                    key={item.id}
                    disabled={item.disabled}
                    onClick={() => pick(item.id)}
                  >
                    <span className="px-check">{item.checked ? '•' : ''}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="px-toolbar">
        <button type="button" onClick={back} disabled={index === 0} title="Back">
          <Arrow dir="back" />
          <span>Back</span>
        </button>
        <button type="button" onClick={forward} disabled={index >= history.length - 1} title="Forward">
          <Arrow dir="forward" />
        </button>
        <button type="button" onClick={up} disabled={!current} title="Up">
          <Arrow dir="up" />
        </button>
        <span className="px-sep" />
        <button type="button" onClick={() => go(null)} title="Show all projects">
          <FolderIcon size={22} />
          <span>All projects</span>
        </button>
      </div>

      <form className="px-address" onSubmit={submitAddress}>
        <label htmlFor={`px-addr-${windowId}`}>Address</label>
        <div className="px-address-box">
          <FolderIcon size={14} />
          <input
            id={`px-addr-${windowId}`}
            value={typed ?? address}
            onChange={(event) => setTyped(event.target.value)}
            onFocus={(event) => event.target.select()}
            spellCheck={false}
          />
        </div>
        <button type="submit" className="px-go">
          <span className="px-go-arrow">➜</span> Go
        </button>
      </form>

      <div className="px-body">
        <aside className="px-pane">
          <Panel title="Project Tasks">
            {current ? (
              <button type="button" className="px-link" onClick={up}>
                <Badge color="#3ea53e">←</Badge>Back to all projects
              </button>
            ) : (
              <button
                type="button"
                className="px-link"
                disabled={!selected}
                onClick={() => selected && go(selected)}
              >
                <Badge color="#3a78d8">▸</Badge>Open this project
              </button>
            )}
            <button type="button" className="px-link" onClick={() => launchById('resume')}>
              <Badge color="#8a6fd0">≡</Badge>Read my resume
            </button>
          </Panel>
          <Panel title="Other">
            <button type="button" className="px-link" onClick={() => launchById('experience')}>
              <Badge color="#d98a2b">★</Badge>Experience
            </button>
            <button type="button" className="px-link" onClick={() => launchById('mail')}>
              <Badge color="#3a78d8">✉</Badge>Contact me
            </button>
          </Panel>
          <Panel title="Details">
            {links.github?.url && (
              <a className="px-link" href={links.github.url} target="_blank" rel="noopener noreferrer">
                <Badge color="#24292f">G</Badge>My GitHub
              </a>
            )}
            {links.linkedin?.url && (
              <a className="px-link" href={links.linkedin.url} target="_blank" rel="noopener noreferrer">
                <Badge color="#0a66c2">in</Badge>My LinkedIn
              </a>
            )}
            {(current ? currentProject : selectedProject) && (
              <p className="px-note">
                <b>{(current ? currentProject : selectedProject).name}</b>
                <br />
                {(current ? currentProject : selectedProject).blurb}
              </p>
            )}
          </Panel>
        </aside>

        <div className="px-main" onClick={(event) => event.target === event.currentTarget && !current && setSelected(null)}>
          {currentProject ? (
            <Page project={currentProject} />
          ) : (
            GROUPS.map((group) => (
              <section key={group} className="px-group">
                <h2>{group}</h2>
                <ul className={view === 'list' ? 'px-files list' : 'px-files'}>
                  {projects
                    .filter((project) => project.group === group)
                    .map((project) => (
                      <li key={project.id}>
                        <button
                          type="button"
                          className={selected === project.id ? 'px-file selected' : 'px-file'}
                          onClick={() => activate(project.id)}
                          onDoubleClick={() => go(project.id)}
                        >
                          <FolderIcon size={view === 'list' ? 16 : 48} />
                          <span>{project.name}</span>
                        </button>
                      </li>
                    ))}
                </ul>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Projects