'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { sections } from './sections'
import { homeFaq } from './homeFaq'
import SiteTopBar from '@/components/SiteTopBar'
import ProposalFooter from './ProposalFooter'
import Portfolio from '../../../components/Portfolio'
import './ClientLanding.css'
import './layout-left.css'
import FounderBlock from '@/components/FounderBlock'

const rotatingWords = ['restaurants', 'hotels', 'cafés', 'shops', 'bars']
const longestRotatingWord = rotatingWords.reduce(
  (a, b) => (b.length > a.length ? b : a),
  ''
)

function RotatingWord() {
  const [idx, setIdx] = useState(0)
  const [prevIdx, setPrevIdx] = useState(null)
  const idxRef = useRef(0)

  useEffect(() => {
    const id = setInterval(() => {
      const current = idxRef.current
      const next = (current + 1) % rotatingWords.length
      idxRef.current = next
      setPrevIdx(current)
      setIdx(next)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (prevIdx === null) return
    const t = setTimeout(() => setPrevIdx(null), 700)
    return () => clearTimeout(t)
  }, [prevIdx, idx])

  return (
    <span className="proposal-rotator">
      <span className="proposal-rotator-spacer">{longestRotatingWord}</span>
      {prevIdx !== null && (
        <span
          key={`out-${prevIdx}`}
          className="proposal-rotator-word proposal-rotator-out"
        >
          {rotatingWords[prevIdx]}
        </span>
      )}
      <span
        key={`in-${idx}`}
        className="proposal-rotator-word proposal-rotator-in"
      >
        {rotatingWords[idx]}
      </span>
    </span>
  )
}

function GlitchButton() {
  const [isGlitching, setIsGlitching] = useState(false)
  const timeoutRef = useRef(null)
  const audioRef = useRef(null)

  // Pre-load the audio file the moment the component mounts so playback is
  // instant on the first click (no network fetch / decode latency on tap).
  useEffect(() => {
    const audio = new Audio('/fun-music.mp3')
    audio.preload = 'auto'
    audio.volume = 0.85
    audio.load()
    audioRef.current = audio
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (audioRef.current) {
        try { audioRef.current.pause() } catch (_) {}
        audioRef.current = null
      }
    }
  }, [])

  const startGlitchAudio = () => {
    const audio = audioRef.current
    if (!audio) return
    try { audio.currentTime = 0 } catch (_) {}
    audio.play().catch(() => {})
  }

  const trigger = () => {
    if (isGlitching) return
    setIsGlitching(true)
    document.documentElement.classList.add('is-glitching')
    // Inject disco-ball lights overlay
    let disco = document.getElementById('proposal-disco-overlay')
    if (!disco) {
      disco = document.createElement('div')
      disco.id = 'proposal-disco-overlay'
      disco.className = 'proposal-disco-overlay'
      disco.innerHTML = `
        <div class="proposal-disco-lights"></div>
        <div class="proposal-disco-lights proposal-disco-lights--alt"></div>
        <div class="proposal-disco-ball">
          <div class="proposal-disco-ball-inner"></div>
        </div>
      `
      document.body.appendChild(disco)
    }
    startGlitchAudio()
    timeoutRef.current = setTimeout(() => {
      document.documentElement.classList.remove('is-glitching')
      const overlay = document.getElementById('proposal-disco-overlay')
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay)
      setIsGlitching(false)
      if (audioRef.current) {
        try {
          audioRef.current.pause()
          audioRef.current.currentTime = 0
        } catch (_) {}
      }
      timeoutRef.current = null
    }, 5500)
  }

  return (
    <button
      type="button"
      onClick={trigger}
      className={`proposal-glitch-btn${isGlitching ? ' is-pressed' : ''}`}
      aria-label="Fun"
    >
      <img src="/fun-button.png" alt="FUN" draggable="false" />
    </button>
  )
}

function StudioGallery({ slides, bare = false, className = '' }) {
  const [current, setCurrent] = useState(0)
  const [leaving, setLeaving] = useState(null)
  const [direction, setDirection] = useState(null)
  const [cursor, setCursor] = useState(null)
  const touchStartXRef = useRef(null)
  const touchStartYRef = useRef(null)
  const horizontalLockRef = useRef(null)
  const galleryRef = useRef(null)
  const currentRef = useRef(0)
  const leaveTimerRef = useRef(null)

  const advance = useCallback((dir) => {
    const N = slides.length
    if (N <= 1) return
    const cur = currentRef.current
    const next = dir === 'next' ? (cur + 1) % N : (cur - 1 + N) % N
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
    setLeaving(cur)
    setDirection(dir)
    setCurrent(next)
    currentRef.current = next
    leaveTimerRef.current = setTimeout(() => {
      setLeaving(null)
      setDirection(null)
      leaveTimerRef.current = null
    }, 700)
  }, [slides.length])

  // Preload only the current slide and its immediate neighbours. Eagerly
  // decoding every slide blows up memory on mobile (dozens of ~2000px images
  // at ~10MB decoded each), which crashes the tab. The window keeps a handful
  // of images alive — enough for smooth next/prev transitions.
  useEffect(() => {
    const N = slides.length
    if (!N) return
    const idxs = [current, (current + 1) % N, (current - 1 + N) % N]
    idxs.forEach((i) => {
      const img = new window.Image()
      img.src = slides[i]
    })
  }, [current, slides])


  // Non-passive touch listeners so we can preventDefault during horizontal drag
  useEffect(() => {
    const el = galleryRef.current
    if (!el) return

    const onTouchStart = (e) => {
      const t = e.touches?.[0]
      if (!t) return
      touchStartXRef.current = t.clientX
      touchStartYRef.current = t.clientY
      horizontalLockRef.current = null
    }
    const onTouchMove = (e) => {
      const sx = touchStartXRef.current
      const sy = touchStartYRef.current
      if (sx == null || sy == null) return
      const t = e.touches?.[0]
      if (!t) return
      const dx = t.clientX - sx
      const dy = t.clientY - sy
      if (horizontalLockRef.current == null) {
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
          horizontalLockRef.current = Math.abs(dx) > Math.abs(dy)
        }
      }
      if (horizontalLockRef.current) {
        e.preventDefault()
      }
    }
    const onTouchEnd = (e) => {
      const sx = touchStartXRef.current
      const sy = touchStartYRef.current
      if (sx != null && sy != null) {
        const t = e.changedTouches?.[0]
        if (t) {
          const dx = t.clientX - sx
          const dy = t.clientY - sy
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            advance(dx < 0 ? 'next' : 'prev')
          }
        }
      }
      touchStartXRef.current = null
      touchStartYRef.current = null
      horizontalLockRef.current = null
    }
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    el.addEventListener('touchcancel', onTouchEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [advance])

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    advance(x > rect.width / 2 ? 'next' : 'prev')
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      dir: e.clientX - rect.left > rect.width / 2 ? 'next' : 'prev',
    })
  }
  const handleMouseLeave = () => setCursor(null)

  const gallery = (
    <div
      ref={galleryRef}
      className={`studio-gallery${className ? ' ' + className : ''}`}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {slides.map((src, i) => {
        const N = slides.length
        let cls = 'studio-gallery-slide'
        if (src.includes('studio-gallery-00')) cls += ' studio-gallery-slide-cover'
        if (i === current) {
          if (direction === 'next') cls += ' studio-gallery-slide-enter-next'
          else if (direction === 'prev') cls += ' studio-gallery-slide-enter-prev'
          else cls += ' is-current'
        } else if (i === leaving) {
          cls += direction === 'next' ? ' studio-gallery-slide-leave-next' : ' studio-gallery-slide-leave-prev'
        } else {
          cls += ' is-hidden'
        }
        // Only paint the current slide, the one leaving, and the immediate
        // neighbours. Slides outside this window carry no background-image so
        // the browser never decodes them — keeps mobile memory bounded.
        const inWindow =
          i === current ||
          i === leaving ||
          i === (current + 1) % N ||
          i === (current - 1 + N) % N
        const inlineStyle = inWindow ? { backgroundImage: `url(${src})` } : undefined
        return (
          <div
            key={i}
            className={cls}
            style={inlineStyle}
          />
        )
      })}
      {cursor && (
        <div
          className="studio-gallery-cursor"
          style={{ left: cursor.x, top: cursor.y }}
          aria-hidden="true"
        >
          {cursor.dir === 'next' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="13 6 19 12 13 18"></polyline>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="11 6 5 12 11 18"></polyline>
            </svg>
          )}
        </div>
      )}
    </div>
  )

  return bare ? gallery : <div className="studio-gallery-pin">{gallery}</div>
}

const BELLA_SLIDES = [
  '/projects/belenko-interior-design-bella-cover2.jpg',
  '/projects/belenko-interior-design-bella-4.jpg',
  '/projects/belenko-interior-design-bella-8.jpg',
  '/projects/belenko-interior-design-bella-1.jpg',
  '/projects/belenko-interior-design-bella-3.jpg',
  '/projects/belenko-interior-design-bella-5.jpg',
  '/projects/belenko-interior-design-bella-2.jpg',
  '/projects/belenko-interior-design-bella-6.jpg',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-01.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-02.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-03.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-04.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-05.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-06.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-07.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-08.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-09.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-10.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-11.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-12.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-13.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-14.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-15.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-17.webp',
  '/projects/belenko-design-barcelona-restaurant-interior-design-bella-dnipro-24.webp',
]

function MissionScrollReveal({ text }) {
  const ref = useRef(null)
  const orderRef = useRef([])

  useEffect(() => {
    if (!ref.current) return

    const letters = ref.current.querySelectorAll('.mission-letter')
    // Assign each letter a stable random reveal threshold in [0, 1]
    orderRef.current = Array.from(letters).map(() => Math.random())

    let rafId = null
    let lastProgress = -1
    const els = letters
    const update = () => {
      rafId = null
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // Nothing to do while the paragraph is far below or already fully revealed above.
      if (rect.top > vh * 1.5 && lastProgress === 0) return
      const start = vh
      const end = vh * 0.2
      const raw = (start - rect.top) / Math.max(1, start - end)
      const progress = Math.round(Math.max(0, Math.min(1, raw)) * 200) / 200
      if (progress === lastProgress) return
      lastProgress = progress
      // Per-letter reveal: each letter fades in over a short window centered
      // on its random threshold so the order looks scattered, not sequential.
      const window_ = 0.18
      els.forEach((el, i) => {
        const threshold = orderRef.current[i] ?? Math.random()
        const startAt = threshold * (1 - window_)
        const endAt = startAt + window_
        const p = Math.max(0, Math.min(1, (progress - startAt) / Math.max(0.0001, endAt - startAt)))
        el.style.opacity = String(p)
      })
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <p ref={ref} className="proposal-mission">
      {text.split(/(\s+)/).map((part, i) => {
        if (/^\s+$/.test(part)) return ' '
        return (
          <span key={i} className="mission-word">
            {part.split('').map((char, ci) => (
              <span key={ci} className="mission-letter">{char}</span>
            ))}
          </span>
        )
      })}
    </p>
  )
}

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Studio mission statement followed by the full About content (studio story,
// principles and stats from the earlier site) — always expanded, no toggle.
export function StudioMission({ more = false, setMore = () => {}, founder = null, compact = false, alwaysOpen = false }) {
  const open = alwaysOpen || more
  const heroRef = useRef(null)
  // Home card (desktop): text sits to the right, overlapping the team photo;
  // on scroll the photo drifts up faster than the text (simple parallax).
  useEffect(() => {
    if (!compact) return
    const el = heroRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const photo = el.querySelector('.proposal-mission-photo')
    const text = el.querySelector('.proposal-mission')
    let raf = 0
    const tick = () => {
      raf = 0
      if (window.innerWidth < 721) { photo.style.transform = ''; text.style.transform = ''; return }
      const r = el.getBoundingClientRect(), vh = window.innerHeight
      if (r.bottom < -200 || r.top > vh + 200) return
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))) - 0.5
      // photo races up and shrinks slightly; text lags behind and drifts right
      photo.style.transform = `translate3d(0, ${(-p * 620).toFixed(1)}px, 0) scale(${(1 - Math.abs(p) * 0.1).toFixed(3)})`
      text.style.transform = `translate3d(${(40 + p * 420).toFixed(1)}px, ${(p * 200).toFixed(1)}px, 0)`
    }
    const run = () => { if (!raf) raf = requestAnimationFrame(tick) }
    window.addEventListener('scroll', run, { passive: true })
    window.addEventListener('resize', run)
    tick()
    return () => { window.removeEventListener('scroll', run); window.removeEventListener('resize', run); cancelAnimationFrame(raf) }
  }, [compact])
  const photo = (
    <figure className="proposal-mission-photo">
      <img
        src="/belenko-design-barcelona-interior-design-studio-team-meeting.webp"
        srcSet="/belenko-design-barcelona-interior-design-studio-team-meeting-m.webp 800w, /belenko-design-barcelona-interior-design-studio-team-meeting.webp 1122w"
        sizes="(max-width: 720px) 100vw, 1100px"
        width="1122"
        height="1402"
        alt="Belenko Design Studio team — international restaurant architects and hospitality designers in the Barcelona office"
        loading="lazy"
      />
    </figure>
  )
  const text = (
    <p className="proposal-mission" lang="en">
      Barcelona-based, award-winning international hospitality studio. Through guest journey design, we create venues worldwide where interior, brand, and customer experience come together to make people fall in love — and come back
    </p>
  )
  return (
    <div className={`proposal-mission-block is-open${compact ? ' is-compact' : ''}`}>
      <h2 className="proposal-accordion-title proposal-about-title">About</h2>
      {compact ? (
        <div className="proposal-mission-hero" ref={heroRef}>
          {photo}
          {text}
          <Link href="/about" className="proposal-mission-about-link">About the studio &rarr;</Link>
        </div>
      ) : text}

      <div
        id="proposal-mission-details"
        className="proposal-mission-details is-open"
      >
        <div className="proposal-mission-details-inner">
          {!compact && photo}
          {founder}
          {!compact && !alwaysOpen && (
            <button
              type="button"
              className={`proposal-mission-more-btn${more ? ' is-open' : ''}`}
              aria-expanded={more}
              aria-controls="proposal-mission-more"
              onClick={() => setMore(!more)}
            >
              {more ? 'Show less' : 'Read more'}
              <span aria-hidden="true">{more ? '↑' : '↓'}</span>
            </button>
          )}
          {!compact && <div id="proposal-mission-more" className={`proposal-mission-fold${open ? ' is-open' : ''}`}>
          <div className="proposal-mission-fold-inner">
          <p>
            Belenko Design Studio is a hospitality interior design studio founded in Barcelona by architect Denys Belenko in 2000. In 27 years the studio has designed 250 restaurants, bars, cafés, hotels and beach clubs in 11 countries across Europe, the Caucasus and the United States — over 538,000 sq ft of venues, from concept and interior to brand, FF&amp;E and opening.
          </p>
          <p>
            Instead of simply decorating spaces, the team focuses on creating a unique atmosphere and emotional experience for every visitor.
          </p>
          <p>
            At the heart of every concept is the guest and their impressions, allowing the space to become a living story. Founder Denys Belenko emphasizes that their work is aimed at designing feelings, not just external aesthetics.
          </p>
          <p>
            At the same time, creative exploration is always balanced with commercial efficiency, ensuring that design serves specific business goals. This approach allows the team to create expressive and distinctive spaces that stand out from standard solutions.
          </p>

          <h3 className="proposal-mission-subhead">Studio Principles</h3>

          <div className="proposal-mission-principle">
            <h4>Scenario as Foundation</h4>
            <p>We don&rsquo;t start with blueprints — we start with a legend. For us, every interior is a material embodiment of a scenario. We design not just walls, but feelings and states of being within them.</p>
          </div>
          <div className="proposal-mission-principle">
            <h4>Guest at the Center</h4>
            <p>The core value of any business is the visitor&rsquo;s experience. We create spaces where people feel like the main character. We work to ensure guests immerse themselves in the atmosphere, find interest in details, and want to return again.</p>
          </div>
          <div className="proposal-mission-principle">
            <h4>Living History and Craftsmanship</h4>
            <p>A good place shouldn&rsquo;t look &ldquo;sterile&rdquo; or new. We value things crafted by hand — they have life and uniqueness that mass production can&rsquo;t replicate. This creates the feeling of a lived-in space with its own history and character.</p>
          </div>
          <div className="proposal-mission-principle">
            <h4>Natural Textures and Warm Light</h4>
            <p>We favor wood, stone, brick, and metal — materials that age beautifully over time. We avoid imitations and primarily use warm-spectrum lighting. This combination creates tangible comfort and a sense of stability.</p>
          </div>

          <div className="proposal-mission-stats">
            <div className="proposal-mission-stat">
              <span className="num">27</span>
              <span className="lbl">Years of experience</span>
              <span className="desc">In launching successful hospitality and food &amp; beverage venues</span>
            </div>
            <div className="proposal-mission-stat">
              <span className="num">28</span>
              <span className="lbl">Team members</span>
              <span className="desc">Architects, designers, brand strategists, creators, and producers</span>
            </div>
            <div className="proposal-mission-stat">
              <span className="num">250</span>
              <span className="lbl">Projects</span>
              <span className="desc">Completed in 11 countries, covering more than 538,000 sq ft of designed atmosphere</span>
            </div>
          </div>

          <blockquote className="proposal-mission-founder">
            <p>&ldquo;The most expensive thing in a restaurant is an empty table.&rdquo;</p>
            <cite>— Denys Belenko</cite>
          </blockquote>
          </div>
          </div>}
        </div>
      </div>
    </div>
  )
}

