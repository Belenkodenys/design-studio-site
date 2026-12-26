import ClientLanding from './clients/proposal/ClientLanding'
import { homeFaq } from './clients/proposal/homeFaq'
import './clients/proposal/layout.css'

export const metadata = {
  title: 'Belenko Design Studio — Hospitality Interior Design',
  description: 'Hospitality interior design studio in Barcelona, founded 2000. Restaurants, cocktail bars and boutique hotels designed as business products. 250 venues.',
  alternates: {
    canonical: 'https://www.belenko.design/'
  },
  openGraph: {
    title: 'Belenko Design Studio — Hospitality Interior Design',
    description: 'Belenko Design Studio — hospitality interior design studio in Barcelona, founded 2000. Restaurants, bars, hotels and beach clubs designed as business products: concept, interior, brand, FF&E and opening. 250 venues in 11 countries, projects in Europe and the U.S.',
    url: 'https://www.belenko.design/',
    siteName: 'Belenko Design Studio',
    type: 'website',
    images: [
      {
        url: '/og-belenko-restaurant-interior-design-studio-barcelona.jpg',
        width: 1200,
        height: 630,
        alt: 'Belenko Design Studio — Hospitality Interior Design'
      }
    ]
  }
}

// Films on the home page as VideoObject structured data so Google Video can
// index them under Belenko Design.
const homeVideosLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "VideoObject",
      "name": "Steakhouse, Kyiv — restaurant atmosphere film by Belenko Design",
      "description": "Atmosphere film of the Steakhouse restaurant in Kyiv designed by Belenko Design Studio, Barcelona: olive trees, marble bar, table lamps.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-steakhouse-atmosphere-poster-3x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-steakhouse-kyiv-restaurant-atmosphere-film.mp4",
      "uploadDate": "2026-12-08",
      "duration": "PT0M44S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Chou Chou restaurant, Chișinău — interior design by Belenko Design",
      "description": "Film of the Chou Chou restaurant interior in Chișinău designed by Belenko Design Studio, Barcelona: chandelier, mosaic floor, dining room.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-intro-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-chou-chou-restaurant-chisinau-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M55S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Burlesque dance show at Chou Chou — Belenko Design",
      "description": "Burlesque dance show in the Chou Chou restaurant interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-design-barcelona-restaurant-interior-design-burlesque-dancers-mirrored-bar-poster.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-chou-chou-burlesque-dance-show.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M28S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Fitz bar — interior design by Belenko Design",
      "description": "Film of the Fitz bar interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-fitz-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-fitz-bar-interior-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M26S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "12 Monkeys bar, Odesa — interior design by Belenko Design",
      "description": "Film of the 12 Monkeys bar in Odesa designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-12-monkeys-bar-chandelier-cascade-poster-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-12-monkeys-bar-odesa-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M26S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Pixi bar — interior design by Belenko Design",
      "description": "Film of the Pixi bar interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-pixi-poster3-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-pixi-bar-interior-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT1M49S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Agatha restaurant — interior design by Belenko Design",
      "description": "Film of the Agatha restaurant interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-agatha-restaurant-crystal-ceiling-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-agatha-restaurant-interior-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M32S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Mimosa restaurant — interior and terrace by Belenko Design",
      "description": "Film of the Mimosa restaurant and its terrace designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-video3-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-mimosa-restaurant-terrace-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M22S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Saint Bar — interior design by Belenko Design",
      "description": "Film of the Saint Bar interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-saint-poster2-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-saint-bar-interior-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT4M21S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "12 Monkeys bar interior, Odesa — Belenko Design",
      "description": "Interior film of the 12 Monkeys bar in Odesa designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-12-monkeys-bar-odesa-chandelier-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-12-monkeys-bar-odesa-interior.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M18S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Cent Aura restaurant — interior design by Belenko Design",
      "description": "Film of the Cent Aura restaurant interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-cent-aura-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-cent-aura-restaurant-interior-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M49S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Nikos restaurant — interior design by Belenko Design",
      "description": "Film of the Nikos restaurant interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-nikos-poster2-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-nikos-restaurant-interior-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M59S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Monica pinza pasta bar — interior design by Belenko Design",
      "description": "Film of the Monica pinza pasta bar interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-monica-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-monica-pinza-pasta-bar-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M24S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Ladies Room bar — interior design by Belenko Design",
      "description": "Film of the Ladies Room bar interior designed by Belenko Design Studio.",
      "thumbnailUrl": "https://www.belenko.design/projects/belenko-interior-design-ladies-room-poster-colour-2x.webp",
      "contentUrl": "https://www.belenko.design/projects/belenko-design-ladies-room-bar-interior-film.mp4",
      "uploadDate": "2026-12-03",
      "duration": "PT0M14S",
      "publisher": {
        "@type": "Organization",
        "name": "Belenko Design Studio",
        "url": "https://www.belenko.design/"
      }
    }
  ]
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeVideosLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: homeFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      }) }} />
      <ClientLanding />
    </>
  )
}
