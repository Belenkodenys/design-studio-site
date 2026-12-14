import { projects } from '../../../data/projects'
import ServicePageClient from '../ServicePageClient'

export const metadata = {
  title: { absolute: 'Hospitality Architecture | Belenko Design' },
  description: 'Architecture for restaurants, bars and hotels: space planning, facades, terraces and new buildings for hospitality. Barcelona studio, 250 venues built.',
  keywords: 'hospitality architecture, restaurant architecture, hotel architecture, commercial architecture, space planning',
  openGraph: {
    url: 'https://www.belenko.design/services/architecture',
    siteName: 'Belenko Design Studio',
    type: 'website',
    title: 'Hospitality Architecture | Belenko Design Studio',
    description: 'Architectural solutions for hospitality venues. Creating spaces that function beautifully and inspire emotionally.',
    images: [{ url: 'https://www.belenko.design/belenko-design-barcelona-hospitality-hospitality-architecture-service.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.belenko.design/services/architecture' },
}

export default function ArchitecturePage() {
  return (
    <ServicePageClient slug="architecture"
      serviceKey="architecture"
      heroImage="/belenko-design-barcelona-hospitality-hospitality-architecture-service.png"
      stats={[
        { number: '150+', labelKey: 'projectsBuilt' },
        { number: '27', labelKey: 'yearsExperience' },
        { number: '50K+', labelKey: 'sqmDesigned' }
      ]}
      projects={projects.slice(0, 6)}
    />
  )
}