// Positioning statement: letters fly in from random directions when the slide
// scrolls into view (replays each time it re-enters).
function FlyInStatement({ lines, className = 'proposal-statement-text proposal-statement-text--bold' }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting && e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.6] })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  // Wave warp: once laid out, every letter gets its resting offset / tilt /
  // stretch from its position along the line, so the settled composition reads
  // as type flowing along a sine wave (the fly-in still lands on these values).
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      // Laptop/desktop only — the phone layout keeps its straight lines.
      if (window.innerWidth <= 720) {
        el.querySelectorAll('.proposal-flyin-ch').forEach((ch) => { ch.style.removeProperty('--wy'); ch.style.removeProperty('--wr'); ch.style.removeProperty('--ws') })
        return
      }
      const fs = parseFloat(getComputedStyle(el).fontSize) || 60
      const A = fs * 0.55          // wave amplitude
      const K = 18                 // max tilt, degrees
      const FREQ = 0.8             // periods across one line
      const PH0 = -0.7             // start below the axis, crest near the middle
      el.querySelectorAll('.proposal-flyin-line').forEach((line) => {
        const lr = line.getBoundingClientRect()
        if (!lr.width) return
        line.querySelectorAll('.proposal-flyin-ch').forEach((ch) => {
          const r = ch.getBoundingClientRect()
          const t = (r.left + r.width / 2 - lr.left) / lr.width
          const ph = 2 * Math.PI * FREQ * t + PH0
          const y = -A * Math.sin(ph)                      // up at the first crest, down at the end
          const rot = -K * Math.cos(ph)                    // follow the tangent
          const sy = 1 + 0.38 * Math.max(0, Math.sin(ph)) - 0.12 * Math.max(0, -Math.sin(ph))
          ch.style.setProperty('--wy', `${y.toFixed(1)}px`)
          ch.style.setProperty('--wr', `${rot.toFixed(1)}deg`)
          ch.style.setProperty('--ws', sy.toFixed(3))
        })
      })
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(apply).catch(() => {})
    return () => ro.disconnect()
  }, [lines])
  let k = 0
  return (
    <h2 ref={ref} className={`${className} proposal-flyin proposal-flyin--wave${on ? ' is-on' : ''}`} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span key={li} className="proposal-flyin-line" aria-hidden="true">
          {line.split(' ').map((word, wi) => (
            <span key={wi} className="proposal-flyin-word">
              {word.split('').map((ch, ci) => {
                const i = k++
                // deterministic pseudo-random offsets per letter
                const a = (i * 137.508) % 360
                const d = 70 + ((i * 53) % 90)
                const x = Math.round(Math.cos((a * Math.PI) / 180) * d)
                const y = Math.round(Math.sin((a * Math.PI) / 180) * d)
                const r = ((i * 29) % 41) - 20
                return (
                  <span key={ci} className="proposal-flyin-ch" style={{ '--dx': `${x}px`, '--dy': `${y}px`, '--dr': `${r}deg`, '--dl': `${i * 28}ms` }}>{ch}</span>
                )
              })}
            </span>
          ))}
        </span>
      ))}
    </h2>
  )
}


// Warped typographic statements: every glyph is its own PNG placed at its
// exact position in the poster composition (proportions preserved). Letters
// fly in and assemble while the panel is in view, and fly apart again as the
// next card slides over it. A "lens" follows the pointer — and sweeps across
// the composition while the page scrolls — magnifying the letters under it.
// Phones: the same warped cut-out composition, in normal flow (no fixed
// overlay, no pointer lens). The letters fly in from both sides when the block
// comes into view and fly out again when it leaves. Cheap: a single
// IntersectionObserver and CSS transitions.
function MobileWarped({ data, label }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting && e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.6] })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`mwarp${on ? ' is-on' : ''}`} style={{ aspectRatio: String(data.aspect) }} role="img" aria-label={label}>
      {data.letters.map((l, i) => (
        <img
          key={i}
          src={l.src}
          alt=""
          className="mwarp-letter"
          draggable={false}
          style={{
            left: `${l.x * 100}%`, top: `${l.y * 100}%`, width: `${l.w * 100}%`, height: `${l.h * 100}%`,
            '--dx': `${(i % 2 ? 1 : -1) * (60 + (i * 37) % 50)}vw`,
            '--dy': `${((i * 53) % 30) - 15}vh`,
            '--dr': `${((i * 29) % 40) - 20}deg`,
            '--dl': `${(i % 7) * 40}ms`
          }}
        />
      ))}
    </div>
  )
}

// Giant statement that fills the whole screen edge to edge and is revealed word by word:
// the panel stays pinned while the empty "hold" block after it scrolls past, and every
// step of that scroll (one turn of the wheel, one swipe) brings the next word up from
// below. Scrolling back takes them away again. Each line is fitted to the full width and
// to its share of the height, so the letters reach all four edges of the screen.
const WSTMT_HOLD = 2   // gestures the finished statement withstands before it is thrown apart

