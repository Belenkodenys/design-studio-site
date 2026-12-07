import './sixth-key.css'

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
      <header className="sk-top">
        <img
          className="sk-logo"
          src="/sixth-key/sixth-key-miami-logo.webp"
          alt="Sixth Key Miami"
          width="720"
          height="766"
        />
      </header>
      {/* full-screen film for phones goes here */}
      <section className="sk-film" aria-label="Sixth Key film" />

      {/* phones: two buttons fixed at the bottom of the screen */}
      <nav className="sk-actions" aria-label="Sixth Key">
        {/* TODO: put the reservation link here when it is known */}
        <a className="sk-btn sk-btn--book" href={BOOKING_URL}>Book a table</a>
        <a className="sk-btn sk-btn--map" href={MAP_URL} target="_blank" rel="noopener noreferrer">Address</a>
      </nav>
    </main>
  )
}
