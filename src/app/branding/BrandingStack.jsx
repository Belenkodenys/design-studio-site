'use client'

import { useEffect, useRef, useState } from 'react'

// Branding gallery with the home-page card mechanic: every picture is its own
// sticky full-screen panel; pictures are grouped into rows of 3 / 4 / 5 (by
// screen width) that keep each picture's own aspect ratio. The first picture
// of a row owns the white panel; the following ones sit on transparent panels
// and roll up over it until the row is complete — then the next row's white
// panel rolls over everything. Phones: one picture per screen, full width.
export default function BrandingStack({ items }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(-1)
  const [cur, setCur] = useState({ x: 0, y: 0, left: false, on: false })
  const [drag, setDrag] = useState({ on: false, dx: 0 })
  const touch = useRef(null)
  const swiped = useRef(false)
  // Sliding: first animate the track one screen over (settle), then — once the
  // transition has finished — swap the index and snap the track back without
  // animation. That is what makes the move read as a real slide and not a jump.
  const [settle, setSettle] = useState(0)        // -1 | 0 | 1 : where the track is heading
  const [snap, setSnap] = useState(false)        // true while repositioning without transition
  const busy = useRef(false)
  const SLIDE_MS = 600
  const step = (d) => {
    if (busy.current) return
    busy.current = true
    setSettle(d)
    // Finalise on a timer (not transitionend): a touch during the slide, or a
    // slide that ends exactly where it started, must never leave us stuck.
    setTimeout(() => {
      setSnap(true)
      setOpen((v) => (v + d + items.length) % items.length)
      setSettle(0)
      requestAnimationFrame(() => requestAnimationFrame(() => { setSnap(false); busy.current = false }))
    }, SLIDE_MS + 30)
  }

  // Gentle wave while scrolling: every picture bobs and tilts a little, each
  // with its own phase, driven by the scroll position (still when you stop).
  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = () => {
      raf = 0
      const y = window.scrollY, vh = window.innerHeight
      const panels = root.querySelectorAll('.brs-item')
      panels.forEach((p, i) => {
        const img = p.querySelector('.brs-frame img')
        if (!img) return
        const r = p.getBoundingClientRect()
        if (r.bottom < -100 || r.top > vh + 100) return
        // t: 1 when the panel is just entering from below, 0 once it is stuck
        const t = Math.min(1, Math.max(0, r.top / vh))
        const e = t * t
        const solo = p.classList.contains('brs-solo')
        const dir = i % 2 ? 1 : -1
        const ph = i * 0.9
        const wy = Math.sin(y / 140 + ph) * 14
        const wr = Math.sin(y / 220 + ph) * 2.4
        const scale = 1 - (solo ? 0.28 : 0.16) * e
        const rot = wr + dir * (solo ? 5 : 9) * e
        const dx = dir * (solo ? 0 : 80) * e
        const dy = wy + (solo ? 120 : 60) * e
        img.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        img.style.opacity = (1 - 0.6 * e).toFixed(3)
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    window.addEventListener('scroll', onScroll, { passive: true })
    tick()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [items])

  // Lightbox: Esc closes, arrows move; page scroll locked while open.
  useEffect(() => {
    if (open < 0) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1)
      if (e.key === 'ArrowRight') setOpen((v) => (v + 1) % items.length)
      if (e.key === 'ArrowLeft') setOpen((v) => (v - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open, items.length])

  // body { overflow-x: hidden } (site default) turns <body> into a scroll
  // container and kills position: sticky; the home page switches it to clip,
  // and so does this page while mounted.
  useEffect(() => {
    document.documentElement.classList.add('sticky-page')
    return () => document.documentElement.classList.remove('sticky-page')
  }, [])

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let raf = 0
    const layout = () => {
      const vw = window.innerWidth, vh = window.innerHeight
      const phone = vw <= 600
      const perRow = phone ? 1 : vw < 1200 ? 3 : vw < 1800 ? 4 : 5
      const W = vw * (phone ? 1 : 0.94), G = vw * (phone ? 0 : 0.03), HMAX = vh * (phone ? 0.9 : 0.78)
      const panels = Array.from(root.children)
      // rhythm: two ordinary rows, then one picture alone on a full screen
      const groups = []
      for (let s = 0, k = 0; s < panels.length; k++) {
        const n = phone ? 1 : (k % 3 === 2 ? 1 : perRow)
        groups.push(panels.slice(s, s + n)); s += n
      }
      groups.forEach((row) => {
        const solo = !phone && row.length === 1
        const hmax = solo ? vh * 0.9 : HMAX
        // slot ratio capped: very wide logotypes are letter-boxed inside a 2.2:1 slot
        const ars = row.map((p) => Math.min(2.2, Math.max(0.6, parseFloat(p.dataset.ar) || 1)))
        const sum = ars.reduce((a, b) => a + b, 0)
        const h = Math.min(hmax, (W - G * (row.length - 1)) / sum)
        const total = sum * h + G * (row.length - 1)
        let x = (vw - total) / 2
        const top = (vh - h) / 2
        row.forEach((p, i) => {
          const w = ars[i] * h
          const f = p.firstElementChild
          f.style.cssText = `width:${w}px;height:${h}px;left:${x}px;top:${top}px;`
          p.classList.toggle('brs-second', i > 0)
          p.classList.toggle('brs-solo', solo)
          x += w + G
        })
      })
    }
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout) }
    run()
    window.addEventListener('resize', run)
    return () => { window.removeEventListener('resize', run); cancelAnimationFrame(raf) }
  }, [items])

  return (
    <div ref={ref} className="brs" aria-label="Branding gallery">
      {items.map((g, i) => (
        <div key={g.src} className="brs-item" data-ar={g.ar || 1}>
          <div className="brs-frame" role="button" tabIndex={0} aria-label={`Open: ${g.alt}`} onClick={() => setOpen(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(i) } }}>
            <img
              src={g.src}
              srcSet={g.src.endsWith('.svg') ? undefined : `${g.src.replace('-cut.webp', '-cut-m.webp')} 1000w, ${g.src} 2200w`}
              sizes="(max-width: 600px) 100vw, 94vw"
              alt={g.alt}
              loading={i < 3 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
            />
            {g.credit && <span className="brs-credit">{g.credit}</span>}
          </div>
        </div>
      ))}
      {open >= 0 && (
        <div
          className={`brl${drag.on ? ' is-dragging' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={items[open].alt}
          onMouseMove={(e) => setCur({ x: e.clientX, y: e.clientY, left: e.clientX < window.innerWidth / 2, on: true })}
          onMouseLeave={() => setCur((c) => ({ ...c, on: false }))}
          onClick={(e) => {
            if (e.target.closest('.brl-close')) return
            if (swiped.current) { swiped.current = false; return }
            if (e.clientX < window.innerWidth / 2) step(-1)
            else step(1)
          }}
          onTouchStart={(e) => {
            if (e.touches.length !== 1 || busy.current) return
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now(), axis: null }
            setDrag({ on: true, dx: 0 })
          }}
          onTouchMove={(e) => {
            const t = touch.current
            if (!t) return
            if (busy.current) return
            const dx = e.touches[0].clientX - t.x, dy = e.touches[0].clientY - t.y
            if (!t.axis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) t.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
            if (t.axis === 'x') setDrag({ on: true, dx: dx * 0.85 })
          }}
          onTouchEnd={(e) => {
            const t = touch.current
            touch.current = null
            if (!t) { setDrag({ on: false, dx: 0 }); return }
            if (busy.current) { setDrag({ on: false, dx: 0 }); return }
            const dx = e.changedTouches[0].clientX - t.x
            const fast = Math.abs(dx) / Math.max(1, Date.now() - t.t) > 0.5
            if (t.axis === 'x' && (Math.abs(dx) > 60 || (fast && Math.abs(dx) > 20))) {
              swiped.current = true
              step(dx < 0 ? 1 : -1)
            } else if (t.axis === 'x' && Math.abs(dx) > 6) {
              swiped.current = true
            }
            setDrag({ on: false, dx: 0 })
          }}
        >
          <div className={`brl-track${snap ? ' is-snap' : ''}`} style={{ transform: `translate3d(calc(${-100 - settle * 100}vw + ${drag.dx}px), 0, 0)` }}>
            {[-1, 0, 1].map((k) => {
              const it = items[(open + k + items.length) % items.length]
              return (
                <figure key={k} className="brl-slide" aria-hidden={k !== 0}>
                  <img src={it.src} alt={k === 0 ? it.alt : ''} draggable={false} />
                </figure>
              )
            })}
          </div>
          {items[open].credit && <span className="brl-credit">{items[open].credit}</span>}
          <button type="button" className="brl-close" aria-label="Close" onClick={() => setOpen(-1)}>×</button>
          <div className="brl-counter">{open + 1} / {items.length}</div>
          <div className={`brl-cursor${cur.on ? ' is-on' : ''}${cur.left ? ' is-left' : ''}`} style={{ left: cur.x, top: cur.y }} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 12 12" fill="currentColor"><path d="M8.8 3.7L12 6.2 8.8 8.8v-2H0V5.6h8.8z" /></svg>
          </div>
        </div>
      )}
    </div>
  )
}
