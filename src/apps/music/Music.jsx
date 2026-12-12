import { music } from '../../content/music.js'
import { spotifyEmbed } from '../../os/spotify.js'

/** Media Player style window around a Spotify playlist embed. */
function Music() {
  const embed = spotifyEmbed(music.playlist)

  return (
    <div className="wmp">
      <header className="wmp-top">
        <span className="wmp-logo">Media Player</span>
        <span className="wmp-now">
          <b>{music.nowPlaying}</b>
          <small>{music.tagline}</small>
        </span>
      </header>
      <div className="wmp-stage">
        {embed ? (
          <iframe
            className="wmp-embed"
            src={embed}
            title="Spotify playlist"
            height="352"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        ) : (
          <p className="wmp-empty">No playlist yet.</p>
        )}
      </div>
      <footer className="wmp-foot">
        <span>{music.note}</span>
        {music.playlist && (
          <a href={music.playlist} target="_blank" rel="noopener noreferrer">{music.openLabel}</a>
        )}
      </footer>
    </div>
  )
}

export default Music