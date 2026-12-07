'use client'

import { useEffect, useRef } from 'react'

// Full-screen film: starts by itself (muted, looped). If the phone refuses autoplay
// (iOS Low Power Mode), the first touch anywhere on the page starts it.
export default function SixthKeyFilm() {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const start = () => {
      if (!v.paused) return
      v.muted = true
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    }
    start()
    const events = ['touchend', 'click', 'keydown']
    events.forEach((n) => document.addEventListener(n, start, { passive: true }))
    const onVis = () => { if (!document.hidden) start() }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      events.forEach((n) => document.removeEventListener(n, start))
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return (
    <video
      ref={ref}
      className="sk-video"
      src="/sixth-key/sixth-key-miami-film.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label="Sixth Key Miami — film"
    />
  )
}
