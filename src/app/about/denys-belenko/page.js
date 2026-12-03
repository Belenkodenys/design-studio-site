import Link from 'next/link'
import SubpageShell from '../../../components/subpage/SubpageShell'
import { FOUNDER } from '../../../components/FounderBlock'
import '../../../components/FounderBlock.css'

const BASE = 'https://www.belenko.design'

export const metadata = {
  title: 'Denys Belenko — Founder & Creative Director | Belenko Design Studio',
  description:
    'Denys Belenko — architect, designer and entrepreneur, founder and creative director of Belenko Design, an international hospitality design studio in Barcelona. 25+ years of experience; Restaurant & Bar Design Awards, Kyoto Global Design Awards, FoodInSpace Awards.',
  alternates: { canonical: `${BASE}/about/denys-belenko` },
  openGraph: {
    title: 'Denys Belenko — Founder & Creative Director of Belenko Design',
    description:
      'Architect, designer and entrepreneur. Founder of Belenko Design, an international hospitality design studio based in Barcelona.',
    url: `${BASE}/about/denys-belenko`,
    siteName: 'Belenko Design Studio',
    type: 'profile',
    images: [{ url: FOUNDER.og, width: 1200, height: 630, alt: 'Denys Belenko, founder of Belenko Design Studio' }]
  }
}

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${BASE}/about/denys-belenko#person`,
  name: 'Denys Belenko',
  jobTitle: 'Founder & Creative Director',
  description: metadata.description,
  image: `${BASE}${FOUNDER.studio}`,
  url: `${BASE}/about/denys-belenko`,
  worksFor: { '@type': 'Organization', name: 'Belenko Design Studio', url: `${BASE}/` },
  founder: { '@type': 'Organization', name: 'Belenko Design Studio', url: `${BASE}/` },
  knowsAbout: ['Hospitality interior design', 'Restaurant design', 'Bar design', 'Hotel design', 'Branding', 'Architecture'],
  award: ['Restaurant & Bar Design Awards', 'Kyoto Global Design Awards', 'FoodInSpace Awards'],
  address: { '@type': 'PostalAddress', addressLocality: 'Barcelona', addressCountry: 'ES' }
}

export default function FounderPage() {
  return (
    <SubpageShell current="/about" title={FOUNDER.name} lead={FOUNDER.role}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <article className="founder-page">
        <div className="founder-page-hero">
          <figure>
            <img
              src={FOUNDER.studio}
              srcSet={`${FOUNDER.studioM} 700w, ${FOUNDER.studio} 1096w`}
              sizes="(max-width: 820px) 100vw, 550px"
              width="1096"
              height="1436"
              alt="Denys Belenko, founder of Belenko Design Studio, in an interior designed by the studio"
            />
          </figure>
          <div>
            <p className="founder-eyebrow">Founder &amp; Creative Director</p>
            <blockquote className="founder-quote">
              <p>&ldquo;{FOUNDER.quote}&rdquo;</p>
            </blockquote>
          </div>
        </div>

        <div className="founder-page-body">
          <div>
            {FOUNDER.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>At the heart of his philosophy is a belief that exceptional design is defined not only by how a space looks, but by how it makes people feel.</p>

            <div className="founder-page-awards">
              <h2>Recognition</h2>
              <ul>
                <li>Restaurant &amp; Bar Design Awards</li>
                <li>Kyoto Global Design Awards</li>
                <li>FoodInSpace Awards</li>
              </ul>
            </div>

            <p style={{ marginTop: 28 }}>
              <Link href="/about" className="founder-more">&larr; About the studio</Link>
            </p>
          </div>
          <figure>
            <img
              src={FOUNDER.portrait}
              srcSet={`${FOUNDER.portraitM} 600w, ${FOUNDER.portrait} 965w`}
              sizes="(max-width: 820px) 100vw, 360px"
              width="965"
              height="1630"
              alt="Denys Belenko, architect and designer, Barcelona"
              loading="lazy"
            />
          </figure>
        </div>
      </article>
    </SubpageShell>
  )
}
