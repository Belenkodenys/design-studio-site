'use client'

import { useEffect, useRef } from 'react'

// Branding gallery with the home-page card mechanic: every picture is its own
// sticky full-screen panel; pictures are grouped into rows of 3 / 4 / 5 (by
// screen width) that keep each picture's own aspect ratio. The first picture
// of a row owns the white panel; the following ones sit on transparent panels
// and roll up over it until the row is complete — then the next row's white
// panel rolls over everything. Phones: one picture per screen, full width.
export default function BrandingStack({ items }) {
  const ref = useRef(null)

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
      const W = vw * (phone ? 0.92 : 0.94), G = vw * (phone ? 0 : 0.03), HMAX = vh * (phone ? 0.72 : 0.78)
      const panels = Array.from(root.children)
      for (let s = 0; s < panels.length; s += perRow) {
        const row = panels.slice(s, s + perRow)
        // slot ratio capped: very wide logotypes are letter-boxed inside a 2.2:1 slot
        const ars = row.map((p) => Math.min(2.2, Math.max(0.6, parseFloat(p.dataset.ar) || 1)))
        const sum = ars.reduce((a, b) => a + b, 0)
        const h = Math.min(HMAX, (W - G * (row.length - 1)) / sum)
        const total = sum * h + G * (row.length - 1)
        let x = (vw - total) / 2
        const top = (vh - h) / 2
        row.forEach((p, i) => {
          const w = ars[i] * h
          const f = p.firstElementChild
          f.style.cssText = `width:${w}px;height:${h}px;left:${x}px;top:${top}px;`
          p.classList.toggle('brs-second', i > 0)
          x += w + G
        })
      }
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
          <div className="brs-frame">
            <img
              src={g.src}
              srcSet={g.src.endsWith('.svg') ? undefined : `${g.src.replace('-cut.webp', '-cut-m.webp')} 1000w, ${g.src} 2200w`}
              sizes="(max-width: 600px) 92vw, 30vw"
              alt={g.alt}
              loading={i < 3 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
