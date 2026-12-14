import { projects } from '../../../data/projects'
import ServicePageClient from '../ServicePageClient'

export const metadata = {
  title: { absolute: 'Author Supervision & Site Oversight | Belenko Design' },
  description: "Author supervision during construction: the design intent is protected on site, from demolition to opening, every detail checked by our architects.",
  keywords: 'design supervision, construction oversight, project management, site supervision, design implementation',
  openGraph: {
    url: 'https://www.belenko.design/services/author-supervision',
    siteName: 'Belenko Design Studio',
    type: 'website',
    title: 'Author Supervision | Belenko Design Studio',
    description: 'Ensuring design intent is realized on site. Expert supervision from construction to opening.',
    images: [{ url: 'https://www.belenko.design/belenko-design-barcelona-hospitality-author-supervision-service.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.belenko.design/services/author-supervision' },
}

export default function AuthorSupervisionPage() {
  return (
    <ServicePageClient slug="author-supervision"
      serviceKey="supervision"
      heroImage="/belenko-design-barcelona-hospitality-author-supervision-service.png"
      stats={[
        { number: '150+', labelKey: 'projectsSupervised' },
        { number: '27', labelKey: 'yearsExperience' },
        { number: '98%', labelKey: 'clientSatisfaction' }
      ]}
      projects={projects.slice(0, 6)}
    />
  )
}
