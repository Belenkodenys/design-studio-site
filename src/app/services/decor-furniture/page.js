import { projects } from '../../../data/projects'
import ServicePageClient from '../ServicePageClient'

export const metadata = {
  title: { absolute: 'Custom Furniture & Decor for Restaurants | Belenko' },
  description: 'Bespoke furniture, lighting and decor for restaurants, bars and hotels: custom tables, chairs and FF&E that give the venue its character. Belenko Design.',
  keywords: 'custom restaurant furniture, hospitality furniture design, restaurant decor, bespoke furniture, custom lighting',
  openGraph: {
    url: 'https://www.belenko.design/services/decor-furniture',
    siteName: 'Belenko Design Studio',
    type: 'website',
    title: 'Decor & Furniture | Belenko Design Studio',
    description: 'Custom furniture and curated decor for hospitality spaces. Creating unique pieces that define your venue.',
    images: [{ url: 'https://www.belenko.design/belenko-design-barcelona-hospitality-decor-furniture-ffe-service.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.belenko.design/services/decor-furniture' },
}

export default function DecorFurniturePage() {
  return (
    <ServicePageClient slug="decor-furniture"
      serviceKey="decor"
      heroImage="/belenko-design-barcelona-hospitality-decor-furniture-ffe-service.png"
      stats={[
        { number: '250', labelKey: 'projectsCompleted' },
        { number: '27', labelKey: 'yearsExperience' },
        { number: '11', labelKey: 'countriesWorked' }
      ]}
      projects={projects.slice(0, 6)}
    />
  )
}
