'use client'

import { useEffect } from 'react'

// Laptop/desktop: the elements matched by `selector` bob with the mouse wheel — each one
// on screen springs up/down a little on every scroll step, with its own phase, and settles
// back when the scrolling stops (the same "rubber band" as the cards on the home page).
// The element itself needs: translate: 0 var(--bob, 0px); and a springy transition on it.
export default function WheelBob({ selector }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, lastY = window.scrollY, vel = 0
    const tick = () => {
      raf = 0
      const list = Array.from(document.querySelectorAll(selector))
      if (window.innerWidth < 721) { list.forEach((f) => f.style.setProperty('--bob', '0px')); return }
      const vh = window.innerHeight
      vel *= 0.86
      list.forEach((f, i) => {
        const r = f.getBoundingClientRect()
        if (r.bottom < -80 || r.top > vh + 80) { if (f.style.getPropertyValue('--bob')) f.style.setProperty('--bob', '0px'); return }
        const ph = (i % 5) * 0.7
        const dy = Math.max(-26, Math.min(26, vel * 0.22)) * (1 + 0.35 * Math.sin(ph))
        f.style.setProperty('--bob', `${dy.toFixed(1)}px`)
      })
      if (Math.abs(vel) > 0.3) raf = requestAnimationFrame(tick)
      else list.forEach((f) => f.style.setProperty('--bob', '0px'))
    }
    const onScroll = () => {
      const y = window.scrollY
      vel = Math.max(-240, Math.min(240, vel + (y - lastY)))
      lastY = y
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [selector])
  return null
}
