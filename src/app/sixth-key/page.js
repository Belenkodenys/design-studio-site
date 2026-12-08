import './sixth-key.css'
import SixthKeyFilm from './SixthKeyFilm'

export const metadata = {
  title: 'Sixth Key — Miami',
  description: 'Sixth Key, Miami — a project by Belenko Design Studio.',
  // working page: not in the sitemap and closed to search engines until it is ready
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.belenko.design/sixth-key' }
}

// Reservation link: not provided yet, the button stays on the page until it is.
const BOOKING_URL = '#book'
// Opens Google Maps straight away (search by the venue's name until the exact address is known).
const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Sixth+Key+Miami'

export default function SixthKeyPage() {
  return (
    <main className="sk">
      <section className="sk-hero">
        <SixthKeyFilm />
        <img
          className="sk-logo"
          src="/sixth-key/sixth-key-miami-logo-white.webp"
          alt="Sixth Key Miami"
          width="720"
          height="766"
        />

        {/* drop-down menu: three bars, top right */}
        <details className="sk-menu">
          <summary aria-label="Menu">
            <span /><span /><span />
          </summary>
          <nav className="sk-menu-list" aria-label="Menu">
            <a href={BOOKING_URL}>Book Table</a>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer">Get Direction</a>
          </nav>
        </details>
      </section>

      {/* two buttons over the film, at the bottom of the screen */}
      <nav className="sk-actions" aria-label="Sixth Key">
        {/* TODO: put the reservation link here when it is known */}
        <a className="sk-btn sk-btn--book" href={BOOKING_URL}>Book Table</a>
        <a className="sk-btn sk-btn--map" href={MAP_URL} target="_blank" rel="noopener noreferrer">Get Direction</a>
      </nav>
    </main>
  )
}
