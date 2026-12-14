import { projects } from '../../../data/projects'
import ServicePageClient from '../ServicePageClient'

export const metadata = {
  title: { absolute: 'Creative & Visual Content for Hospitality | Belenko' },
  description: 'Photography, video and visual content for restaurants, bars and hotels: launch campaigns and social media content that show the venue at its best.',
  keywords: 'restaurant photography, hospitality video, food photography, interior photography, social media content',
  openGraph: {
    url: 'https://www.belenko.design/services/creative-content',
    siteName: 'Belenko Design Studio',
    type: 'website',
    title: 'Creative & Visual Content | Belenko Design Studio',
    description: 'Capturing the essence of hospitality spaces through photography, video, and visual storytelling.',
    images: [{ url: 'https://www.belenko.design/belenko-design-barcelona-hospitality-creative-content-service.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.belenko.design/services/creative-content' },
}

export default function CreativeContentPage() {
  return (
    <ServicePageClient slug="creative-content"
      serviceKey="creative"
      heroImage="/belenko-design-barcelona-hospitality-creative-content-service.png"
      stats={[
        { number: '250', labelKey: 'projectsCompleted' },
        { number: '27', labelKey: 'yearsExperience' },
        { number: '11', labelKey: 'countriesWorked' }
      ]}
      projects={projects.slice(0, 6)}
    />
  )
}
