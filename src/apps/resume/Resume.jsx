import { useEffect, useRef, useState } from 'react'
import { resume } from '../../content/resume.js'
import { links } from '../../content/links.js'
import { useWindowStore } from '../../windows/windowStore.js'

const SIZES = { Smaller: 0.9, Normal: 1, Larger: 1.15 }
const pdfUrl = `${import.meta.env.BASE_URL}${resume.pdfFile}`

function Entry({ item }) {
  return (
    <div className="rs-entry">
      <div className="rs-row">
        <strong>{item.title}</strong>
        {item.dates && <span>{item.dates}</span>}
      </div>
      {(item.org || item.status || item.detail || item.stack) && (
        <div className="rs-sub">
          {[item.org, item.detail, item.status, item.stack].filter(Boolean).join(' | ')}
        </div>
      )}
      {item.bullets && (
        <ul>
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Block({ title, children }) {
  return (
    <section className="rs-block">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

/** Resume viewer in a text-editor window. The download is the plain ATS-friendly PDF. */
function Resume({ windowId }) {
  const close = useWindowStore((state) => state.close)
  const [size, setSize] = useState('Normal')
  const [openMenu, setOpenMenu] = useState(null)
  const [pdfReady, setPdfReady] = useState(false)
  const barRef = useRef(null)
  const pageRef = useRef(null)
  const downloadRef = useRef(null)

  // Only offer the download once the PDF is really there (a dev server answers any URL with 200).
  useEffect(() => {
    let cancelled = false
    fetch(pdfUrl, { method: 'HEAD' })
      .then((response) => {
        const type = response.headers.get('content-type') ?? ''
        if (!cancelled) setPdfReady(response.ok && type.includes('pdf'))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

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

  function pick(id) {
    setOpenMenu(null)
    if (id === 'download') downloadRef.current?.click()
    else if (id === 'close') close(windowId)
    else if (id === 'copy') document.execCommand('copy')
    else if (id === 'select-all') {
      const selection = window.getSelection()
      if (pageRef.current && selection) selection.selectAllChildren(pageRef.current)
    } else if (id.startsWith('size:')) setSize(id.slice(5))
  }

  const menus = {
    File: [
      { id: 'download', label: 'Download PDF', disabled: !pdfReady },
      { id: 'close', label: 'Close' },
    ],
    Edit: [{ id: 'copy', label: 'Copy' }, { id: 'select-all', label: 'Select All' }],
    View: Object.keys(SIZES).map((name) => ({ id: `size:${name}`, label: `${name} text`, checked: size === name })),
  }

  return (
    <div className="rs" style={{ '--rs-scale': SIZES[size] }}>
      <div className="rs-menubar" ref={barRef} role="menubar">
        {Object.entries(menus).map(([name, items]) => (
          <div className="rs-menu" key={name}>
            <button
              aria-expanded={openMenu === name}
              aria-haspopup="menu"
              className={`rs-menu-button${openMenu === name ? ' is-open' : ''}`}
              onClick={() => setOpenMenu((current) => (current === name ? null : name))}
              role="menuitem"
              type="button"
            >
              {name}
            </button>
            {openMenu === name && (
              <div className="rs-dropdown" role="menu">
                {items.map((item) => (
                  <button
                    className={item.checked ? 'is-checked' : undefined}
                    disabled={item.disabled}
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
      </div>

      <div className="rs-toolbar">
        <a
          aria-disabled={!pdfReady}
          className={`rs-download${pdfReady ? '' : ' is-disabled'}`}
          download={resume.pdfFile}
          href={pdfReady ? pdfUrl : undefined}
          onClick={(event) => {
            if (!pdfReady) event.preventDefault()
          }}
          ref={downloadRef}
          title={pdfReady ? 'Save the PDF to this device' : 'The PDF has not been added yet'}
        >
          Download PDF
        </a>
        <span className="rs-hint">The PDF is the plain, ATS-friendly version.</span>
      </div>

      <div className="rs-desk">
        <article className="rs-page" ref={pageRef}>
          <h1>{resume.name}</h1>
          <p className="rs-contact">
            <a href={`mailto:${resume.email}`}>{resume.email}</a>
            {[links.linkedin, links.github]
              .filter((link) => link.url)
              .map((link) => (
                <span key={link.label}>
                  {' | '}
                  <a href={link.url} rel="noopener noreferrer" target="_blank">{link.label}</a>
                </span>
              ))}
          </p>

          <Block title="Education">
            {resume.education.map((item) => (
              <Entry item={item} key={item.title} />
            ))}
          </Block>
          <Block title="Technical Experience">
            {resume.experience.map((item) => (
              <Entry item={item} key={item.title} />
            ))}
          </Block>
          <Block title="Projects">
            {resume.projects.map((item) => (
              <Entry item={item} key={item.title} />
            ))}
          </Block>
          <Block title="Leadership & Community">
            {resume.leadership.map((item) => (
              <Entry item={item} key={item.title} />
            ))}
          </Block>
          <Block title="Skills">
            {resume.skills.map(([label, value]) => (
              <p className="rs-skill" key={label}>
                <strong>{label}:</strong> {value}
              </p>
            ))}
          </Block>
          <Block title="Certifications & Achievements">
            <p>{resume.certifications.join('; ')}</p>
          </Block>
        </article>
      </div>
    </div>
  )
}

export default Resume