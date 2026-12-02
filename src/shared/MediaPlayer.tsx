import { useEffect, useState } from 'react'
import { MdOutlineAddPhotoAlternate } from 'react-icons/md'
import type { Ad } from '../hooks/GET/usePanel'

const ERROR_SKIP_MS = 1500 // a broken file is skipped after a short pause (not in a tight loop)
const VIDEO_MAX_SECONDS = 600 // a video that stalls (network, broken file) can't freeze the screen

// plays the ads in order, forever: an image stays `seconds`, a video plays to its end.
// a new list from the server takes over at the next ad. both fill the zone (object-fit: cover):
// upload ads made for this ratio and nothing is cut off
export default function MediaPlayer({ ads }: { ads: Ad[] }) {
  // `turn` grows forever; the ad is turn % length, and the key changes even when one ad repeats
  const [turn, setTurn] = useState(0)
  const ad = ads.length ? ads[turn % ads.length] : null
  const next = () => setTurn((t) => t + 1)

  // images move on after `seconds`; videos on `ended`, with a watchdog in case one stalls
  const kind = ad?.kind
  const seconds = ad?.seconds ?? 0
  useEffect(() => {
    if (!kind) return
    const delay = kind === 'image' ? Math.max(seconds, 1) : VIDEO_MAX_SECONDS
    const t = setTimeout(() => setTurn((n) => n + 1), delay * 1000)
    return () => clearTimeout(t)
  }, [kind, seconds, turn])

  const skip = () => setTimeout(next, ERROR_SKIP_MS)

  if (!ad) {
    return (
      <section className="zone media media-empty">
        <MdOutlineAddPhotoAlternate className="media-empty-icon" />
        <p className="media-empty-text">Reklama joyi</p>
      </section>
    )
  }

  return (
    <section className="zone media">
      {ad.kind === 'video' ? (
        <video key={turn} className="media-item" src={ad.src} autoPlay muted playsInline onEnded={next} onError={skip} />
      ) : (
        <img key={turn} className="media-item" src={ad.src} alt={ad.title} onError={skip} />
      )}
      <span className="media-label">Reklama</span>
    </section>
  )
}
