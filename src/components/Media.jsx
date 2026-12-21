import { MEDIA } from '../config'

// Shows the file set in config.js MEDIA, or a labelled placeholder until one is added.
export default function Media({ id, ratio = '16 / 9', className = '' }) {
  const m = MEDIA[id]
  if (!m) return null
  const isVideo = id.startsWith('video')
  const style = { aspectRatio: ratio }

  if (m.src) {
    return (
      <div className={`media reveal ${className}`} style={style}>
        {isVideo ? (
          <video src={m.src} poster={m.poster || undefined} autoPlay muted loop playsInline controls preload="metadata" />
        ) : (
          <img src={m.src} alt={m.alt || ''} loading="lazy" />
        )}
      </div>
    )
  }

  return (
    <div className={`media media-empty reveal ${className}`} style={style}>
      <div>
        <strong>{m.label}</strong>
        <span>{isVideo ? 'MP4 video' : 'Image'} · {ratio.replace(/\s/g, '')}</span>
        <code>config.js → MEDIA.{id}</code>
      </div>
    </div>
  )
}
