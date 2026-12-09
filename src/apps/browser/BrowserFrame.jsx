import { useEffect, useRef, useState } from 'react'
import { getIconSource } from '../../os/icons.js'
import { useWindowStore } from '../../windows/windowStore.js'

const flagSource = getIconSource('mail-flag')
const ieSource = getIconSource('explorer')
const MENUS = ['File', 'Edit', 'View', 'Insert', 'Format', 'Tools', 'Help']
const SIZES = { Smaller: 0.9, Medium: 1, Larger: 1.15 }

/** Pull the path out of whatever the visitor typed in the address bar. */
function toPath(typed, domain) {
  const clean = typed.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '')
  if (!clean.startsWith(domain)) return null
  return clean.slice(domain.length).replace(/^\/+|\/+$/g, '')
}

/**
 * Old-browser shell: menu bar, address bar, page area, status bar.
 * The page itself comes from `render(path, tools)`, so Experience, Projects and
 * Community can all live in the same frame.
 * @param {{ windowId: string, domain: string, pages: { path: string, label: string }[],
 *   render: (path: string, tools: { go: (path: string) => void, hover: (text: string) => void }) => import('react').ReactNode,
 *   onEmail?: () => void, initialPath?: string }} props
 */
function BrowserFrame({ windowId, domain, pages, render, onEmail, initialPath = '' }) {
  const close = useWindowStore((state) => state.close)
  const toggleMaximise = useWindowStore((state) => state.toggleMaximise)
  const maximised = useWindowStore((state) => state.windows.find((win) => win.id === windowId)?.maximised)
  const [path, setPath] = useState(initialPath)
  const [typed, setTyped] = useState(initialPath ? `${domain}/${initialPath}` : domain)
  const [size, setSize] = useState('Medium')
  const [openMenu, setOpenMenu] = useState(null)
  const [status, setStatus] = useState('Done')
  const [reload, setReload] = useState(0)
  const barRef = useRef(null)
  const pageRef = useRef(null)

  useEffect(() => {
    if (!openMenu) return undefined
    function handlePointerDown(event) {
      if (!barRef.current?.contains(event.target)) setOpenMenu(null)
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openMenu])

  useEffect(() => {
    pageRef.current?.scrollTo({ top: 0 })
  }, [path, reload])

  const addressOf = (target) => (target ? `${domain}/${target}` : domain)

  function go(target) {
    setPath(target)
    setTyped(addressOf(target))
    setStatus('Done')
    setOpenMenu(null)
  }

  function submitAddress(event) {
    event.preventDefault()
    const target = toPath(typed, domain)
    if (target === null) {
      setStatus('Only this site is available here.')
      setTyped(addressOf(path))
      return
    }
    go(target)
  }

  function pick(id) {
    setOpenMenu(null)
    if (id === 'close') close(windowId)
    else if (id === 'copy') document.execCommand('copy')
    else if (id === 'select-all') {
      const selection = window.getSelection()
      if (pageRef.current && selection) selection.selectAllChildren(pageRef.current)
    } else if (id === 'refresh') setReload((value) => value + 1)
    else if (id === 'maximise') toggleMaximise(windowId)
    else if (id === 'email') onEmail?.()
    else if (id === 'home') go('')
    else if (id === 'help') setStatus('Click the links on the left to move around. The address bar works too.')
    else if (id.startsWith('size:')) setSize(id.slice(5))
    else if (id.startsWith('page:')) go(id.slice(5))
  }

  const menuItems = {
    File: [{ id: 'close', label: 'Close' }],
    Edit: [{ id: 'copy', label: 'Copy' }, { id: 'select-all', label: 'Select All' }],
    View: [{ id: 'refresh', label: 'Refresh' }, { id: 'maximise', label: maximised ? 'Restore window' : 'Maximize window' }],
    Insert: onEmail ? [{ id: 'email', label: 'E-mail me...' }] : [],
    Format: Object.keys(SIZES).map((name) => ({ id: `size:${name}`, label: `${name} text`, checked: size === name })),
    Tools: [{ id: 'home', label: 'Home page' }],
    Help: [{ id: 'help', label: 'About this page' }],
  }

  const known = pages.some((entry) => entry.path === path)

  return (
    <div className="browser" style={{ '--page-scale': SIZES[size] }}>
      <div className="browser-menubar" ref={barRef} role="menubar">
        {MENUS.map((name) => (
          <div className="browser-menu" key={name}>
            <button
              aria-expanded={openMenu === name}
              aria-haspopup="menu"
              className={`browser-menu-button${openMenu === name ? ' is-open' : ''}`}
              disabled={menuItems[name].length === 0}
              onClick={() => setOpenMenu((current) => (current === name ? null : name))}
              role="menuitem"
              type="button"
            >
              {name}
            </button>
            {openMenu === name && (
              <div className="browser-dropdown" role="menu">
                {menuItems[name].map((item) => (
                  <button
                    className={item.checked ? 'is-checked' : undefined}
                    key={item.id}
                    onClick={() => pick(item.id)}
                    role="menuitem"
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        <span className="browser-flag">{flagSource && <img src={flagSource} alt="" draggable="false" />}</span>
      </div>

      <form className="browser-address" onSubmit={submitAddress}>
        <label htmlFor={`${windowId}-address`}>Address</label>
        <div className="browser-address-box">
          {ieSource && <img src={ieSource} alt="" draggable="false" />}
          <input
            autoComplete="off"
            id={`${windowId}-address`}
            onChange={(event) => setTyped(event.target.value)}
            onFocus={(event) => event.target.select()}
            spellCheck={false}
            value={typed}
          />
          <button
            aria-expanded={openMenu === 'addresses'}
            aria-label="Show pages"
            className="browser-drop"
            onClick={() => setOpenMenu((current) => (current === 'addresses' ? null : 'addresses'))}
            type="button"
          >
            <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="#4d6185" strokeWidth="2" /></svg>
          </button>
          {openMenu === 'addresses' && (
            <div className="browser-dropdown browser-dropdown-wide" role="menu">
              {pages.map((entry) => (
                <button key={entry.path} onClick={() => pick(`page:${entry.path}`)} role="menuitem" type="button">
                  {addressOf(entry.path)}
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="browser-go" type="submit">
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <rect width="18" height="18" rx="2" fill="#3f9f3f" />
            <path d="M4 9h9M9 5l4 4-4 4" fill="none" stroke="#fff" strokeWidth="2" />
          </svg>
          <span>Go</span>
        </button>
        <div className="browser-links">
          <button
            aria-expanded={openMenu === 'links'}
            aria-haspopup="menu"
            onClick={() => setOpenMenu((current) => (current === 'links' ? null : 'links'))}
            type="button"
          >
            Links <span aria-hidden="true">»</span>
          </button>
          {openMenu === 'links' && (
            <div className="browser-dropdown browser-dropdown-right" role="menu">
              {pages.map((entry) => (
                <button key={entry.path} onClick={() => pick(`page:${entry.path}`)} role="menuitem" type="button">
                  {entry.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </form>

      <div className="browser-page" ref={pageRef}>
        <div key={`${path}-${reload}`}>{render(known ? path : null, { go, hover: setStatus })}</div>
      </div>

      <div className="browser-status">
        {ieSource && <img src={ieSource} alt="" draggable="false" />}
        <span>{status}</span>
      </div>
    </div>
  )
}

export default BrowserFrame