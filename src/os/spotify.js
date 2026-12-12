/**
 * Turns a Spotify playlist, album or track link into its embed address.
 * Anything that is not a Spotify link gives null, so nothing else can ever be put in an iframe.
 */
export function spotifyEmbed(url) {
  const match = /^https:\/\/open\.spotify\.com\/(playlist|album|track)\/([A-Za-z0-9]+)/.exec((url ?? '').trim())
  return match ? `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0` : null
}