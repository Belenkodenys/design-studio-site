import { projects } from '../../data/projects'
import ServicePageClient from '../services/ServicePageClient'

// Baku landing page (en) — one of three language versions (az / ru / en) built for the
// searches measured in Baku (Dec 2026). Home-design queries are carried by the Residential
// twin: /residential/locations/baku.

const URL = 'https://www.belenko.design/interior-design-baku'

export const metadata = {
  title: { absolute: "Interior Design Studio in Baku | Belenko Design" },
  description: "Interior design studio and interior design company in Baku: restaurants, hotels and private residences. 27 years, 250 projects, three restaurants in Baku.",
  keywords: ["interior design studio Baku", "interior design company Baku", "interior design firm Baku", "interior designer Baku", "luxury interior design Baku", "interior architect Baku", "restaurant interior design Baku", "hotel interior design Baku", "home interior design Baku", "residential interior design Baku"],
  openGraph: {
    url: URL,
    siteName: 'Belenko Design Studio',
    title: "Interior Design Studio in Baku | Belenko Design",
    description: "Interior design studio and interior design company in Baku: restaurants, hotels and private residences. 27 years, 250 projects, three restaurants in Baku.",
    images: [{ url: 'https://www.belenko.design/projects/belenko-design-barcelona-restaurant-interior-design-iva-baku-v2-01.webp', width: 1200, height: 630 }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Interior Design Studio in Baku | Belenko Design",
    description: "Interior design studio and interior design company in Baku: restaurants, hotels and private residences. 27 years, 250 projects, three restaurants in Baku.",
  },
  alternates: {
    canonical: URL,
    languages: {
      az: 'https://www.belenko.design/interyer-dizayn-baki',
      ru: 'https://www.belenko.design/dizayn-interera-baku',
      en: 'https://www.belenko.design/interior-design-baku',
      'x-default': 'https://www.belenko.design/interior-design-baku'
    }
  },
}

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Interior design",
  "name": "Interior design studio in Baku",
  "description": "Interior design in Baku: restaurants, bars, hotels and private residences — concept, interior and lighting design, furnishing and design supervision.",
  "url": "https://www.belenko.design/interior-design-baku",
  "provider": {
    "@type": "ProfessionalService",
    "@id": "https://www.belenko.design/#organization",
    "name": "Belenko Design Studio",
    "url": "https://www.belenko.design"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Baku",
      "containedInPlace": {
        "@type": "Country",
        "name": "Azerbaijan"
      }
    }
  ]
}

// The studio's three restaurants in Baku: Iva, M'EAT, Baku Cafe
const bakuProjects = projects.filter((p) => /Baku/.test(p.location))

const sections = [
  {
    "title": "Restaurant and bar interior design in Baku",
    "text": [
      "Restaurants, cocktail bars and cafés: concept and positioning, space planning, interior and lighting design, custom furniture and branding — from the first sketch to opening night."
    ]
  },
  {
    "title": "Hotel interior design",
    "text": [
      "Boutique hotels and hotel restaurants: public areas, rooms and suites designed as one guest experience."
    ]
  },
  {
    "title": "Home interior design in Baku",
    "text": [
      "Private apartments, penthouses and residences are designed by Belenko Residential: luxury interior design and residential interior design with complete project delivery."
    ],
    "link": {
      "href": "/residential/locations/baku",
      "label": "Home interior design in Baku →"
    }
  },
  {
    "title": "Interior designer and interior architect in one team",
    "text": [
      "Architects, interior designers, 3D visualisers and FF&E specialists work as one team: from space planning and materials to furniture, lighting and design supervision."
    ]
  }
]

const faqs = [
  {
    "question": "How much does interior design cost in Baku?",
    "answer": "The fee is calculated individually: it depends on the area, the type of venue, the scope of work and the level of detail. Tell us about your project and we will prepare a proposal."
  },
  {
    "question": "Do you work in Baku from Barcelona?",
    "answer": "Yes. The project is led from the Barcelona studio, with site visits at key stages and local contractors in Baku. We have designed three restaurants in the city: Iva, M’EAT and Baku Cafe."
  },
  {
    "question": "Which languages do you work in?",
    "answer": "In English and Russian."
  },
  {
    "question": "How do I start a project with the studio?",
    "answer": "Write to us or send an enquiry from the site: the first consultation is free. Once we know the property and the brief, we prepare a proposal with the scope of work and the timeline."
  }
]

export default function InteriorDesignBakuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <ServicePageClient
        lang="en"
        path="/interior-design-baku"
        title="Interior design studio in Baku"
        subtitle="Belenko is an international interior design company with three restaurants designed in Baku: restaurants, bars, hotels and private residences from concept to opening"
        heroImage="/projects/belenko-design-barcelona-restaurant-interior-design-iva-baku-v2-01.webp"
        stats={[{"number": "250", "label": "Completed projects"}, {"number": "27", "label": "Years of experience"}, {"number": "3", "label": "Restaurants in Baku"}]}
        introTitle="An interior design firm with experience in Baku"
        introText={[
          "Belenko Design is an interior design studio based in Barcelona with 27 years of experience and 250 completed projects in 11 countries. In Baku the studio has designed three restaurants: Iva (2025), M’EAT (2016) and Baku Cafe (2016).",
          "We treat interior design as a business tool: architecture, lighting and atmosphere work together so that guests stay longer, come back and recommend the place. The same team of interior designers and architects develops the concept, the interior, the lighting and the furnishing.",
          "Projects in Baku are led from the Barcelona studio, with site visits at key stages and local contractors on site."
]}
        sections={sections}
        projects={bakuProjects}
        projectAltLabel="interior design"
        faqs={faqs}
        ctaTitle="Planning a project in Baku?"
        ctaSubtitle="Tell us about it — the first consultation is free"
        altLink={[{"href": "/interyer-dizayn-baki", "lang": "az", "label": "Azərbaycan dilində: Bakıda interyer dizayn studiyası"}, {"href": "/dizayn-interera-baku", "lang": "ru", "label": "На русском: студия дизайна интерьера в Баку"}]}
      />
    </>
  )
}
