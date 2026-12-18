import Link from 'next/link'
import SubpageShell from '../../components/subpage/SubpageShell'
import WheelBob from '../../components/subpage/WheelBob'
import { sections } from '../clients/proposal/sections'

export const metadata = {
  title: 'Services — Hospitality Design Packages',
  description:
    'Four ways to work with Belenko Design Studio: Concept & Interior, Full-Service from concept to opening, Brand & Guest Experience, Consulting and Audit.',
  alternates: { canonical: 'https://www.belenko.design/services' },
  openGraph: {
    title: 'Services — Belenko Design Studio',
    description: 'Concept & Interior · Full-Service · Brand & Guest Experience · Consulting / Audit.',
    url: 'https://www.belenko.design/services',
    type: 'website',
    images: [{ url: 'https://www.belenko.design/og-belenko-logo.jpg', width: 1200, height: 630 }]
  }
}

const venueTypes = [
  ['restaurant-design', 'Restaurant interior design'],
  ['bar-design', 'Bar interior design'],
  ['cafe-design', 'Café design'],
  ['hotel-design', 'Hotel design'],
  ['concept-positioning', 'Concept & positioning'],
  ['architecture', 'Architecture & space planning'],
  ['interior-design', 'Interior design'],
  ['decor-furniture', 'Decor & furniture'],
  ['branding', 'Branding'],
  ['creative-content', 'Creative content'],
  ['author-supervision', 'Author supervision'],
  // Language / city landing pages (full paths, not /services/ slugs)
  ['/diseno-de-restaurantes-barcelona', 'Diseño de restaurantes · ES'],
  // Baku landing page (its Russian and Azerbaijani versions are linked from the page itself)
  ['/interior-design-baku', 'Interior design in Baku']
]

export default function ServicesPage() {
  return (
    <SubpageShell
      current="/services"
      full
      title="Services"
      lead="Four ways to work with the studio — from a concept-and-interior package to a full-service project with one point of accountability from the first sketch to opening night."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Belenko Design Studio services',
            itemListElement: sections.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Service',
                name: s.title,
                description: s.body,
                url: `https://www.belenko.design/clients/proposal/${s.slug}`,
                provider: { '@id': 'https://www.belenko.design/#organization' },
                areaServed: ['Spain', 'Europe', 'United States']
              }
            }))
          })
        }}
      />
      <WheelBob selector=".svc-package, .svc-types" />
      <div className="svc-packages">
        {sections.map((s, i) => (
          <div key={s.slug} className="svc-package">
            <Link href={`/clients/proposal/${s.slug}`} className="svc-package-main">
              <div className="svc-package-num">{String(i + 1).padStart(2, '0')}</div>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Link>
            {s.link && (
              <Link href={s.link.href} className="svc-package-link">{s.link.label} →</Link>
            )}
          </div>
        ))}
      </div>

      <div className="svc-types">
        <h2>By venue type and discipline</h2>
        <div className="svc-types-grid">
          {venueTypes.map(([slug, label]) => (
            <Link key={slug} href={slug.startsWith('/') ? slug : `/services/${slug}`}>{label}</Link>
          ))}
        </div>
      </div>
    </SubpageShell>
  )
}
