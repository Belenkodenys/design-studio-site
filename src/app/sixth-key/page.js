import './sixth-key.css'

export const metadata = {
  title: 'Sixth Key — Miami',
  description: 'Sixth Key, Miami — a project by Belenko Design Studio.',
  // working page: not in the sitemap and closed to search engines until it is ready
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.belenko.design/sixth-key' }
}

export default function SixthKeyPage() {
  return (
    <main className="sk">
      <header className="sk-top">
        <img
          className="sk-logo"
          src="/sixth-key/sixth-key-miami-logo.webp"
          alt="Sixth Key Miami"
          width="1272"
          height="1354"
        />
      </header>
      {/* full-screen film for phones goes here */}
      <section className="sk-film" aria-label="Sixth Key film" />
    </main>
  )
}
