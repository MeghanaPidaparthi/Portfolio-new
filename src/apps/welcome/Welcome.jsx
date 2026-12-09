import { useEffect, useState } from 'react'
import { welcome } from '../../content/welcome.js'
import { launchById } from '../../os/launch.js'
import { getIconSource } from '../../os/icons.js'
import { useWindowStore } from '../../windows/windowStore.js'
import GreenArrow from './GreenArrow.jsx'

const bannerFiles = import.meta.glob('../../assets/welcome/banner.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})
const bannerSrc = Object.values(bannerFiles)[0]

export const WELCOME_SEEN_KEY = 'welcome-seen'

function Welcome({ windowId }) {
  const close = useWindowStore((state) => state.close)
  const [step, setStep] = useState(0) // 0 is the hello page, 1 to N are the tour pages
  const { tour, labels } = welcome
  const page = step === 0 ? null : tour[step - 1]
  const iconSource = page ? getIconSource(page.icon) : undefined
  const isLast = step === tour.length

  useEffect(() => {
    try {
      window.sessionStorage.setItem(WELCOME_SEEN_KEY, '1')
    } catch {
      // Storage can be blocked. The welcome window then simply shows again next login.
    }
  }, [])

  function next() {
    if (isLast) close(windowId)
    else setStep(step + 1)
  }

  return (
    <div className="welcome">
      <div className="welcome-main">
        <div className="welcome-banner" aria-hidden="true">
          {bannerSrc && <img src={bannerSrc} alt="" draggable="false" />}
        </div>
        <div className="welcome-content">
          {page ? (
            <>
              <h1 className="welcome-tour-heading">
                {iconSource && <img src={iconSource} alt="" width="32" height="32" draggable="false" />}
                {page.heading}
              </h1>
              <p className="welcome-intro">{page.text}</p>
              <p className="welcome-open">
                <GreenArrow />
                <button className="welcome-link" onClick={() => launchById(page.open)} type="button">
                  {labels.openApp}
                </button>
              </p>
            </>
          ) : (
            <>
              <h1>{welcome.heading}</h1>
              <p className="welcome-intro">{welcome.intro}</p>
              <ul className="welcome-list">
                {welcome.items.map((item) => (
                  <li key={item.label}>
                    <GreenArrow />
                    {item.open ? (
                      <button className="welcome-link" onClick={() => launchById(item.open)} type="button">
                        {item.label}
                      </button>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <div className="welcome-footer">
        <span className="welcome-step">{step === 0 ? '' : `${step} of ${tour.length}`}</span>
        <button className="xp-btn" onClick={() => setStep(step - 1)} disabled={step === 0} type="button">
          {labels.back}
        </button>
        <button className="xp-btn is-default" onClick={next} type="button" autoFocus>
          {isLast ? labels.finish : labels.next}
        </button>
        <button className="xp-btn" onClick={() => close(windowId)} type="button">
          {labels.cancel}
        </button>
      </div>
    </div>
  )
}

export default Welcome