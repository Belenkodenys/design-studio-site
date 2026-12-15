'use client'

import { useEffect, useState } from 'react'
import './SiteTopBar.css'

// Fixed top menu bar shared by the whole studio site: on the home page it sits
// low over the hero and reacts to the sticky stack; on every other page it is a
// compact dark bar from the start. Hides while scrolling down, returns on the
// way up; on phones the links fold into a dropdown under the bar.
export default function SiteTopBar({ home = false, setServicesOpen = () => {}, setPortfolioOpen = () => {}, spacer = true }) {
  // Same behaviour as the Residential page header: full height at the top of
  // the page, hides while scrolling down, comes back compact (dark bar) when
  // scrolling up; the mobile menu is a dropdown panel under the bar.
  const [mode, setMode] = useState('top') // 'top' | 'compact' | 'hidden'
  const [menuOpen, setMenuOpen] = useState(false)
  // Desktop, home page: on first paint the links spring in from the right one
  // after another, then the logo springs in from the left.
  const [intro, setIntro] = useState(home)
  useEffect(() => {
    if (!home) return
    if (window.innerWidth < 900 || window.innerHeight <= 520 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setIntro(false); return }
    const t = setTimeout(() => setIntro(false), 3200)
    return () => clearTimeout(t)
  }, [home])
  useEffect(() => {
    let lastY = window.scrollY || 0
    let cur = 'top'
    const onScroll = () => {
      const y = window.scrollY || 0
      const d = y - lastY
      if (Math.abs(d) < 2 && y > 10) return
      lastY = y
      const next = y <= 10 ? 'top' : d > 0 ? 'hidden' : 'compact'
      if (next !== cur) {
        cur = next
        if (next === 'hidden') setMenuOpen(false)
        setMode(next)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Deep links (/#portfolio etc.) land on the section, already unfolded.
  useEffect(() => {
    if (!home) return
    const id = (window.location.hash || '').replace('#', '')
    if (!['portfolio', 'services', 'about', 'contact'].includes(id)) return
    const t = setTimeout(() => go({ preventDefault() {} }, id), 500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const go = (e, id) => {
    // Subpages: the links are ordinary navigation (the logo goes home).
    if (!home) { setMenuOpen(false); if (id === 'top') { e.preventDefault(); window.location.href = '/' } return }
    e.preventDefault()
    setMenuOpen(false)
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    // Expand the target accordion so it opens already unfolded.
    if (id === 'services') setServicesOpen(true)
    if (id === 'portfolio') setPortfolioOpen(true)

    const el = document.getElementById(id)
    if (!el) return
    // Prefer the accordion header so the section's TITLE lands just under the
    // bar (its true beginning), not the empty top padding above it.
    const target =
      el.querySelector('.proposal-services-head, .proposal-portfolio-head') || el
    // The homepage panels are a sticky "stack": once scrolled, a stuck panel's
    // offsetTop / getBoundingClientRect report its *stuck* position, not its
    // place in the document. So compute the natural document position of the
    // stack child by summing the heights of the siblings above it (layout is
    // unaffected by sticky), then add the target's offset inside that child.
    // Defer a frame so any expand has been committed to the DOM before measuring.
    requestAnimationFrame(() => {
      const gap = 24
      const barH = 84
      const stack = el.closest('.proposal-stack')
      // Sticky panels report their *stuck* position; switch the stack to a
      // plain flow for one synchronous measurement, then restore it.
      if (stack) stack.classList.add('is-measuring')
      const y = target.getBoundingClientRect().top + window.scrollY
      if (stack) stack.classList.remove('is-measuring')
      window.scrollTo({ top: Math.max(0, y - barH - gap), behavior: 'smooth' })
    })
  }

  const cls = `proposal-topbar${home ? '' : ' is-solid'}${intro ? ' is-intro' : ''}${menuOpen ? ' is-compact is-menu-open' : mode === 'hidden' ? ' is-hidden' : mode === 'compact' ? ' is-compact' : ''}`
  const links = [
    ['/projects', null, 'Our Works'],
    ['/services', null, 'Services'],
    ['/about', null, 'About Us'],   // always the About page (on the home page it used to scroll to a section)
    ['/awards', null, 'Awards'],
    ['/blog', null, 'Journal'],
    ['/career', null, 'Career'],
    ['/contact', 'contact', 'Contacts']
  ]
  const waIcon = (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z" /></svg>
  )

  return (
    <>
    <header className={cls}>
      <div className="proposal-topbar-bar">
        <nav className="proposal-topbar-row" aria-label="Main">
          <a
            href="#top"
            className="proposal-topbar-logo"
            onClick={(e) => go(e, 'top')}
            aria-label="Belenko Studio — back to top"
          >
            <img src="/belenko-logo-footer.png" alt="Belenko" />
          </a>
          <div className="proposal-topbar-right">
            {links.map(([href, id, label], i) => (
              <a key={label} className="proposal-topbar-link" style={{ '--i': i }} href={href} onClick={id ? (e) => go(e, id) : undefined}>{label}</a>
            ))}
            <div className="proposal-topbar-icons">
              <button
                type="button"
                className="proposal-topbar-tip proposal-topbar-burger"
                data-tip="Menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <svg aria-hidden="true" width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M0 1h20M0 7h20M0 13h20" /></svg>
              </button>
              <a
                className="proposal-topbar-tip proposal-topbar-wa"
                data-tip="WhatsApp"
                href="https://wa.me/34671825489"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                {waIcon}
              </a>
            </div>
          </div>
        </nav>
        {menuOpen && (
          <div className="proposal-topbar-menu">
            {links.map(([href, id, label]) => (
              <a key={label} href={href} onClick={id ? (e) => go(e, id) : () => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        )}
      </div>
    </header>
    {!home && spacer && <div className="proposal-topbar-spacer" aria-hidden="true" />}
    </>
  )
}