function WordsStatement({ desktop, phone, fit = true, logo = false, byLine = false, still = false }) {
  const ref = useRef(null)
  const [isPhone, setIsPhone] = useState(false)
  const [shown, setShown] = useState(0)
  const lines = isPhone ? phone : desktop
  const total = lines.reduce((n, l) => n + l.length, 0)
  // long statements come up a line per gesture, short ones a word per gesture
  const stopsKey = byLine ? lines.map((l) => l.length).join(',') : ''

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 720px)')
    const upd = () => setIsPhone(mql.matches)
    upd(); mql.addEventListener('change', upd)
    return () => mql.removeEventListener('change', upd)
  }, [])

  // fit: font size from the line height (capitals fill the line), then every line is
  // stretched or squeezed horizontally to the exact width of the screen
  useEffect(() => {
    const el = ref.current
    if (!el || !fit) return
    const panel = el.closest('.proposal-statement')
    let dead = false
    const fitNow = () => {
      if (dead) return
      // a margin around the statement: the letters stop short of the edges of the screen
      const padX = Math.round(Math.max(18, panel.clientWidth * 0.05))
      const padY = Math.round(Math.max(18, Math.min(panel.clientHeight, window.innerHeight || panel.clientHeight) * 0.06))
      el.style.boxSizing = 'border-box'
      el.style.padding = `${padY}px ${padX}px`
      // the panel is as tall as the largest phone viewport; the text keeps to the part that is visible now
      const visH = Math.min(panel.clientHeight, window.innerHeight || panel.clientHeight)
      el.style.height = `${visH}px`
      const W = panel.clientWidth - padX * 2, H = visH - padY * 2
      const rows = Array.from(el.querySelectorAll('.wstmt-line'))
      if (!W || !H || !rows.length) return
      const gap = Math.round(H * 0.012)
      const lineH = (H - gap * (rows.length - 1)) / rows.length
      const ctx = document.createElement('canvas').getContext('2d')
      ctx.font = "400 200px Anton, Oswald, Impact, sans-serif"
      const m = ctx.measureText('HEB')
      const cap = (m.actualBoundingBoxAscent || 146) / 200
      const fa = (m.fontBoundingBoxAscent || 235) / 200
      const fd = (m.fontBoundingBoxDescent || 66) / 200
      const F = lineH / cap
      el.style.fontSize = `${F.toFixed(2)}px`
      el.style.lineHeight = `${lineH.toFixed(2)}px`
      const shift = (cap / 2 - (fa - fd) / 2) * F
      rows.forEach((row, i) => {
        row.style.height = `${lineH.toFixed(2)}px`
        row.style.marginBottom = i < rows.length - 1 ? `${gap}px` : '0'
        const inner = row.firstElementChild
        inner.style.transform = 'none'
        const w = inner.getBoundingClientRect().width || 1
        inner.style.transform = `translateY(${shift.toFixed(2)}px) scaleX(${(W / w).toFixed(4)})`
      })
    }
    fitNow()
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNow)
    if (document.fonts && document.fonts.load) document.fonts.load("400 100px Anton").then(fitNow).catch(() => {})
    const ro = new ResizeObserver(fitNow)
    ro.observe(panel)
    window.addEventListener('resize', fitNow)
    return () => { dead = true; ro.disconnect(); window.removeEventListener('resize', fitNow) }
  }, [isPhone, fit])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const panel = el.closest('.proposal-statement')
    const hold = panel && panel.nextElementSibling
    if (!panel || !hold) { setShown(total); return }
    if (still) {
      // a still statement: the words are simply there — no word-by-word play, no page stop, no scatter.
      // Only the menu bar still steps aside while the statement is on the screen.
      setShown(total)
      const front = () => {
        const vh = window.innerHeight
        panel.classList.toggle('is-front', panel.getBoundingClientRect().top <= vh * 0.5 && hold.getBoundingClientRect().bottom > vh * 0.5)
      }
      front()
      window.addEventListener('scroll', front, { passive: true })
      window.addEventListener('resize', front)
      return () => { panel.classList.remove('is-front'); window.removeEventListener('scroll', front); window.removeEventListener('resize', front) }
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(total); return }
    const stops = []
    if (stopsKey) stopsKey.split(',').reduce((n, l) => { stops.push(n + Number(l)); return n + Number(l) }, 0)
    else for (let n = 1; n <= total; n += 1) stops.push(n)
    const nextStop = (c) => stops.find((s) => s > c) ?? total
    const prevStop = (c) => { let r = 0; for (const s of stops) if (s < c) r = s; return r }
    const END = total + 1 + WSTMT_HOLD   // 0…total: words come up one by one; then WSTMT_HOLD gestures only make the text spring; END: the words scatter and the next screen comes
    let raf = 0, lastY = window.scrollY, vel = 0
    let cur = 0             // position in the sequence, 0…END
    let dir = 0             // direction of the last real scroll: 1 down, -1 up
    let locked = false      // the page is held on this statement
    let done = false        // this statement has been passed (until the visitor scrolls back above it)
    let coolUntil = 0, gestureAt = 0   // a wheel gesture counts once (its inertia is ignored)
    let touchY = null
    let safety = 0
    let leaving = false     // the words are flying apart; gestures wait
    // A visitor who scrolls fast (looking for something further down) is simply let through:
    // no stop, the statement is just there. Someone who scrolls slowly, looking around, gets the
    // word-by-word play.
    let speed = 0, lastT = performance.now()   // recent peak scroll speed, px per ms
    let flick = false                          // phones: the last swipe was a quick flick (its momentum counts as fast)
    let touchT = 0, lastTouchEnd = 0
    let skipUp = false                         // passing back up in a hurry: no stop either
    const fastNow = () => flick || speed > Math.max(1.4, window.innerHeight * 0.0022)
    const root = document.documentElement
    const coarse = window.matchMedia('(pointer: coarse)').matches
    // time to read: once the whole statement is up it cannot be sent away before this many ms
    let fullAt = 0
    const READ = 400 + 25 * el.querySelectorAll('.wstmt-ch').length
    const show = (n) => { if (n === total && cur < total) fullAt = performance.now(); cur = n; setShown((s) => (s === n ? s : n)) }
    let nudgeT = 0
    const nudge = (n) => {
      el.style.setProperty('--wn', `${-(3 + n * 3.5)}vh`)
      clearTimeout(nudgeT)
      nudgeT = setTimeout(() => el.style.setProperty('--wn', '0px'), 190)
    }
    const kick = () => { vel = 150; if (!raf) raf = requestAnimationFrame(sync) }

    // The page stops on the statement: while it is locked nothing scrolls, and every separate
    // wheel turn or swipe brings up exactly one word. After the last word a few more gestures
    // only make the text spring, then the page is released.
    const pinY = () => Math.round(hold.getBoundingClientRect().top + window.scrollY - panel.offsetHeight)   // the panel exactly at the top of the screen
    let watchdog = 0
    const lock = () => {
      if (locked) return
      locked = true
      // Watchdog: whatever happens (missed touch events in an in-app browser, a stuck timer),
      // the page is never held on this statement for more than a few seconds.
      clearTimeout(watchdog)
      watchdog = setTimeout(() => {
        if (!locked) return
        leaving = false
        show(total)
        unlock(true)
        const y = Math.round(hold.getBoundingClientRect().bottom + window.scrollY)
        if (window.scrollY < y - 4) window.scrollTo({ top: y, behavior: 'smooth' })
      }, 5000)
      // the scroll that brought the visitor here (and its inertia) is spent on stopping
      gestureAt = performance.now(); coolUntil = gestureAt + 450
      dir = 0
      // touch screens: stop the page itself (and its momentum); with a mouse the wheel is simply swallowed
      if (coarse) root.style.overflow = 'hidden'
      window.scrollTo({ top: pinY(), behavior: 'instant' })   // at once: the page's CSS smooth scrolling must not turn the stop into a glide
    }
    function unlock(finished) {
      if (!locked) return
      locked = false
      clearTimeout(safety)
      clearTimeout(watchdog)
      root.style.overflow = ''
      dir = 0
      if (finished) done = true
    }
    // forward: the next word comes up; when the whole statement has been read, one more gesture
    // throws the words apart in all directions and the next screen slides in.
    // back: the words fly together again, then leave one per gesture.
    const step = (fwd) => {
      if (leaving) return
      // still reading: the text only hops, nothing leaves yet
      if (coarse && fwd && cur >= total && performance.now() < fullAt + READ) { nudge(1); return }
      if (fwd) {
        const was = cur
        if (cur < total) show(nextStop(cur))
        else show(END)                         // the statement is complete: the very next gesture sends it away (phones too — extra "hold" hops read as a frozen page)
        // the statement is complete but not leaving yet: it hops up (higher each time) and falls
        // back — a hint to keep scrolling
        if (was >= total && cur < END) nudge(cur - total)
        else kick()
        if (cur >= END) {
          // the page stays put while the words fly apart, and only then the next screen slides in
          leaving = true
          clearTimeout(safety)
          safety = setTimeout(() => {
            leaving = false
            if (!locked) return
            unlock(true)
            if (cur < END) return
            const y = Math.round(hold.getBoundingClientRect().bottom + window.scrollY)
            if (window.scrollY < y - 4) window.scrollTo({ top: y, behavior: 'smooth' })
          }, 320)
        }
      } else {
        clearTimeout(safety)
        if (cur > total) show(cur - 1)
        else if (cur === total) {
          // going back up from the complete statement: the letters fly off the top, then the page moves up
          show(-1)
          leaving = true
          safety = setTimeout(() => {
            leaving = false
            if (!locked) return
            const y = Math.max(0, pinY() - window.innerHeight)
            done = false
            unlock(false)
            window.scrollTo({ top: y, behavior: 'smooth' })
          }, 1300)
          return
        }
        else if (cur > 0) show(prevStop(cur))
        vel = -150; if (!raf) raf = requestAnimationFrame(sync)
        if (cur <= 0) { done = false; unlock(false) }
      }
    }

    function sync() {
      raf = 0
      const vh = window.innerHeight
      const pr = panel.getBoundingClientRect()
      const hr = hold.getBoundingClientRect()
      if (dir > 0) skipUp = false
      if (pr.top > vh * 0.6 && !locked) { done = false; skipUp = false; show(0) }                                        // back above the section: start over
      else if (!locked && dir < 0 && cur === total && pr.top > vh * 0.12) show(-1)                                         // passing back up without the play: the letters fly off the top
      else if (!locked && done && dir > 0 && cur < 0 && pr.top < vh * 0.12) show(total)                                    // …and turned round again: the statement is back
      else if (coarse && !locked && !done && dir > 0 && pr.top < vh * 0.55 && hr.top > vh * 0.35 && fastNow()) { done = true; show(total) }   // fast scroll down: let through, the statement is simply there
      else if (!locked && !done && dir > 0 && pr.top <= 1 && hr.top > vh * 0.35) { const hurry = fastNow(); lock(); if (!coarse || hurry) show(total); else if (cur < 1) show(stops[0]) }       // slow arrival from above: hold the page, first word
      else if (!locked && done && dir < 0 && cur >= END && hr.bottom > vh * 0.2 && hr.top < vh - 2) show(total)             // coming back up: the letters gather again as soon as the card shows
      else if (!locked && done && !skipUp && dir < 0 && hr.top >= vh - 2) {                                             // back from below
        if (fastNow() || pr.top > vh * 0.2) { skipUp = true; show(total) }                                              // in a hurry: let through
        else { lock(); if (cur >= total) show(total) }                                                                  // slowly: hold it again, words leave one by one
      }
      else if (!locked && done && dir > 0 && cur === total && hr.bottom < vh * 0.85) show(END)                             // passing on without the play: the letters fly apart as the next screen comes
      else if (!locked && !done && dir > 0 && hr.top <= vh * 0.35) { done = true; if (cur < total) show(total) }        // carried past without stopping
      // the page was moved some other way (keyboard, scrollbar): let go, keep the words as they are
      if (locked && !coarse && Math.abs(window.scrollY - pinY()) > vh * 0.25) {
        const below = window.scrollY > pinY()
        unlock(false)
        done = below
      }
      // the menu bar stays away while this statement is on the screen
      panel.classList.toggle('is-front', pr.top <= vh * 0.5 && hr.bottom > vh * 0.5)
      // rubber band: while the page is moving (or on every gesture) the statement is dragged
      // a little and stretched, then springs back
      vel *= 0.84
      const seen = pr.top < vh && pr.bottom > 0
      const v = seen ? Math.max(-1, Math.min(1, vel / 160)) : 0
      el.style.setProperty('--wb', `${(v * 34).toFixed(1)}px`)
      el.style.setProperty('--ws', (1 + Math.abs(v) * 0.09).toFixed(3))
      el.style.setProperty('--wk', `${(v * -3).toFixed(2)}deg`)
      if (Math.abs(vel) > 0.4) raf = requestAnimationFrame(sync)
      else { el.style.setProperty('--wb', '0px'); el.style.setProperty('--ws', '1'); el.style.setProperty('--wk', '0deg') }
    }
    const on = () => {
      const y = window.scrollY
      vel = Math.max(-260, Math.min(260, vel + (y - lastY)))
      const now = performance.now()
      const dt = Math.max(4, now - lastT)
      speed = dt > 250 ? 0 : Math.max(Math.abs(y - lastY) / dt, speed * 0.8)
      lastT = now
      if (y !== lastY && !locked) dir = y > lastY ? 1 : -1
      lastY = y
      if (!raf) raf = requestAnimationFrame(sync)
    }
    const onWheel = (e) => {
      if (!locked || !e.deltaY) return
      if (e.cancelable) e.preventDefault()
      const now = performance.now()
      // the same gesture still rolling (inertia) — an endless spin counts again every 0.9 s
      if (now < coolUntil && now - gestureAt < 900) { coolUntil = Math.max(coolUntil, now + 140); return }
      coolUntil = now + 420
      gestureAt = now
      step(e.deltaY > 0)
    }
    const onTouchStart = (e) => { touchY = e.touches[0].clientY; touchT = performance.now(); flick = false }
    const onTouchMove = (e) => {
      if (!locked || touchY === null) return
      if (e.cancelable) e.preventDefault()                  // the page does not move under the finger
    }
    const onTouchEnd = (e) => {
      if (touchY === null) return
      const t0 = e.changedTouches && e.changedTouches[0]
      const dy = t0 ? touchY - t0.clientY : 0               // > 0: swipe up (page would go down)
      touchY = null
      // a quick flick, or swipes coming one right after another: the visitor is in a hurry
      const now = performance.now()
      const v = Math.abs(dy) / Math.max(30, now - touchT)
      flick = !locked && Math.abs(dy) > 30 && (v > 1.2 || (v > 0.5 && now - lastTouchEnd < 600))
      lastTouchEnd = now
      if (!locked) return
      if (dy > 24) step(true)                               // swipe up — the next word
      else if (dy < -24) step(false)                        // swipe down — the last word flies away
    }
    sync()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchEnd, { passive: true })
    return () => {
      unlock(false)
      clearTimeout(safety)
      clearTimeout(watchdog)
      clearTimeout(nudgeT)
      panel.classList.remove('is-front')
      window.removeEventListener('scroll', on); window.removeEventListener('resize', on)
      window.removeEventListener('wheel', onWheel); window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove); window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
      cancelAnimationFrame(raf)
    }
  }, [total, stopsKey, still])

  // Falling down, the letters leave the card: copies of them drop in a fixed layer above the page,
  // so they shower over the next section as it comes in.
  useEffect(() => {
    const el = ref.current
    if (!el || !(shown > total + WSTMT_HOLD)) return
    // only when the card is really on the screen (not already covered by the sections after it)
    const after = el.closest('.proposal-statement')?.nextElementSibling
    if (after && after.getBoundingClientRect().bottom <= 4) return
    const src = Array.from(el.querySelectorAll('.wstmt-ch'))
    const shots = src.map((ch) => {
      const r = ch.getBoundingClientRect()
      const cs = getComputedStyle(ch)
      return { r, cs, ch, sx: ch.offsetWidth ? r.width / ch.offsetWidth : 1 }
    })
    const layer = document.createElement('div')
    layer.className = 'wstmt-fall'
    layer.setAttribute('aria-hidden', 'true')
    shots.forEach(({ r, cs, ch, sx }) => {
      if (!r.width || !r.height) return
      const box = document.createElement('span')
      box.style.left = `${r.left}px`
      box.style.top = `${r.top}px`
      box.style.width = `${r.width}px`
      box.style.height = `${r.height}px`
      ;['--ox', '--oy', '--or', '--od'].forEach((v) => box.style.setProperty(v, ch.style.getPropertyValue(v)))
      const g = document.createElement('i')
      g.textContent = ch.textContent
      g.style.fontFamily = cs.fontFamily
      g.style.fontSize = cs.fontSize
      g.style.fontWeight = cs.fontWeight
      g.style.lineHeight = cs.lineHeight
      g.style.textTransform = cs.textTransform
      g.style.transform = `scaleX(${sx.toFixed(4)})`
      box.appendChild(g)
      layer.appendChild(box)
    })
    document.body.appendChild(layer)
    const raf1 = requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('is-go')))
    const gone = setTimeout(() => layer.remove(), 2000)
    return () => { cancelAnimationFrame(raf1); clearTimeout(gone); layer.remove() }
  }, [shown, total])

  let i = 0
  let j = 0
  return (
    <>
    <h2 ref={ref} className={`wstmt${fit ? '' : ' wstmt--center'}${still ? ' wstmt--still' : ''}${shown > total + WSTMT_HOLD ? ' is-scatter' : shown < 0 ? ' is-scatter is-up' : ''}`} aria-label={desktop.map((l) => l.join(' ')).join(' ')}>
      {lines.map((line, li) => (
        <span className="wstmt-line" key={`${isPhone ? 'p' : 'd'}${li}`} aria-hidden="true">
          <span className="wstmt-fit">
            {line.map((w, wi) => {
              const k = i++
              return (
                <span className={`wstmt-word${shown > total + WSTMT_HOLD || shown < 0 ? ' is-out' : k < shown ? ' is-on' : ''}`} key={k}>
                  {wi > 0 ? '\u00a0' : ''}
                  {Array.from(w).map((ch, ci) => {
                    // the letters crumble: each one drops off the bottom with its own delay, drift and spin
                    const n = j++
                    const drift = ((n * 37) % 17) - 8
                    const drop = 115 + ((n * 53) % 40)
                    const spin = ((n * 71) % 140) - 70
                    const wait = (n * 97) % 380
                    return (
                      <span className="wstmt-ch" key={ci} style={{ '--ox': `${drift}vw`, '--oy': `${drop}vh`, '--or': `${spin}deg`, '--od': `${wait}ms` }}>{ch}</span>
                    )
                  })}
                </span>
              )
            })}
          </span>
        </span>
      ))}
    </h2>
    {logo && (
      // the studio logo under the statement: it swings in like a hanging sign once the text is complete
      <img
        className={`wstmt-logo${still ? ' wstmt-logo--still' : ''}${shown < 0 ? ' is-out is-up' : shown > total + WSTMT_HOLD ? ' is-out' : shown >= total ? ' is-on' : ''}`}
        src="/belenko-logo-white.png" alt="Belenko" width="871" height="134" decoding="async"
      />
    )}
    </>
  )
}

