import { getIconSource } from '../../os/icons.js'

/**
 * Back / Forward / Up arrow for the folder-style windows (Projects, My Pictures).
 * To use your own art, put these files in src/assets/icons/ (png, svg or webp):
 *   xp-back, xp-forward, xp-up
 * Any that are missing fall back to the drawn green arrow below.
 */
function XpArrow({ dir, size = 24 }) {
  const own = getIconSource(`xp-${dir}`)
  if (own) return <img src={own} width={size} height={size} alt="" draggable={false} />

  const rotate = { back: 180, forward: 0, up: -90 }[dir]
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true" style={{ transform: `rotate(${rotate}deg)` }}>
      <circle cx="11" cy="11" r="9.5" fill="#3ea53e" stroke="#1f6d1f" />
      <path d="M5 11h9M11 6l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default XpArrow