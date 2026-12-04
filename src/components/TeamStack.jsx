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
  const go = useCallback((k) => setI(((k % n) + n) % n), [n])

  useEffect(() => {
    if (n < 2 || paused) return
    const t = setInterval(() => setI((v) => (v + 1) % n), interval)
    return () => clearInterval(t)
  }, [n, paused, interval])

  const onDown = (e) => { dragging.current = { x: e.clientX }; setPaused(true); e.currentTarget.setPointerCapture?.(e.pointerId) }
  const onMove = (e) => { if (!dragging.current) return; setDrag(e.clientX - dragging.current.x) }
  const onUp = () => {
    if (!dragging.current) return
    const d = drag
    dragging.current = null
    setDrag(0)
    if (d < -50) go(i + 1)
    else if (d > 50) go(i - 1)
    setTimeout(() => setPaused(false), 1500)
  }
  const onKey = (e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1) }

  if (!n) return null
  const active = people[i]

  return (
    <section className="team" aria-labelledby="team-title">
      <div className="team-head">
        <h2 id="team-title" className="team-title">The Team</h2>
        <p className="team-sub">Architects, designers, brand strategists and producers — in Barcelona and on site.</p>
      </div>

      <div
        className={`team-stage${dragging.current ? ' is-dragging' : ''}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => { if (!dragging.current) setPaused(false) }}
        onKeyDown={onKey}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Team members"
      >
        {people.map((p, k) => {
          // signed distance from the active card, wrapped so the deck is a ring
          let d = k - i
          if (d > n / 2) d -= n
          if (d < -n / 2) d += n
          const ad = Math.abs(d)
          const vis = ad <= 3
          const side = d === 0 ? 0 : d > 0 ? 1 : -1
          const dx = d * 54 + (d === 0 ? drag * 0.9 : drag * 0.35)
          const rot = d * 6 + (d === 0 ? drag * 0.04 : 0)
          const sc = 1 - ad * 0.08
          const z = 100 - ad
          return (
            <figure
              key={p.name}
              className={`team-card${d === 0 ? ' is-active' : ''}${side < 0 ? ' is-past' : ''}`}
              style={{
                transform: `translate(-50%, -50%) translateX(${dx}%) rotate(${rot}deg) scale(${sc})`,
                zIndex: z,
                opacity: vis ? 1 - ad * 0.22 : 0,
                pointerEvents: vis ? 'auto' : 'none',
                transition: dragging.current ? 'none' : undefined
              }}
              aria-hidden={d !== 0}
              onClick={() => { if (d !== 0 && Math.abs(drag) < 4) go(k) }}
            >
              <img src={p.photo} alt={`${p.name} — ${p.role}, Belenko Design Studio`} loading="lazy" draggable={false} />
              <figcaption>
                <span className="team-name">{p.name}</span>
                {p.role && <span className="team-role">{p.role}</span>}
              </figcaption>
            </figure>
          )
        })}
      </div>

      <div className="team-caption" aria-live="polite">
        <span className="team-caption-name">{active.name}</span>
        {active.role && <span className="team-caption-role">{active.role}</span>}
      </div>

      <div className="team-nav">
        <button type="button" className="team-arrow" onClick={() => go(i - 1)} aria-label="Previous">&larr;</button>
        <div className="team-dots">
          {people.map((p, k) => (
            <button key={p.name} type="button" className={`team-dot${k === i ? ' is-on' : ''}`} onClick={() => go(k)} aria-label={p.name} />
          ))}
        </div>
        <button type="button" className="team-arrow" onClick={() => go(i + 1)} aria-label="Next">&rarr;</button>
      </div>
    </section>
  )
}