function WarpedStatement({ data, label }) {
  const ref = useRef(null)          // in-flow sizer (keeps the panel layout)
  const layer = useRef(null)        // fixed overlay that actually holds the letters
  const lens = useRef({ x: -1, y: -1, s: 0 })
  const raf = useRef(0)
  const idle = useRef(0)
  const [on, setOn] = useState(false)
  const [live, setLive] = useState(false)
  const [mounted, setMounted] = useState(false)
  // Phones never show the cut-out composition (the FlyIn fallback does), so
  // don't even mount its 30–40 letter images there.
  const [desk, setDesk] = useState(false)
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 721px)')
    const upd = () => setDesk(mql.matches)
    upd(); mql.addEventListener('change', upd)
    return () => mql.removeEventListener('change', upd)
  }, [])
  useEffect(() => { setMounted(true) }, [])

  // Fast lens transitions only once the letters have landed.
  useEffect(() => {
    if (!on) { setLive(false); return }
    const t = setTimeout(() => setLive(true), data.letters.length * 26 + 1100)
    return () => clearTimeout(t)
  }, [on, data.letters.length])

  // Keep the overlay glued to the sizer (which drifts with the panel), decide
  // assembled / disassembled from how far the next card has covered the panel,
  // and hide the overlay entirely when the panel is far off screen.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const panel = el.closest('.proposal-statement') || el
    let frame = 0
    const sync = () => {
      frame = 0
      const L = layer.current
      if (!L) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      L.style.left = `${r.left}px`; L.style.top = `${r.top}px`; L.style.width = `${r.width}px`; L.style.height = `${r.height}px`
      const pr = panel.getBoundingClientRect()
      const near = pr.bottom > -vh * 0.5 && pr.top < vh * 1.5
      L.style.display = near ? 'block' : 'none'
      const visible = pr.top < vh * 0.65 && pr.bottom > vh * 0.35
      let next = panel.nextElementSibling
      while (next && next.classList.contains('proposal-statement-hold')) next = next.nextElementSibling
      let covered = 0
      if (next) { const nr = next.getBoundingClientRect(); covered = Math.max(0, Math.min(1, 1 - nr.top / vh)) }
      setOn(visible && covered < 0.45)
    }
    const ask = () => { if (!frame) frame = requestAnimationFrame(sync) }
    sync()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    const ro = new ResizeObserver(ask); ro.observe(el)
    return () => { window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); ro.disconnect(); if (frame) cancelAnimationFrame(frame) }
  }, [mounted])

  // Lens: per-letter magnification from the distance to the lens centre.
  const paint = useCallback(() => {
    raf.current = 0
    const L = layer.current
    if (!L) return
    const { x, y, s } = lens.current
    const R = L.clientWidth * 0.11
    L.querySelectorAll('.cds-letter').forEach((img) => {
      if (s <= 0) { img.style.removeProperty('--lz'); img.style.removeProperty('--lb'); return }
      const cx = img.offsetLeft + img.offsetWidth / 2
      const cy = img.offsetTop + img.offsetHeight / 2
      const d = Math.hypot(cx - x, cy - y)
      const k = Math.exp(-(d * d) / (2 * R * R)) * s
      img.style.setProperty('--lz', (1 + 0.55 * k).toFixed(3))
      img.style.setProperty('--lb', `${(0.6 * k).toFixed(2)}px`)
    })
  }, [])
  const schedule = useCallback(() => { if (!raf.current) raf.current = requestAnimationFrame(paint) }, [paint])

  useEffect(() => {
    const L = layer.current
    if (!L) return
    const onMove = (e) => {
      if (L.style.display === 'none') return
      const r = L.getBoundingClientRect()
      const inside = e.clientX >= r.left - 40 && e.clientX <= r.right + 40 && e.clientY >= r.top - 40 && e.clientY <= r.bottom + 40
      lens.current = inside ? { x: e.clientX - r.left, y: e.clientY - r.top, s: 1 } : { x: -1, y: -1, s: 0 }
      clearTimeout(idle.current)
      schedule()
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      clearTimeout(idle.current)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [schedule, mounted])

  const letters = data.letters.map((l, i) => {
    // Fly-in / fly-out across the whole screen: random direction, 55–105% of the viewport away.
    const a = (i * 137.508) % 360
    const d = 55 + ((i * 53) % 50)
    const x = (Math.cos((a * Math.PI) / 180) * d).toFixed(1)
    const y = (Math.sin((a * Math.PI) / 180) * d).toFixed(1)
    const r = ((i * 29) % 61) - 30
    return (
      <img
        key={i}
        src={l.src}
        alt=""
        draggable={false}
        className="cds-letter"
        style={{ left: `${l.x * 100}%`, top: `${l.y * 100}%`, width: `${l.w * 100}%`, height: `${l.h * 100}%`, '--dx': `${x}vw`, '--dy': `${y}vh`, '--dr': `${r}deg`, '--dl': `${i * 26}ms` }}
      />
    )
  })

  if (!desk) return <MobileWarped data={data} label={label} />
  return (
    <>
      <div ref={ref} className="cds-wrap proposal-statement-text proposal-statement-text--bold" style={{ aspectRatio: String(data.aspect), '--ar': String(data.aspect) }} role="img" aria-label={label} />
      {mounted && createPortal(
        <div ref={layer} className={`cds-layer${on ? ' is-on' : ''}${live ? ' is-live' : ''}`} aria-hidden="true">
          {letters}
        </div>,
        document.body
      )}
    </>
  )
}

// Fixed top menu bar: logo pinned left, section links right. Transparent over
// the hero, gains a translucent dark backdrop once the page is scrolled.
// Contact section — copy of the Residential page's Contact block
// (submits via Web3Forms to office@).
export function HomeContactForm() {
  const [data, setData] = useState({ name: '', email: '', phone: '', city: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const ch = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (e.target.botcheck && e.target.botcheck.checked) return
    setStatus('sending')
    const { name, email, phone, city } = data
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'e88480f3-403a-4b70-aa15-80625df1c6db',
          to: 'office@belenko.design',
          subject: `New enquiry from ${name}`,
          from_name: name,
          name, email, phone: phone || '—', city: city || '—',
          message: `New enquiry from belenko.design\n\nName: ${name}\nEmail: ${email}\nPhone / WhatsApp: ${phone || '—'}\nCity: ${city || '—'}`
        })
      })
      const d = await res.json().catch(() => ({}))
      if (res.ok && d.success !== false) {
        if (typeof window !== 'undefined' && window.fbq) window.fbq('track', 'Lead')
        setStatus('sent')
        setData({ name: '', email: '', phone: '', city: '' })
      } else {
        setStatus('error')
      }
    } catch (_) {
      setStatus('error')
    }
  }

  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const social = (href, label, svg) => (
    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rcon-social">{svg}</a>
  )
  const field = (id, name, label, type, auto, required) => (
    <div className="rcon-field">
      <label htmlFor={id}>{label}{required ? ' *' : ''}</label>
      <input className="rcon-input" id={id} name={name} type={type} autoComplete={auto} required={required} value={data[name]} onChange={ch} />
    </div>
  )

  return (
    <section id="contact" className="rcon" aria-label="Contact">
      <div className="rcon-row">
        <div className="rcon-left">
          <h2>Drop us a line</h2>
          <div className="rcon-info">
            <div className="rcon-meta">VAT B21779202 / © Belenko Design S.L. 2026<br />Sq. Lesseps, 6<br />08023, Barcelona, Catalonia, Spain</div>
            <a href="https://wa.me/34671825489" target="_blank" rel="noopener noreferrer" aria-label="Write to us on WhatsApp: +34 671 825 489" className="rcon-phone">
              <span>+34 671 825 489</span>
              <span className="rcon-phone-icon"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z" /></svg></span>
            </a>
            <div className="rcon-socials">
              {social('https://instagram.com/belenko', 'Instagram', <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" {...stroke}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" /></svg>)}
              {social('https://t.me/belenko_studio', 'Telegram', <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" {...stroke}><path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" /></svg>)}
              {social('https://es.pinterest.com/belenkodesign/', 'Pinterest', <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="9.5" /><path d="M10 20l2-10M9.5 13.5c-1.5-3 .5-6 3-6s4 2 3.5 4.5-2.5 4-4.5 2.5" /></svg>)}
              {social('https://www.linkedin.com/in/denisbelenko/', 'LinkedIn', <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" {...stroke}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-3.5 4.5-3.5 4.5 0V17" /></svg>)}
              {social('https://www.behance.net/studiobelenko', 'Behance', <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" {...stroke}><path d="M2 6h6.5a3 3 0 0 1 0 6H2zM2 12h7a3.2 3.2 0 0 1 0 6.4H2zM2 6v12.4M14.5 14.5h7.5c0-2.5-1.5-4-3.7-4s-3.8 1.6-3.8 4 1.6 4 3.8 4c1.6 0 2.8-.7 3.4-2M15.5 7h5.5" /></svg>)}
              {social('https://wa.me/34671825489', 'WhatsApp', <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z" /></svg>)}
            </div>
          </div>
        </div>
        <div className="rcon-line" aria-hidden="true" />
        <form className="rcon-form" onSubmit={submit}>
          {field('cf-name', 'name', 'Name', 'text', 'name', true)}
          {field('cf-email', 'email', 'Email', 'email', 'email', true)}
          {field('cf-phone', 'phone', 'Phone / WhatsApp', 'tel', 'tel', false)}
          {field('cf-city', 'city', 'City', 'text', 'address-level2', false)}
          <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
          <div className="rcon-actions">
            <button type="submit" className="rcon-send" disabled={status === 'sending'}>Send</button>
            <div role="status" aria-live="polite" className={`rcon-note${status === 'sent' || status === 'error' ? ' is-light' : ''}`}>
              {status === 'sending' && 'Sending…'}
              {status === 'sent' && 'Thank you. We will get back to you shortly.'}
              {status === 'error' && 'Something went wrong. Please write to office@belenko.design.'}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

// FAQ — visible on the page and mirrored as FAQPage structured data, so search
// engines and AI assistants (ChatGPT, Claude, Perplexity) can quote direct
// answers about the studio.

// Compact awards strip — three international wins, links to /awards.
export function HomeAwards() {
  const wins = [
    { year: '2024', award: 'FoodInSpace Awards', status: 'Winner ×2', project: 'Pixi · Mamaliga' },
    { year: '2023', award: 'Kyoto Global Design Awards', status: 'Laureate', project: 'Nikos' },
    { year: '2022', award: 'Restaurant & Bar Design Awards', status: 'Winner', project: 'Nikos Greek Bistro' }
  ]
  return (
    <section className="proposal-awards" id="awards" aria-label="Awards">
      <div className="proposal-awards-head">
        <h2 className="proposal-awards-title">Awards &amp; Recognition</h2>
      </div>
      <div className="proposal-awards-grid">
        {wins.map((w) => (
          <a key={w.award} href="/awards" className="proposal-awards-item">
            <span className="proposal-awards-year">{w.year}</span>
            <span className="proposal-awards-name">{w.award}</span>
            <span className="proposal-awards-status">{w.status}</span>
            <span className="proposal-awards-project">{w.project}</span>
          </a>
        ))}
      </div>
      <a href="/awards" className="proposal-awards-link">All awards →</a>
    </section>
  )
}

// "Who we work with" — on the About page (always open). `children` lets the
// page drop the process films into the same panel.
export function WhoWeWorkWith({ open = true, children = null }) {
  return (
    <section className={`proposal-who proposal-mission-fold${open ? ' is-open' : ''}`} aria-label="Who we work with" aria-hidden={!open}>
      <div className="proposal-mission-fold-inner">
      <h2 className="proposal-who-title">Who we work with</h2>
      <div className="proposal-who-grid">
        <article className="proposal-who-item">
          <h3>Restaurant Groups</h3>
          <p>New concepts, flagships and rollouts.</p>
        </article>
        <article className="proposal-who-item">
          <h3>Independent Restaurateurs</h3>
          <p>Chef-driven and destination restaurants.</p>
        </article>
        <article className="proposal-who-item">
          <h3>Hotel &amp; Resort Developers</h3>
          <p>Boutique hotels, F&amp;B and lifestyle hospitality.</p>
        </article>
        <article className="proposal-who-item">
          <h3>Investors &amp; Developers</h3>
          <p>Hospitality concepts built around commercial performance.</p>
        </article>
      </div>
      {children}
      </div>
    </section>
  )
}

// The two studio films: "The process of space creation" and "25 years".
export function ProcessFilms() {
  return (
    <div className="proposal-process-stage" aria-label="The process of space creation">
      <div className="proposal-process-row">
        <div className="proposal-process-frame proposal-process-frame--wide">
          <VideoModule src="/projects/belenko-design-space-creation-process-film.mp4" alt="The process of space creation — 3D model walkthrough by Belenko Design Studio" poster="/projects/belenko-interior-design-process-poster-2x.webp" landscape />
          <h2 className="proposal-process-title">The process of space creation</h2>
        </div>
        <div className="proposal-process-frame proposal-process-frame--tall">
          <VideoModule src="/projects/belenko-design-25-years-film.mp4" alt="Belenko Design Studio — 25 years: building sites, details and the people behind the projects" poster="/projects/belenko-interior-design-25-years-poster-2x.webp" />
          <h2 className="proposal-process-title">25 years of Belenko</h2>
        </div>
      </div>
    </div>
  )
}

export function HomeFaq() {
  const [open, setOpen] = useState(null)
  return (
    <section className="proposal-faq" aria-label="Frequently asked questions" id="faq">
      <h2 className="proposal-faq-title">Questions we get asked</h2>
      <div className="proposal-faq-list">
        {homeFaq.map((item, i) => {
          const isOpen = open === i
          return (
            <article key={item.q} className={`proposal-faq-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="proposal-faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="proposal-faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              <div className="proposal-faq-a" hidden={!isOpen}>
                <p>{item.a}</p>
              </div>
            </article>
          )
        })}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: homeFaq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          })
        }}
      />
    </section>
  )
}

// Project pins on the world map (percent of the 1536×800 map image), each
// with a hover / focus tooltip naming the city.
const MAP_PINS = [
  { city: 'Miami, USA', x: 24.1, y: 44.6 },
  { city: 'Sarasota, USA', x: 24.9, y: 44.8 },
  { city: 'Funchal, Madeira', x: 40.4, y: 41.9 },
  { city: 'Barcelona, Spain', x: 46.3, y: 37.0 },
  { city: 'Costa Brava, Spain', x: 47.3, y: 35.9 },
  { city: 'Kyiv, Ukraine', x: 53.6, y: 30.5 },
  { city: 'Odesa · Chișinău', x: 53.6, y: 33.1 },
  { city: 'Istanbul, Turkey', x: 54.4, y: 36.8 },
  { city: 'Batumi, Georgia', x: 58.7, y: 36.3 },
  { city: 'Baku, Azerbaijan', x: 61.1, y: 38.3 },
  { city: 'Dubai, UAE', x: 62.3, y: 47.3 },
  { city: 'Tashkent, Uzbekistan', x: 66.3, y: 35.3 },
]


// ---------------------------------------------------------------------------
// Laptop/desktop patchwork layout for the film cards. Cards keep their native
// aspect ratio; consecutive card panels (between statements / the gallery) are
// packed into screens: as many as fit side by side, the common height of the
// screen chosen so the row spans the full width (94vw), capped at 90svh and
// not below 50svh. The first card of a screen owns the white panel, the others
// are transparent panels that roll up over it (the existing pair mechanics).
// ---------------------------------------------------------------------------
const CARD_AR = [
  ['proposal-burlesque-stage', 16 / 9], ['proposal-fitz-row', 9 / 16], ['proposal-chou-party-row', 9 / 16],
  ['proposal-mimosa-burger-row', 9 / 16], ['proposal-coco-row', 9 / 16], ['proposal-mamaliga-row', 9 / 16],
  ['proposal-bella-film-row', 9 / 16], ['proposal-pixi-stage', 16 / 9], ['proposal-agata-row', 9 / 16],
  ['proposal-mimosa-row', 2 / 3], ['proposal-saint-stage', 16 / 9], ['proposal-olive-stage', 16 / 9], ['proposal-pixi-film-row', 9 / 16],
  ['proposal-final-row--2', 9 / 16], ['proposal-final-row', 9 / 16], ['proposal-monica-row', 9 / 16],
  ['proposal-monkeys-cocktails-row', 16 / 9], ['proposal-ladies-row', 9 / 16], ['proposal-fitz-evening-row', 9 / 16],
  ['proposal-saint-evening-row', 9 / 16], ['tl-stmt-3', 9 / 16], ['proposal-intro-video-stage', 4 / 3]
]
function cardAspect(el) {
  for (const [cls, ar] of CARD_AR) if (el.classList.contains(cls)) return ar
  return null
}
const PW_HOLD = 600 // px of extra scroll after a card row is complete (≈ five wheel notches)
function layoutPatchwork() {
  const stack = document.querySelector('.proposal-stack')
  if (!stack) return
  const desktop = window.innerWidth >= 721
  const kids = Array.from(stack.children)
  const cards = kids.map((el) => {
    const frame = el.querySelector(':scope > .vmod-frame, :scope > .proposal-pixi-frame')
    const ar = frame ? cardAspect(el) : null
    return frame && ar && getComputedStyle(el).display !== 'none' ? { el, frame, ar } : null
  })
  if (!desktop) {
    kids.forEach((el) => { el.style.marginTop = '' })
    cards.forEach((c) => { if (!c) return; c.frame.style.cssText = ''; if (c.el.dataset.pw === '1') c.el.classList.remove('proposal-pair-second'); else if (c.el.dataset.pw === '0') c.el.classList.add('proposal-pair-second') })
    return
  }
  const vw = window.innerWidth, vh = window.innerHeight
  const W = vw * 0.94, G = vw * 0.03, HMAX = vh * 0.9, HMIN = vh * 0.5
  const holdAfter = new Set()
  // consecutive runs of cards
  const runs = []
  let run = []
  cards.forEach((c) => { if (c) run.push(c); else if (run.length) { runs.push(run); run = [] } })
  if (run.length) runs.push(run)
  const place = (row) => {
    const sum = row.reduce((a, c) => a + c.ar, 0)
    let h = (W - G * (row.length - 1)) / sum
    h = Math.min(HMAX, h)
    const total = row.reduce((a, c) => a + c.ar * h, 0) + G * (row.length - 1)
    let x = (vw - total) / 2
    const top = (vh - h) / 2
    row.forEach((c, i) => {
      const w = c.ar * h
      c.frame.style.cssText = `width:${w}px;height:${h}px;left:${x}px;top:${top}px;`
      if (!('pw' in c.el.dataset)) c.el.dataset.pw = c.el.classList.contains('proposal-pair-second') ? '1' : '0'
      c.el.classList.toggle('proposal-pair-second', i > 0)
      x += w + G
    })
  }
  // Row breaks: choose the split of each run that leaves the least empty width
  // (a row is "full" when its height is not capped by HMAX; rows that would be
  // shorter than HMIN are not allowed).
  const rowCost = (row) => {
    const sum = row.reduce((a, c) => a + c.ar, 0)
    const h = (W - G * (row.length - 1)) / sum
    if (h < HMIN) return Infinity
    if (h <= HMAX) return 0
    const width = sum * HMAX + G * (row.length - 1)
    return (W - width) ** 2
  }
  runs.forEach((r) => {
    const n = r.length
    const best = Array(n + 1).fill(Infinity), cut = Array(n + 1).fill(0)
    best[0] = 0
    for (let e = 1; e <= n; e++) {
      for (let st = Math.max(0, e - 6); st < e; st++) {
        const c = best[st] + rowCost(r.slice(st, e))
        if (c < best[e]) { best[e] = c; cut[e] = st }
      }
    }
    const rows = []
    for (let e = n; e > 0; e = cut[e]) rows.unshift(r.slice(cut[e], e))
    rows.forEach(place)
    rows.forEach((row) => holdAfter.add(row[row.length - 1].el))
  })
  // Hold: after a row's last card has arrived, whatever comes next is pushed
  // down by PW_HOLD, so the complete row stays on screen for ~two wheel
  // notches before the next panel rolls over it.
  kids.forEach((el) => {
    const prev = el.previousElementSibling
    el.style.marginTop = prev && holdAfter.has(prev) ? `${PW_HOLD}px` : ''
  })
}

// World map before the footer: fades/scales in once it scrolls into view and
// then stays visible for good.
function WorldMapReveal() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className={`proposal-map-stage${shown ? ' is-shown' : ''}`} aria-label="Where we have worked">
      <div className="proposal-map-frame">
        <img
          src="/projects/belenko-interior-design-world-map-projects-v3.webp"
          alt="World map with Belenko Design Studio project locations: United States, Spain, Portugal, Ukraine, Moldova, Turkey, Azerbaijan, Central Asia, United Arab Emirates"
          loading="lazy"
          draggable={false}
        />
        {MAP_PINS.map((pin) => (
          <button
            key={pin.city}
            type="button"
            className="proposal-map-pin"
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            aria-label={pin.city}
            data-city={pin.city}
          />
        ))}
      </div>
    </section>
  )
}

// Shared elegant chevron used by the Services and Portfolio accordion heads.
function AccordionArrow() {
  return (
    <svg className="proposal-accordion-arrow" viewBox="0 0 64 22" fill="none" aria-hidden="true">
      <path d="M4 5 C 20 19, 44 19, 60 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 13 L32 18 L40 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Portfolio grid (from the earlier site) — always expanded.
function PortfolioSection() {
  return (
    <section id="portfolio" className="proposal-portfolio-wrap is-open" aria-label="Portfolio">
      <div className="proposal-portfolio-head is-static">
        <span className="proposal-accordion-title on-dark">Portfolio</span>
      </div>

      <div id="proposal-portfolio-list" className="proposal-portfolio-list is-open">
        <div className="proposal-portfolio-list-inner">
          <Portfolio />
        </div>
      </div>
    </section>
  )
}

function Sections() {
  const [openSlug, setOpenSlug] = useState(null)
  // Wide monitors: all four services side by side, fully unfolded — no accordion.
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1400px)')
    const upd = () => setWide(mql.matches)
    upd(); mql.addEventListener('change', upd)
    return () => mql.removeEventListener('change', upd)
  }, [])
  // Wide board: the four columns rise in one after another when scrolled into view.
  const boardRef = useRef(null)
  useEffect(() => {
    if (!wide) return
    const root = boardRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cols = Array.from(root.querySelectorAll('.proposal-section-link'))
    cols.forEach((c) => c.classList.add('is-col-reveal'))
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      cols.forEach((c, i) => { c.style.transitionDelay = `${i * 180}ms`; c.classList.add('is-col-in'); setTimeout(() => { c.style.transitionDelay = '' }, 1400 + i * 180) })
      io.disconnect()
    }, { threshold: 0.12 })
    io.observe(root)
    return () => io.disconnect()
  }, [wide])
  const switchTimerRef = useRef(null)

  const handleToggle = useCallback((slug) => {
    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current)
      switchTimerRef.current = null
    }
    setOpenSlug((prev) => {
      if (prev === slug) return null
      if (prev !== null) {
        switchTimerRef.current = setTimeout(() => {
          setOpenSlug(slug)
          switchTimerRef.current = null
        }, 320)
        return null
      }
      return slug
    })
  }, [])

  return (
    <section id="services" className={`proposal-sections tl-stmt-4${wide ? ' is-wide' : ''}`}>
      <div className="proposal-services-head is-static">
        <span className="proposal-accordion-title">Services</span>
      </div>

      <div id="proposal-services-list" className="proposal-services-list is-open">
        <div className="proposal-services-list-inner" ref={boardRef}>
          {sections.map((s, i) => {
            const isOpen = wide || openSlug === s.slug
            return (
              <article
                key={s.slug}
                data-slug={s.slug}
                className={`proposal-section-link in${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="proposal-section"
                  aria-expanded={isOpen}
                  aria-controls={`section-panel-${s.slug}`}
                  onClick={wide ? undefined : () => handleToggle(s.slug)}
                  tabIndex={wide ? -1 : 0}
                >
                  <div className="proposal-section-num">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="proposal-section-content">
                    <div className="proposal-section-header">
                      <h3 className="proposal-section-title">{s.title}</h3>
                  <span
                    className="proposal-section-toggle"
                    aria-hidden="true"
                  >
                    <ExpandIcon />
                  </span>
                </div>
                <p className="proposal-section-body">{s.body}</p>
              </div>
            </button>
            <div
              id={`section-panel-${s.slug}`}
              className="proposal-section-panel"
              aria-hidden={!isOpen}
            >
              <div className="proposal-section-panel-clip">
                <div className="proposal-section-panel-inner">
                  {s.longDescription && (
                    <p className="proposal-section-long">{s.longDescription}</p>
                  )}
                  {s.illustration && (
                    <figure className="proposal-section-illustration">
                      <img src={s.illustration.src} srcSet={`${s.illustration.srcM} 900w, ${s.illustration.src} ${s.illustration.w}w`} sizes="(max-width: 720px) 100vw, 1000px" width={s.illustration.w} height={s.illustration.h} alt={s.illustration.alt} loading="lazy" decoding="async" />
                    </figure>
                  )}
                  {s.bullets && s.bullets.length > 0 && (
                    <ul className="proposal-section-bullets">
                      {s.bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {s.link && (
                    <a href={s.link.href} className="proposal-section-cta">{s.link.label} →</a>
                  )}
                </div>
              </div>
            </div>
          </article>
        )
          })}
        </div>
      </div>
    </section>
  )
}

const HERO_SLIDES_DESKTOP = ['/belenko-studio-hero-1.jpg', '/belenko-studio-hero-2.jpg', '/belenko-studio-hero-3.jpg', '/belenko-studio-hero-4.jpg', '/belenko-studio-hero-5.jpg', '/belenko-studio-hero-6.jpg', '/belenko-studio-hero-7.jpg', '/belenko-studio-hero-8.jpg', '/belenko-studio-hero-9.jpg', '/belenko-studio-hero-10.jpg', '/belenko-studio-hero-11.jpg', '/belenko-studio-hero-12.jpg']
const HERO_SLIDES_MOBILE = ['/belenko-studio-hero-mobile-1.jpg', '/belenko-studio-hero-mobile-2.jpg', '/belenko-studio-hero-mobile-3.jpg', '/belenko-studio-hero-mobile-4.jpg', '/belenko-studio-hero-mobile-5.jpg', '/belenko-studio-hero-mobile-6.jpg', '/belenko-studio-hero-mobile-7.jpg', '/belenko-studio-hero-mobile-8.jpg', '/belenko-studio-hero-mobile-10.jpg', '/belenko-studio-hero-mobile-11.jpg', '/belenko-studio-hero-mobile-12.jpg', '/belenko-studio-hero-mobile-13.jpg', '/belenko-studio-hero-mobile-14.jpg', '/belenko-studio-hero-mobile-15.jpg', '/belenko-studio-hero-mobile-16.jpg', '/belenko-studio-hero-mobile-17.jpg', '/belenko-studio-hero-mobile-18.jpg', '/belenko-studio-hero-mobile-19.jpg']
const MOBILE_QUERY = '(max-width: 720px)'
const SLIDE_DURATION = 700
const FADE_DURATION = 3000
const AUTO_INTERVAL = 4000

function shuffleArray(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Only one project video plays at a time: starting one resets the active one.
let activeVideoReset = null
// Briefly ignore scroll-to-reset right after a resize so device rotation
// (which can fire a scroll) doesn't stop playback.
let suppressScrollResetUntil = 0

// Play badge shown on every idle video cover (tap anywhere on the cover starts
// playback; the badge is purely a visual cue).
function PlayBadge() {
  return (
    <span className="vmod-play" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5.5v13l11-6.5z" />
      </svg>
    </span>
  )
}

function PixiVideo() {
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const startedRef = useRef(false)
  const [started, setStarted] = useState(false)

  const playEl = (v) => {
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  }

  // Return to the cover: pause, rewind, reload so the poster shows again
  // (never a black last frame). No-op when already on the cover.
  const reset = useCallback(() => {
    if (!startedRef.current) return
    startedRef.current = false
    if (activeVideoReset === reset) activeVideoReset = null
    setStarted(false)
    const v = videoRef.current
    if (v) {
      v.pause()
      try { v.currentTime = 0 } catch (_) {}
      v.load()
    }
  }, [])

  const start = () => {
    const v = videoRef.current
    if (!v || startedRef.current) return
    // One film at a time everywhere: starting a card stops whichever was playing.
    if (activeVideoReset && activeVideoReset !== reset) activeVideoReset()
    // The file is attached only now: 20+ films on the page used to start
    // downloading on load (150 MB on a phone) and choked the scroll.
    if (!v.getAttribute('src')) v.src = v.dataset.src
    startedRef.current = true
    activeVideoReset = reset
    v.muted = false
    v.volume = 1
    setStarted(true)
    playEl(v)
  }

  // Tapping the cover starts playback straight in full screen (the user
  // gesture is required for fullscreen, so both happen in the click handler).
  const onFrameClick = () => {
    if (startedRef.current) return
    start()
    // Laptop/desktop: play inside the card; the Full Screen button is still there.
    if (typeof window !== 'undefined' && window.innerWidth <= 720) enterFullscreen()
  }

  // Fullscreen the whole frame (not the <video>) so our own controls — the
  // close (×) and Full Screen buttons — stay visible on top of the player.
  // iPhone Safari has no element fullscreen: fall back to the native player.
  const enterFullscreen = () => {
    const v = videoRef.current
    const f = frameRef.current
    if (!v) return
    try {
      if (f && f.requestFullscreen) { f.requestFullscreen().catch(() => {}); return }
      if (f && f.webkitRequestFullscreen) { f.webkitRequestFullscreen(); return }
    } catch (_) {}
    const go = () => {
      try {
        if (v.webkitEnterFullscreen) v.webkitEnterFullscreen()
      } catch (_) {}
    }
    if (v.readyState >= 1) go()
    else v.addEventListener('loadedmetadata', go, { once: true })
  }

  const onFullScreenClick = (e) => {
    e.stopPropagation()
    start()
    enterFullscreen()
  }

  // Close: leave fullscreen if we are in it, stop and return to the cover.
  const onCloseClick = (e) => {
    e.stopPropagation()
    try {
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen()
      else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen()
    } catch (_) {}
    reset()
  }

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    // Pause + return to cover on stop, scroll, end, or fullscreen exit. The
    // pause handler is skipped while the native fullscreen player is up (so
    // pausing there doesn't kick back); the exit event handles that.
    const inFs = () => v.webkitDisplayingFullscreen || (document.fullscreenElement && (document.fullscreenElement === v || document.fullscreenElement.contains(v)))
    const onPause = () => { if (!inFs()) reset() }
    const onScroll = () => { if (Date.now() >= suppressScrollResetUntil) reset() }
    const onResize = () => { suppressScrollResetUntil = Date.now() + 700 }
    const onFsChange = () => { if (!document.fullscreenElement) reset() }
    // Fullscreen on a phone: a vertical swipe closes the film (like stories).
    let ty = null, tx = null
    const f = frameRef.current
    const onTS = (e) => { if (!inFs() || e.touches.length !== 1) { ty = null; return } ty = e.touches[0].clientY; tx = e.touches[0].clientX }
    const onTE = (e) => {
      if (ty == null) return
      const t = e.changedTouches[0]
      const dy = t.clientY - ty, dx = t.clientX - tx
      ty = null
      if (Math.hypot(dx, dy) > 70) {
        try {
          if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen()
          else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen()
        } catch (_) {}
        reset()
      }
    }
    if (f) { f.addEventListener('touchstart', onTS, { passive: true }); f.addEventListener('touchend', onTE, { passive: true }) }
    v.addEventListener('ended', reset)
    v.addEventListener('pause', onPause)
    v.addEventListener('webkitendfullscreen', reset)
    document.addEventListener('fullscreenchange', onFsChange)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      v.removeEventListener('ended', reset)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('webkitendfullscreen', reset)
      document.removeEventListener('fullscreenchange', onFsChange)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [reset])

  return (
    <div
      ref={frameRef}
      className={`proposal-pixi-frame${started ? ' is-playing' : ' is-idle'}`}
      onClick={onFrameClick}
    >
      <video
        ref={videoRef}
        className="proposal-pixi-video"
        data-src="/projects/belenko-design-pixi-bar-interior-film.mp4"
        poster="/projects/belenko-interior-design-pixi-poster3-2x.webp"
        controls={started}
        playsInline
        preload="none"
      />
      {!started && (
        <picture className="proposal-pixi-cover">
          <source media="(max-width: 720px)" srcSet="/projects/belenko-interior-design-pixi-poster-mobile-3x.webp" />
          <img src="/projects/belenko-interior-design-pixi-poster3-2x.webp" alt="Pixi Istanbul" draggable={false} />
        </picture>
      )}
      {!started && (
        <div className="vmod-logo-wrap">
          <img className="vmod-logo" src="/projects/belenko-interior-design-pixi-logo-white.png" alt="Pixi Istanbul" draggable={false} />
        </div>
      )}
      {!started && <PlayBadge />}
      {started && (
        <div className="vmod-controls">
          <button type="button" className="vmod-fs-btn" onClick={onFullScreenClick}>
            <svg className="vmod-fs-ico-corners" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg className="vmod-fs-ico-square" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="5" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="vmod-fs-label">Full Screen</span>
          </button>
          <button type="button" className="vmod-close-btn" aria-label="Close video" onClick={onCloseClick}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

// Reusable click-to-play video module (cover + sound + return-to-cover, and a
// rotated/upright full-screen overlay on phones). `landscape` rotates 90° for
// landscape clips; portrait clips fill the phone screen as-is.
function VideoModule({ src, poster, posterMobile, logo, logoAlt = '', landscape = false, alt = 'Hospitality interior design film — Belenko Design Studio, Barcelona' }) {
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const startedRef = useRef(false)
  const [started, setStarted] = useState(false)

  const reset = useCallback(() => {
    if (!startedRef.current) return
    startedRef.current = false
    if (activeVideoReset === reset) activeVideoReset = null
    setStarted(false)
    const v = videoRef.current
    if (v) {
      v.pause()
      try { v.currentTime = 0 } catch (_) {}
      v.load()
    }
  }, [])

  const start = () => {
    const v = videoRef.current
    if (!v || startedRef.current) return
    // One film at a time everywhere: starting a card stops whichever was playing.
    if (activeVideoReset && activeVideoReset !== reset) activeVideoReset()
    // The file is attached only now: 20+ films on the page used to start
    // downloading on load (150 MB on a phone) and choked the scroll.
    if (!v.getAttribute('src')) v.src = v.dataset.src
    startedRef.current = true
    activeVideoReset = reset
    v.muted = false
    v.volume = 1
    setStarted(true)
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  }

  // Tapping the cover starts playback straight in full screen (the user
  // gesture is required for fullscreen, so both happen in the click handler).
  const onFrameClick = () => {
    if (startedRef.current) return
    start()
    // Laptop/desktop: play inside the card; the Full Screen button is still there.
    if (typeof window !== 'undefined' && window.innerWidth <= 720) enterFullscreen()
  }

  // Fullscreen the whole frame (not the <video>) so our own controls — the
  // close (×) and Full Screen buttons — stay visible on top of the player.
  // iPhone Safari has no element fullscreen: fall back to the native player.
  const enterFullscreen = () => {
    const v = videoRef.current
    const f = frameRef.current
    if (!v) return
    try {
      if (f && f.requestFullscreen) { f.requestFullscreen().catch(() => {}); return }
      if (f && f.webkitRequestFullscreen) { f.webkitRequestFullscreen(); return }
    } catch (_) {}
    const go = () => {
      try {
        if (v.webkitEnterFullscreen) v.webkitEnterFullscreen()
      } catch (_) {}
    }
    if (v.readyState >= 1) go()
    else v.addEventListener('loadedmetadata', go, { once: true })
  }

  const onFullScreenClick = (e) => {
    e.stopPropagation()
    start()
    enterFullscreen()
  }

  // Close: leave fullscreen if we are in it, stop and return to the cover.
  const onCloseClick = (e) => {
    e.stopPropagation()
    try {
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen()
      else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen()
    } catch (_) {}
    reset()
  }

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const inFs = () => v.webkitDisplayingFullscreen || (document.fullscreenElement && (document.fullscreenElement === v || document.fullscreenElement.contains(v)))
    const onPause = () => { if (!inFs()) reset() }
    const onScroll = () => { if (Date.now() >= suppressScrollResetUntil) reset() }
    const onResize = () => { suppressScrollResetUntil = Date.now() + 700 }
    const onFsChange = () => { if (!document.fullscreenElement) reset() }
    // Fullscreen on a phone: a vertical swipe closes the film (like stories).
    let ty = null, tx = null
    const f = frameRef.current
    const onTS = (e) => { if (!inFs() || e.touches.length !== 1) { ty = null; return } ty = e.touches[0].clientY; tx = e.touches[0].clientX }
    const onTE = (e) => {
      if (ty == null) return
      const t = e.changedTouches[0]
      const dy = t.clientY - ty, dx = t.clientX - tx
      ty = null
      if (Math.hypot(dx, dy) > 70) {
        try {
          if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen()
          else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen()
        } catch (_) {}
        reset()
      }
    }
    if (f) { f.addEventListener('touchstart', onTS, { passive: true }); f.addEventListener('touchend', onTE, { passive: true }) }
    v.addEventListener('ended', reset)
    v.addEventListener('pause', onPause)
    v.addEventListener('webkitendfullscreen', reset)
    document.addEventListener('fullscreenchange', onFsChange)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      v.removeEventListener('ended', reset)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('webkitendfullscreen', reset)
      document.removeEventListener('fullscreenchange', onFsChange)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
      if (f) { f.removeEventListener('touchstart', onTS); f.removeEventListener('touchend', onTE) }
    }
  }, [reset])

  return (
    <div
      ref={frameRef}
      className={`vmod-frame${started ? ' is-playing' : ' is-idle'}${landscape ? ' is-landscape' : ''}`}
      onClick={onFrameClick}
    >
      <video
        ref={videoRef}
        aria-label={alt}
        className="vmod-video"
        data-src={src}
        poster={poster}
        controls={started}
        playsInline
        preload="none"
      />
      {!started && (
        <picture className="vmod-cover">
          {posterMobile && <source media="(max-width: 720px)" srcSet={posterMobile} />}
          <img src={poster} alt={alt} draggable={false} />
        </picture>
      )}
      {!started && logo && (
        <div className="vmod-logo-wrap" aria-hidden={logoAlt ? undefined : true}>
          <img className="vmod-logo" src={logo} alt={logoAlt} draggable={false} />
        </div>
      )}
      {!started && <PlayBadge />}
      {started && (
        <div className="vmod-controls">
          <button type="button" className="vmod-fs-btn" onClick={onFullScreenClick}>
            <svg className="vmod-fs-ico-corners" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg className="vmod-fs-ico-square" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="5" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="vmod-fs-label">Full Screen</span>
          </button>
          <button type="button" className="vmod-close-btn" aria-label="Close video" onClick={onCloseClick}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

export default function ClientLanding() {
  const heroRef = useRef(null)
  const sectionLinksRef = useRef(null)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [aboutMore, setAboutMore] = useState(false)
  const [portfolioOpen, setPortfolioOpen] = useState(false)
  const [isMobileViewport, setIsMobileViewport] = useState(false)
  const [shuffledSlides, setShuffledSlides] = useState(null)
  const heroSlides = shuffledSlides
    ? (isMobileViewport ? shuffledSlides.mobile : shuffledSlides.desktop)
    : (isMobileViewport ? HERO_SLIDES_MOBILE : HERO_SLIDES_DESKTOP)
  const heroSlidesRef = useRef(HERO_SLIDES_DESKTOP)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [leavingSlide, setLeavingSlide] = useState(null)
  const [direction, setDirection] = useState(null)
  const [transitionKey, setTransitionKey] = useState(0)
  const currentSlideRef = useRef(0)
  const autoTimerRef = useRef(null)
  const clearLeaveTimerRef = useRef(null)
  const touchStartXRef = useRef(null)
  const touchStartYRef = useRef(null)
  const justSwipedRef = useRef(false)

  useEffect(() => {
    document.documentElement.classList.add('client-proposal-bg')
    return () => document.documentElement.classList.remove('client-proposal-bg')
  }, [])

  // Laptop/desktop: the cards bob with the mouse wheel — each visible card
  // springs up/down a little on every scroll step, with its own phase, and
  // settles back when the scrolling stops.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, lastY = window.scrollY, vel = 0, idle = 0, running = false
    const frames = () => Array.from(document.querySelectorAll('.proposal-stack .vmod-frame, .proposal-stack .proposal-pixi-frame, .portfolio-card.is-in, .proposal-sections.is-wide .proposal-section-link.is-col-in'))
    const tick = () => {
      raf = 0
      if (window.innerWidth < 721) return
      const vh = window.innerHeight
      vel *= 0.86
      const list = frames()
      list.forEach((f, i) => {
        const r = f.getBoundingClientRect()
        if (r.bottom < -80 || r.top > vh + 80) { if (f.style.getPropertyValue('--bob')) f.style.setProperty('--bob', '0px'); return }
        const ph = (i % 5) * 0.7
        const dy = Math.max(-26, Math.min(26, vel * 0.22)) * (1 + 0.35 * Math.sin(ph))
        f.style.setProperty('--bob', `${dy.toFixed(1)}px`)
      })
      if (Math.abs(vel) > 0.3) raf = requestAnimationFrame(tick)
      else { list.forEach((f) => f.style.setProperty('--bob', '0px')); running = false }
    }
    const onScroll = () => {
      const y = window.scrollY
      vel = Math.max(-240, Math.min(240, vel + (y - lastY)))
      lastY = y
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  // Laptop/desktop: patchwork layout of the film cards, recomputed on resize.
  useEffect(() => {
    let raf = 0
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layoutPatchwork) }
    run()
    const t = setTimeout(run, 300)
    window.addEventListener('resize', run)
    return () => { clearTimeout(t); window.removeEventListener('resize', run); cancelAnimationFrame(raf) }
  }, [])

  // Phones: no browser pinch-zoom on the home page. iOS reports the zoomed
  // visual viewport as window.innerWidth/innerHeight and fires resize, which
  // flipped the phone/laptop layout branches and re-ran every scroll-stack
  // measurement mid-gesture — the page fell apart. Photos are zoomable in the
  // project galleries' lightbox instead.
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: coarse)').matches) return
    const opts = { passive: false }
    const multi = (e) => { if (e.touches && e.touches.length > 1) e.preventDefault() }
    const gesture = (e) => e.preventDefault()
    document.addEventListener('touchstart', multi, opts)
    document.addEventListener('touchmove', multi, opts)
    document.addEventListener('gesturestart', gesture, opts)
    document.addEventListener('gesturechange', gesture, opts)
    const meta = document.querySelector('meta[name="viewport"]')
    const prev = meta && meta.getAttribute('content')
    if (meta) meta.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover')
    return () => {
      document.removeEventListener('touchstart', multi, opts)
      document.removeEventListener('touchmove', multi, opts)
      document.removeEventListener('gesturestart', gesture, opts)
      document.removeEventListener('gesturechange', gesture, opts)
      if (meta && prev) meta.setAttribute('content', prev)
    }
  }, [])

  // Track viewport to swap horizontal/vertical slide sets
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mql = window.matchMedia(MOBILE_QUERY)
    const update = () => setIsMobileViewport(mql.matches)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [])

  // Shuffle slide order once per visit (client-only to avoid SSR mismatch)
  useEffect(() => {
    setShuffledSlides({
      desktop: shuffleArray(HERO_SLIDES_DESKTOP),
      mobile: shuffleArray(HERO_SLIDES_MOBILE)
    })
  }, [])

  // Keep slide-set ref in sync and reset the slider when set changes
  useEffect(() => {
    heroSlidesRef.current = heroSlides
    currentSlideRef.current = 0
    setCurrentSlide(0)
    setLeavingSlide(null)
    setDirection(null)
  }, [heroSlides])

  // Warm only the next two slides (the whole set — 29 files, ~10 MB with
  // both phone and laptop sets — used to be fetched on load).
  useEffect(() => {
    const N = heroSlides.length
    if (!N) return
    ;[1, 2].forEach((k) => { const img = new window.Image(); img.src = heroSlides[(currentSlide + k) % N] })
  }, [heroSlides, currentSlide])

  const goTo = useCallback((dir) => {
    const slides = heroSlidesRef.current
    if (slides.length <= 1) return
    const cur = currentSlideRef.current
    const N = slides.length
    const next = dir === 'prev' ? (cur - 1 + N) % N : (cur + 1) % N
    currentSlideRef.current = next
    setLeavingSlide(cur)
    setCurrentSlide(next)
    setDirection(dir)
    setTransitionKey((k) => k + 1)

    const duration = dir === 'fade' ? FADE_DURATION : SLIDE_DURATION
    if (clearLeaveTimerRef.current) clearTimeout(clearLeaveTimerRef.current)
    clearLeaveTimerRef.current = setTimeout(() => {
      setLeavingSlide(null)
      setDirection(null)
    }, duration + 80)

    if (autoTimerRef.current) clearTimeout(autoTimerRef.current)
    autoTimerRef.current = setTimeout(() => goTo('fade'), AUTO_INTERVAL)
  }, [])

  useEffect(() => {
    autoTimerRef.current = setTimeout(() => goTo('fade'), AUTO_INTERVAL)
    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current)
      if (clearLeaveTimerRef.current) clearTimeout(clearLeaveTimerRef.current)
    }
  }, [goTo])

  const handleHeroClick = (e) => {
    if (heroSlidesRef.current.length <= 1) return
    if (justSwipedRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    goTo(x > rect.width / 2 ? 'next' : 'prev')
  }

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX
    touchStartYRef.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current == null) return
    const dx = e.changedTouches[0].clientX - touchStartXRef.current
    const dy = e.changedTouches[0].clientY - touchStartYRef.current
    touchStartXRef.current = null
    touchStartYRef.current = null
    // Swipe must be predominantly horizontal and exceed threshold
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      justSwipedRef.current = true
      goTo(dx < 0 ? 'next' : 'prev')
      setTimeout(() => { justSwipedRef.current = false }, 400)
    }
  }



  useEffect(() => {
    let rafId = null
    let entryRafId = null
    const mountTime = performance.now()
    const ENTRY_DURATION = 1200
    const MAX_SECTION_SHIFT = 80

    // Browsers with scroll-driven animations get the hero parallax from CSS
    // (see .proposal-hero-slides in ClientLanding.css); the JS path is a fallback.
    const cssParallax = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: scroll()')
    // Gallery pin: while it is held (it is 160svh tall on wide screens) the
    // right card travels up to meet the left one: progress 0→1 over 60svh.
    const galPin = document.querySelector('.studio-gallery-pin.proposal-galleries-row')
    const update = () => {
      rafId = null
      const scrollY = window.scrollY
      let galNext = galPin && galPin.nextElementSibling
      while (galNext && galNext.offsetParent === null && getComputedStyle(galNext).position !== 'fixed') galNext = galNext.nextElementSibling
      if (galPin && window.innerWidth >= 1300 && galNext) {
        // The pin is sticky (its own offsets move while held), so take its
        // document position from the next visible in-flow panel minus the pin height.
        const nextTop = galNext.getBoundingClientRect().top + scrollY
        const pinTop = nextTop - galPin.offsetHeight
        const p = Math.max(0, Math.min(1, (scrollY - pinTop) / (window.innerHeight * 0.6)))
        galPin.style.setProperty('--gal-p', p.toFixed(4))
      }
      const vh = window.innerHeight
      // Hero backgrounds — entry animation + scroll parallax (left slides L, right slides R).
      // Skipped once the hero has scrolled out of view: nothing visible changes and the
      // style writes would only cost paint time on phones.
      const heroVisible = heroRef.current && scrollY < (heroRef.current.offsetHeight || vh) + 40
      if (heroVisible) {
        const elapsed = performance.now() - mountTime
        const progress = Math.min(1, elapsed / ENTRY_DURATION)
        const eased = 1 - Math.pow(1 - progress, 4)
        const heroWidth = heroRef.current.offsetWidth || window.innerWidth
        const entryShiftLeft = -heroWidth * (1 - eased)
        const entryShiftRight = heroWidth * (1 - eased)
        const maxScroll = window.innerWidth
        const scrollClamped = Math.min(scrollY, maxScroll)
        heroRef.current.style.setProperty(
          '--hero-bg-shift',
          `${-scrollClamped + entryShiftLeft}px`
        )
        heroRef.current.style.setProperty(
          '--hero-bg-shift-right',
          `${scrollClamped + entryShiftRight}px`
        )
        // Vertical parallax — background drifts upward faster than the screen
        if (!cssParallax) {
          heroRef.current.style.setProperty(
            '--hero-bg-shift-y',
            `${-scrollY * (window.innerWidth <= 720 ? 0.12 : 0.4)}px`
          )
        }
      }
      // Sections — slide-in-from-right when entering and slide-out-to-right when leaving.
      // Read every rect first, then write every style: interleaving the two forces a
      // layout per row (the main source of scroll jank here on phones).
      const vCenter = vh / 2
      const links = sectionLinksRef.current || (sectionLinksRef.current = Array.from(document.querySelectorAll('.proposal-section-link')))
      if (links.length && !document.querySelector('.proposal-sections.is-wide')) {
        const vw = window.innerWidth
        const reads = links.map((el) => {
          const rect = el.getBoundingClientRect()
          const currentShift = parseFloat(el.style.getPropertyValue('--section-shift')) || 0
          return { el, rect, currentShift }
        })
        for (const { el, rect, currentShift } of reads) {
          // Rows far outside the viewport keep their last value.
          if (rect.bottom < -vh || rect.top > vh * 2) continue
          const elCenter = rect.top + rect.height / 2
          const normalized = Math.min(1, Math.abs(elCenter - vCenter) / vh)
          // Never push the row (and its chevron) past the viewport's right edge:
          // cap the shift by the free space to the right of the unshifted row.
          const freeRight = vw - (rect.right - currentShift) - 16
          const shift = Math.max(0, Math.min(normalized * MAX_SECTION_SHIFT, freeRight))
          if (Math.abs(shift - currentShift) > 0.5) el.style.setProperty('--section-shift', `${shift}px`)
        }
      }
    }
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(update)
    }
    const entryTick = () => {
      update()
      if (performance.now() - mountTime < ENTRY_DURATION) {
        entryRafId = requestAnimationFrame(entryTick)
      } else {
        entryRafId = null
      }
    }
    sectionLinksRef.current = null
    entryTick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
      if (entryRafId) cancelAnimationFrame(entryRafId)
    }
  }, [])

  // Pin the LAST screen of the services-texts section so the cards after it
  // (Bella on mobile, and the final Cent Aura / Nikos videos) slide up over a
  // held panel — the same overlay effect the texts have over the Studio
  // gallery. A multi-screen section can't pin at top:0 (that would freeze its
  // first screen and hide the rest), so we offset the sticky top by the
  // overflow height: the section scrolls through, then its final screen sticks
  // while the next card rides over it. Applied on every width.
  useEffect(() => {
    const sec = document.querySelector('.proposal-sections')
    if (!sec) return
    const apply = () => {
      const overflow = sec.offsetHeight - window.innerHeight
      sec.style.top = overflow > 0 ? `${-overflow}px` : '0px'
    }
    apply()
    const settle = setTimeout(apply, 600)
    window.addEventListener('resize', apply)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(apply) : null
    if (ro) ro.observe(sec)
    return () => {
      window.removeEventListener('resize', apply)
      clearTimeout(settle)
      if (ro) ro.disconnect()
    }
  }, [])

  return (
    <main className="proposal">
      <SiteTopBar home setServicesOpen={setServicesOpen} setPortfolioOpen={setPortfolioOpen} />
      <div className="proposal-stack">
      <header
        ref={heroRef}
        className="proposal-hero"
        onClick={handleHeroClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="proposal-hero-slides" aria-hidden="true">
          <div className="proposal-hero-zoom">
          {heroSlides.map((src, i) => {
            const isCurrent = i === currentSlide
            const isLeaving = i === leavingSlide
            let cls = 'proposal-hero-slide'
            if (isLeaving && direction) {
              cls += ` proposal-hero-slide-leave-${direction}`
            } else if (isCurrent && direction) {
              cls += ` proposal-hero-slide-enter-${direction} is-current`
            } else if (isCurrent) {
              cls += ' is-current'
            } else {
              cls += ' is-hidden'
            }
            // Only the visible slide(s) get a background: a dozen full-screen
            // layers with images is what made phones drop frames while scrolling.
            const visible = isCurrent || isLeaving
            return (
              <div
                key={`${isMobileViewport ? 'm' : 'd'}-${i}`}
                className={cls}
                style={visible ? { backgroundImage: `url(${src})` } : { display: 'none' }}
              />
            )
          })}
          </div>
        </div>
        <h1 className="sr-only">Belenko Design — restaurant interior design studio and hospitality design studio in Europe: luxury interior design in Barcelona for restaurants, cocktail bars and boutique hotels, by international restaurant architects</h1>
        {/* same headline as on the Residential home page; the page's h1 (for search) is the hidden one above */}
        <div className="proposal-hero-copy">
          <p className="proposal-hero-headline">Architecture of hospitality</p>
          <p className="proposal-hero-lead">International hospitality design studio creating restaurants, bars and hotels as complete guest experiences through a holistic approach to space, brand, atmosphere and service.</p>
          <p className="proposal-hero-note">Interiors. Branding. Complete project delivery.</p>
        </div>
        <a
          className="bk-scroll"
          href="#intro-film"
          aria-label="Scroll down"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            const next = e.currentTarget.closest('header')?.nextElementSibling
            if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
        >
          <span>Scroll</span>
          <svg aria-hidden="true" width="14" height="34" viewBox="0 0 14 34" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M7 1v31M1.5 26.5L7 32l5.5-5.5" /></svg>
        </a>
      </header>

      <section className="proposal-statement proposal-statement--cds proposal-statement--words proposal-statement--words-dark proposal-statement--words-center" aria-label="Destinations, not venues">
        <WordsStatement fit={false} logo still desktop={[['Destinations,', 'not', 'venues']]} phone={[['Destinations,'], ['not', 'venues']]} />
      </section>
      <div className="proposal-statement-hold proposal-statement-hold--words" aria-hidden="true" />

      <section className="proposal-intro-video-stage proposal-burlesque-stage proposal-hero-film" aria-label="Burlesque dance show">
        <VideoModule src="/projects/belenko-design-chou-chou-burlesque-dance-show.mp4" alt="Burlesque dance show in a restaurant interior by Belenko Design Studio" poster="/projects/belenko-design-barcelona-restaurant-interior-design-burlesque-dancers-mirrored-bar-poster.webp" posterMobile="/projects/belenko-design-barcelona-restaurant-interior-design-burlesque-dancers-mirrored-bar-poster-mobile.webp" logo="/projects/belenko-interior-design-burlesque-logo-white.png" logoAlt="Burlesque" landscape />
      </section>

      <section className="proposal-modules-row proposal-monkeys-row proposal-fitz-row proposal-pair-second" aria-label="Fitz bar">
        <VideoModule src="/projects/belenko-design-fitz-bar-interior-film.mp4" alt="Fitz bar interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-fitz-poster-2x.webp" logo="/projects/belenko-interior-design-fitz-logo-white.png" logoAlt="The Fitz" />
      </section>

      <section className="proposal-statement proposal-statement--cds proposal-statement--words" aria-label="Studio positioning">
        <WordsStatement desktop={[['We', 'design'], ['for', 'your'], ['business']]} phone={[['We'], ['design'], ['for'], ['your'], ['business']]} />
      </section>
      <div className="proposal-statement-hold proposal-statement-hold--words" aria-hidden="true" />

      <section className="proposal-intro-video-stage tl-stmt-1" aria-label="Intro film">
        <VideoModule src="/projects/belenko-design-chou-chou-restaurant-chisinau-film.mp4" alt="Belenko Design Studio showreel — restaurant, bar and hotel interiors" poster="/projects/belenko-interior-design-intro-poster-2x.webp" />
      </section>

      <section className="proposal-modules-row proposal-hero-film proposal-chou-party-row proposal-pair-second" aria-label="Chou Chou party film">
        <VideoModule src="/projects/belenko-design-chou-chou-party-film.mp4" alt="Chou Chou restaurant, Chișinău — party film by Belenko Design Studio" poster="/projects/belenko-interior-design-chou-chou-party-poster-2x.webp" logo="/projects/belenko-interior-design-chou-chou-logo-white.png" logoAlt="Chou Chou" />
      </section>

      <section className="proposal-modules-row proposal-hero-film proposal-mimosa-burger-row" aria-label="Mimosa Burger film">
        <VideoModule src="/projects/belenko-design-mimosa-burger-kyiv-film.mp4" alt="Mimosa Burger, Kyiv — interior film by Belenko Design Studio" poster="/projects/belenko-interior-design-mimosa-burger-poster-2x.webp" logo="/projects/belenko-interior-design-mimosa-burger-logo-white.png" logoAlt="Mimosa Burger" />
      </section>

      <section className="proposal-modules-row proposal-hero-film proposal-coco-row proposal-pair-second" aria-label="COCO New Japanese film">
        <VideoModule src="/projects/belenko-design-coco-new-japanese-film.mp4" alt="COCO New Japanese restaurant — interior film by Belenko Design Studio" poster="/projects/belenko-interior-design-coco-poster-2x.webp" logo="/projects/belenko-interior-design-coco-logo-white.png" logoAlt="COCO New Japanese" />
      </section>

      <section className="proposal-modules-row proposal-hero-film proposal-mamaliga-row" aria-label="Mamaliga restaurant film">
        <VideoModule src="/projects/belenko-design-mamaliga-restaurant-film.mp4" alt="Mamaliga restaurant — interior film by Belenko Design Studio" poster="/projects/belenko-interior-design-mamaliga-poster-2x.webp" logo="/projects/belenko-interior-design-mamaliga-logo-white.png" logoAlt="Mamaliga" />
      </section>

      <section className="proposal-modules-row proposal-hero-film proposal-bella-film-row proposal-pair-second" aria-label="Bella restaurant film">
        <VideoModule src="/projects/belenko-design-bella-restaurant-film.mp4" alt="Bella restaurant, Dnipro — interior film by Belenko Design Studio" poster="/projects/belenko-interior-design-bella-film-poster-3x.webp" logo="/projects/belenko-interior-design-bella-logo-white.png" logoAlt="Bella" />
      </section>

      <div className="studio-gallery-pin proposal-galleries-row">
        <StudioGallery
          bare
          slides={[
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-00.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-01.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-02.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-03.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-04.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-05.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-06.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-07.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-08.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-09.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-11.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-12.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-13.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-14.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-15.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-16.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-17.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-18.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-19.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-20.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-21.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-22.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-23.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-24.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-25.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-26.jpg',
            '/belenko-design-barcelona-restaurant-interior-design-studio-gallery-27.jpg',
          ]}
        />
        <div className="proposal-gallery-bella-inline">
          <VideoModule src="/projects/belenko-design-12-monkeys-bar-odesa-film.mp4" alt="12 Monkeys bar, Odesa — film by Belenko Design Studio" poster="/projects/belenko-interior-design-12-monkeys-poster-2x.webp" logo="/projects/belenko-interior-design-12-monkeys-logo-white.png" logoAlt="12 Monkeys" />
        </div>
      </div>

      <section className="proposal-bella-stage" aria-label="12 Monkeys">
        <VideoModule src="/projects/belenko-design-12-monkeys-bar-odesa-film.mp4" alt="12 Monkeys bar, Odesa — film by Belenko Design Studio" poster="/projects/belenko-interior-design-12-monkeys-poster-2x.webp" logo="/projects/belenko-interior-design-12-monkeys-logo-white.png" logoAlt="12 Monkeys" />
      </section>

      <section className="proposal-pixi-stage" aria-label="Pixi Istanbul">
        <PixiVideo />
      </section>

      <section className="proposal-statement proposal-statement--concept proposal-statement--words" aria-label="Our approach">
        <WordsStatement byLine desktop={[['Concepts', 'from'], ['the', 'first', 'idea'], ['to', 'the', 'first', 'guests']]} phone={[['Concepts'], ['from', 'the'], ['first', 'idea'], ['to', 'the'], ['first'], ['guests']]} />
      </section>
      <div className="proposal-statement-hold proposal-statement-hold--words" aria-hidden="true" />

      <section className="proposal-modules-row tl-stmt-2 proposal-agata-row" aria-label="Agatha">
        <VideoModule src="/projects/belenko-design-agatha-restaurant-interior-film.mp4" alt="Agatha restaurant interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-agata-poster2-2x.webp" logo="/projects/belenko-interior-design-agata-logo-white.png" logoAlt="Agatha" />
      </section>

      <section className="proposal-modules-row proposal-mimosa-row proposal-pair-second" aria-label="Mimosa">
        <VideoModule src="/projects/belenko-design-mimosa-restaurant-terrace-film.mp4" alt="Restaurant interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-video3-poster-2x.webp" logo="/projects/belenko-interior-design-mimosa-logo-white.png" logoAlt="Mimosa Brooklyn Pizza" />
      </section>


      <section className="proposal-saint-stage" aria-label="Saint Bar">
        <VideoModule src="/projects/belenko-design-saint-bar-interior-film.mp4" alt="Saint Bar interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-saint-poster2-2x.webp" posterMobile="/projects/belenko-interior-design-saint-poster-mobile-2x.webp" logo="/projects/belenko-interior-design-saint-logo-white.png" logoAlt="Saint Bar" landscape />
      </section>

      <section className="proposal-modules-row proposal-pixi-film-row proposal-pair-second" aria-label="Pixi Istanbul — film">
        <VideoModule src="/projects/belenko-design-pixi-istanbul-film.mp4" alt="Pixi, Istanbul — interior film by Belenko Design Studio" poster="/projects/belenko-interior-design-pixi-film-poster-2x.webp" logo="/projects/belenko-interior-design-pixi-logo-white.png" logoAlt="Pixi" />
      </section>

      <section className="proposal-statement proposal-statement--branding proposal-statement--words" aria-label="Branding">
        <WordsStatement byLine desktop={[['Branding', 'that'], ['reinforces'], ['the', 'concept']]} phone={[['Branding'], ['that'], ['reinforces'], ['the'], ['concept']]} />
        {/* orange starburst sticker: the link to the Branding page */}
        <a href="/branding" className="wstmt-sticker" aria-label="Check our branding work">
          <svg className="wstmt-sticker-burst" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50.0,0.0 56.9,11.1 67.1,3.0 69.8,15.8 82.1,11.7 80.3,24.6 93.3,25.0 87.1,36.5 99.2,41.3 89.5,50.0 99.2,58.7 87.1,63.5 93.3,75.0 80.3,75.4 82.1,88.3 69.8,84.2 67.1,97.0 56.9,88.9 50.0,100.0 43.1,88.9 32.9,97.0 30.2,84.2 17.9,88.3 19.7,75.4 6.7,75.0 12.9,63.5 0.8,58.7 10.5,50.0 0.8,41.3 12.9,36.5 6.7,25.0 19.7,24.6 17.9,11.7 30.3,15.8 32.9,3.0 43.1,11.1" /></svg>
          <span>Check</span>
        </a>
      </section>
      <div className="proposal-statement-hold proposal-statement-hold--words" aria-hidden="true" />


      <section className="proposal-modules-row proposal-monkeys-row tl-stmt-3" aria-label="12 Monkeys">
        <VideoModule src="/projects/belenko-design-12-monkeys-bar-odesa-interior.mp4" alt="12 Monkeys bar interior, Odesa — film by Belenko Design Studio" poster="/projects/belenko-interior-design-monkeys2-poster3-2x.webp" logo="/projects/belenko-interior-design-12-monkeys-old-logo-white.png" logoAlt="12 Monkeys" />
      </section>

      <section className="proposal-modules-row proposal-monkeys-row proposal-final-row proposal-pair-second" aria-label="Cent Aura">
        <VideoModule src="/projects/belenko-design-cent-aura-restaurant-interior-film.mp4" alt="Cent Aura restaurant interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-cent-aura-poster-2x.webp" logo="/projects/belenko-interior-design-cent-aura-logo-white.png" logoAlt="Cent Aura" />
      </section>

      <section className="proposal-modules-row proposal-monkeys-row proposal-final-row proposal-final-row--2" aria-label="Nikos">
        <VideoModule src="/projects/belenko-design-nikos-restaurant-interior-film.mp4" alt="Nikos restaurant interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-nikos-poster2-2x.webp" logo="/projects/belenko-interior-design-nikos-logo-white.png" logoAlt="Nikos" />
      </section>

      <section className="proposal-modules-row proposal-monkeys-row proposal-monica-row proposal-pair-second" aria-label="Monica pinza pasta bar">
        <VideoModule src="/projects/belenko-design-monica-pinza-pasta-bar-film.mp4" alt="Monica pinza pasta bar interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-monica-poster-2x.webp" logo="/projects/belenko-interior-design-monica-logo-white.png" logoAlt="Monica — pinza pasta bar" />
      </section>

      <section className="proposal-statement proposal-statement--ideas proposal-statement--words" aria-label="All ideas in one place">
        <WordsStatement byLine desktop={[['All', 'ideas'], ['you', 'need'], ['in', 'one', 'place']]} phone={[['All'], ['ideas'], ['you', 'need'], ['in', 'one'], ['place']]} />
      </section>
      <div className="proposal-statement-hold proposal-statement-hold--words" aria-hidden="true" />

      {/* The Services and Portfolio blocks live on their own pages now: /services and /projects. */}

      <section className="proposal-modules-row proposal-monkeys-cocktails-row" aria-label="12 Monkeys bar — cocktails film">
        <VideoModule src="/projects/belenko-design-12-monkeys-bar-cocktails-film.mp4" alt="12 Monkeys bar, Odesa — bartender film by Belenko Design Studio" poster="/projects/belenko-interior-design-12-monkeys-cocktails-poster-2x.webp" logo="/projects/belenko-interior-design-12-monkeys-logo-white.png" logoAlt="12 Monkeys" landscape />
      </section>

      <section className="proposal-modules-row proposal-monkeys-row proposal-ladies-row proposal-pair-second" aria-label="Ladies Room bar">
        <VideoModule src="/projects/belenko-design-ladies-room-bar-interior-film.mp4" alt="Ladies Room bar interior — film by Belenko Design Studio" poster="/projects/belenko-interior-design-ladies-room-poster-2x.webp" logo="/projects/belenko-interior-design-ladies-room-logo-white.png" logoAlt="Ladies Room" />
      </section>

      <section className="proposal-modules-row proposal-fitz-evening-row" aria-label="The Fitz — evening film">
        <VideoModule src="/projects/belenko-design-fitz-bar-evening-film.mp4" alt="The Fitz bar, Odesa — evening film by Belenko Design Studio" poster="/projects/belenko-interior-design-fitz-evening-poster-2x.webp" logo="/projects/belenko-interior-design-fitz-logo-white.png" logoAlt="The Fitz" />
      </section>

      <section className="proposal-modules-row proposal-saint-evening-row proposal-pair-second" aria-label="Saint Bar — evening film">
        <VideoModule src="/projects/belenko-design-saint-bar-evening-film.mp4" alt="Saint Bar — evening film by Belenko Design Studio" poster="/projects/belenko-interior-design-saint-evening-poster-2x.webp" logo="/projects/belenko-interior-design-saint-logo-white.png" logoAlt="Saint Bar" />
      </section>
      <section className="proposal-saint-stage proposal-olive-stage" aria-label="Steakhouse Kyiv — atmosphere film">
        <VideoModule src="/projects/belenko-design-steakhouse-kyiv-restaurant-atmosphere-film.mp4" alt="Steakhouse, Kyiv — restaurant atmosphere film by Belenko Design Studio" poster="/projects/belenko-interior-design-steakhouse-atmosphere-poster-3x.webp" logo="/projects/belenko-interior-design-steakhouse-logo-white.png" logoAlt="Steakhouse" landscape />
      </section>

      <section id="about" className="proposal-mission-stage">
        <StudioMission compact />
      </section>


      <HomeAwards />


      <HomeContactForm />

      <WorldMapReveal />

      <div className="proposal-outro">
        <div className="proposal-glitch-btn-wrap">
          <GlitchButton />
        </div>
        <ProposalFooter />
      </div>
      </div>
    </main>
  )
}
