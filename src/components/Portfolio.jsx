'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { projects } from '../data/projects'
import { useLanguage } from '../i18n/LanguageContext'
import './Portfolio.css'

const MOBILE_PREVIEW = 3

function Card({ project }) {
  return (
    <Link href={`/project/${project.id}`} className="portfolio-card">
      {project.image && (
        <img className="portfolio-card-img" src={project.image} alt={`${project.title} — ${project.category.toLowerCase()} interior design in ${project.location} by Belenko Design Studio`} loading="lazy" />
      )}
      <div className="portfolio-card-info">
        <h3>{project.title}</h3>
        <span>{project.category}</span>
      </div>
    </Link>
  )
}

// On phones only the first three projects are shown; "More" unfolds the rest
// as an accordion. On wider screens every project is shown at once (CSS).
function Portfolio() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  // Desktop: cards rise and fade in as they scroll into view, staggered by column.
  useEffect(() => {
    const root = ref.current
    if (!root || window.innerWidth < 721 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = Array.from(root.querySelectorAll('.portfolio-card'))
    cards.forEach((c) => c.classList.add('is-reveal'))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const el = e.target
        const col = Math.round((el.getBoundingClientRect().left - root.getBoundingClientRect().left) / Math.max(1, el.offsetWidth + 24))
        el.style.transitionDelay = `${col * 120}ms`
        el.classList.add('is-in')
        setTimeout(() => { el.style.transitionDelay = '' }, 1300 + col * 120)
        io.unobserve(el)
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 })
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])
  const head = projects.slice(0, MOBILE_PREVIEW)
  const rest = projects.slice(MOBILE_PREVIEW)

  return (
    <section className="portfolio" ref={ref}>
      <div className="portfolio-grid">
        {head.map((project) => (
          <Card key={project.id} project={project} />
        ))}
        <div className={`portfolio-more-wrap${open ? ' is-open' : ''}`}>
          <div className="portfolio-more-inner">
            {rest.map((project) => (
              <Card key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
      {!open && rest.length > 0 && (
        <button type="button" className="portfolio-more-btn" onClick={() => setOpen(true)}>
          More Projects <span className="portfolio-more-arrow" aria-hidden="true">→</span>
        </button>
      )}
    </section>
  )
}

export default Portfolio
