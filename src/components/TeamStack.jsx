'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import './TeamStack.css'

// Team as a deck of portrait cards. The active portrait sits upright in the
// middle; the next ones fan out behind it to the right, slightly rotated and
// smaller; the previous ones lie to the left. Moving on, the active card
// slides left and the next one glides forward on top of it. Drag / swipe,
// arrows, dots, keyboard; auto-advance pauses while hovered or dragging.
export default function TeamStack({ people = [], interval = 3200 }) {
  const n = people.length
  const [i, setI] = useState(0)
  const [drag, setDrag] = useState(0)
  const [paused, setPaused] = useState(false)
  const dragging = useRef(null)
  const [cur, setCur] = useState({ x: 0, y: 0, left: false, on: false })
  const go = useCallback((k) => setI(((k % n) + n) % n), [n])
  // The stage is stretched exactly from the left edge of the screen to the right one, wherever
  // the text column it sits in happens to be.
  const stageRef = useRef(null)
  useEffect(() => {
    const st = stageRef.current
    if (!st) return
    const fit = () => {
      // the stage keeps the width of its column (a 100vw box inside the text column pushed the
      // whole column wider); the cards are shifted so the deck is centred on the screen instead
      const r = st.getBoundingClientRect()
      const vw = document.documentElement.clientWidth
      st.style.setProperty('--team-vw', `${vw}px`)
      st.style.setProperty('--team-shift', `${(vw / 2 - (r.left + r.width / 2)).toFixed(1)}px`)
    }
    fit()
    window.addEventListener('resize', fit)
    const ro = new ResizeObserver(fit)
    if (st.parentElement) ro.observe(st.parentElement)
    return () => { window.removeEventListener('resize', fit); ro.disconnect() }
  }, [])

  useEffect(() => {
    if (n < 2 || paused) return
    const t = setInterval(() => setI((v) => (v + 1) % n), interval)
    return () => clearInterval(t)
  }, [n, paused, interval])

  const onDown = (e) => { dragging.current = { x: e.clientX }; setPaused(true); e.currentTarget.setPointerCapture?.(e.pointerId) }
  const onMove = (e) => { if (!dragging.current) return; setDrag(e.clientX - dragging.current.x) }
  const onUp = (e) => {
    if (!dragging.current) return
    const d = drag
    dragging.current = null
    setDrag(0)
    if (d < -50) go(i + 1)
    else if (d > 50) go(i - 1)
    else if (Math.abs(d) < 6 && e && e.pointerType === 'mouse') {
      // a plain click: left half → previous, right half → next (as in the galleries)
      const r = e.currentTarget.getBoundingClientRect()
      if (e.clientX - r.left < r.width / 2) go(i - 1); else go(i + 1)
    }
    setTimeout(() => setPaused(false), 1500)
  }
  const onKey = (e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1) }

  if (!n) return null
  const active = people[i]

  return (
    <section className="team" aria-labelledby="team-title">
      <div className="team-head">
        <h2 id="team-title" className="team-title">The Team</h2>
        <p className="team-sub">Architects, designers, project managers, FF&amp;E</p>
      </div>

      <div
        ref={stageRef}
        className={`team-stage${dragging.current ? ' is-dragging' : ''}`}
        onPointerDown={onDown}
        onPointerMove={(e) => { onMove(e); if (e.pointerType === 'mouse') { const r = e.currentTarget.getBoundingClientRect(); setCur({ x: e.clientX - r.left, y: e.clientY - r.top, left: e.clientX - r.left < r.width / 2, on: true }) } }}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => { if (!dragging.current) setPaused(false); setCur((c) => ({ ...c, on: false })) }}
        onKeyDown={onKey}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Team members"
      >
        <div className={`team-cursor${cur.on ? ' is-on' : ''}${cur.left ? ' is-left' : ''}`} style={{ left: cur.x, top: cur.y }} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 12 12" fill="currentColor"><path d="M8.8 3.7L12 6.2 8.8 8.8v-2H0V5.6h8.8z" /></svg>
        </div>
        {people.map((p, k) => {
          // signed distance from the active card, wrapped so the deck is a ring
          let d = k - i
          if (d > n / 2) d -= n
          if (d < -n / 2) d += n
          const ad = Math.abs(d)
          const narrow = typeof window !== 'undefined' && window.innerWidth <= 720
          // wide screens: the deck fans out to both edges of the screen
          const far = narrow ? 4 : Math.max(1, Math.min(4, Math.floor((n - 1) / 2)))   // fewer in view, further apart
          const vis = ad <= far
          const side = d === 0 ? 0 : d > 0 ? 1 : -1
          const dragPart = d === 0 ? drag * 0.9 : drag * 0.35
          const shift = narrow
            ? `translateX(${d * 70 + dragPart}%)`
            : `translateX(calc(${d} * (var(--team-vw, 100vw) - var(--team-cw)) / ${2 * far})) translateX(${dragPart}%)`
          const rot = d * (narrow ? 4 : 3) + (d === 0 ? drag * 0.04 : 0)
          const sc = 1 - ad * (narrow ? 0.09 : 0.055)
          const z = 100 - ad
          return (
            <figure
              key={p.photo}
              className={`team-card${d === 0 ? ' is-active' : ''}${side < 0 ? ' is-past' : ''}`}
              style={{
                transform: `translate(-50%, -50%) ${shift} rotate(${rot}deg) scale(${sc})`,
                zIndex: z,
                opacity: vis ? 1 - ad * (narrow ? 0.18 : 0.1) : 0,
                pointerEvents: vis ? 'auto' : 'none',
                transition: dragging.current ? 'none' : undefined
              }}
              aria-hidden={d !== 0}
              onClick={() => { if (d !== 0 && Math.abs(drag) < 4) go(k) }}
            >
              <img src={p.photo} alt={p.name ? `${p.name} — ${p.role}, Belenko Design Studio` : 'Belenko Design Studio team member, Barcelona'} loading="lazy" draggable={false} />
              {p.name && (
                <figcaption>
                  <span className="team-name">{p.name}</span>
                  {p.role && <span className="team-role">{p.role}</span>}
                </figcaption>
              )}
            </figure>
          )
        })}
      </div>

      <div className="team-caption" aria-live="polite">
        <span className="team-caption-name">{active.name || '\u00a0'}</span>
        {active.role && <span className="team-caption-role">{active.role}</span>}
      </div>

    </section>
  )
}
