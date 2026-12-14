import { projects } from '../../../data/projects'
import ServicePageClient from '../ServicePageClient'

export const metadata = {
  title: { absolute: 'Restaurant Branding & Graphic Design | Belenko' },
  description: 'Branding for restaurants, bars and hotels: naming, logo, visual identity, menus, signage and every guest touchpoint designed together with the interior.',
  keywords: 'restaurant branding, hospitality branding, menu design, logo design, restaurant visual identity, signage design',
  openGraph: {
    url: 'https://www.belenko.design/services/branding',
    siteName: 'Belenko Design Studio',
    type: 'website',
    title: 'Branding & Graphic Design | Belenko Design Studio',
    description: 'Creating cohesive brand identities for hospitality venues. From logo to menu to signage.',
    images: [{ url: 'https://www.belenko.design/belenko-design-barcelona-hospitality-restaurant-branding-service.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.belenko.design/services/branding' },
}

export default function BrandingPage() {
  return (
    <ServicePageClient slug="branding"
      serviceKey="branding"
      heroImage="/belenko-design-barcelona-hospitality-restaurant-branding-service.png"
      stats={[
        { number: '250', labelKey: 'brandsCreated' },
        { number: '27', labelKey: 'yearsExperience' },
        { number: '11', labelKey: 'countriesWorked' }
      ]}
      projects={projects.slice(0, 6)}
    />
  )
}
