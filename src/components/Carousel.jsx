import { useEffect, useRef, useState } from 'react'
import { CAROUSELS } from '../config'

// Swipeable carousel. Fill images in config.js → CAROUSELS.
export default function Carousel({ id, ratio = '4 / 5', autoplay = true }) {
  const c = CAROUSELS[id]
  const track = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const filled = !!c && c.images.length > 0
  const slides = !c ? [] : filled ? c.images : Array.from({ length: c.placeholders || 4 })
  const count = slides.length

  const go = (i) => {
    const el = track.current
    if (!el) return
    const n = (i + count) % count
    const child = el.children[n]
    if (child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  // keep dots in sync with swipe position
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const w = el.children[0]?.getBoundingClientRect().width || 1
      setActive(Math.round(el.scrollLeft / (w + 14)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // auto-advance once real images are in
  useEffect(() => {
    if (!filled || !autoplay || paused || count < 2) return
    const t = setInterval(() => go(active + 1), 3500)
    return () => clearInterval(t)
  })

  if (!c) return null

  return (
    <div
      className="carousel reveal"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      aria-roledescription="carousel" aria-label={c.label}
    >
      <div className="car-track" ref={track}>
        {slides.map((src, i) => (
          <div className={`car-slide ${filled ? '' : 'media-empty'}`} style={{ aspectRatio: ratio }} key={i}>
            {filled ? (
              <img src={src} alt="" loading="lazy" />
            ) : (
              <div>
                <strong>{c.label}</strong>
                <span>Slide {i + 1} · {ratio.replace(/\s/g, '')}</span>
                <code>CAROUSELS.{id}</code>
              </div>
            )}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          <button className="car-btn prev" onClick={() => go(active - 1)} aria-label="Previous">‹</button>
          <button className="car-btn next" onClick={() => go(active + 1)} aria-label="Next">›</button>
          <div className="car-dots">
            {slides.map((_, i) => (
              <button key={i} className={i === active ? 'on' : ''} onClick={() => go(i)} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
