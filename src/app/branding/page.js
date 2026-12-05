import SubpageShell from '../../components/subpage/SubpageShell'
import '@fontsource/caveat/500.css'
import './branding.css'
import BrandingStack from './BrandingStack'
import { gallery } from './gallery'

export const metadata = {
  title: 'Branding — Identity for Restaurants, Bars & Hotels',
  description:
    'Hospitality branding by Belenko Design Studio: naming, logo and visual identity, menus, signage, tableware, uniforms and guest touchpoints designed as one system with the interior. Cases: Roya, Filosofia.',
  alternates: { canonical: 'https://www.belenko.design/branding' },
  openGraph: {
    title: 'Branding — Belenko Design Studio',
    description: 'Identity, menus, signage and every guest touchpoint — designed together with the interior so the venue reads as one idea.',
    url: 'https://www.belenko.design/branding',
    type: 'website',
    images: [{ url: 'https://www.belenko.design/projects/belenko-interior-design-roya-menu-gold-v2-cut.webp', width: 1536, height: 1024 }]
  }
}

// Gallery: add images in gallery.js (transparent cut-outs, with their aspect
// ratio `ar`). Layout and motion live in BrandingStack.jsx.

export default function BrandingPage() {
  return (
    <SubpageShell
      current="/branding"
      wide
      title={<>Branding<span className="brand-wow" aria-hidden="true">Wow</span></>}
      lead="Branding that reinforces the concept: the name, the mark, the menu in the guest’s hands, the sign above the door and the uniform of the person who serves them — designed as one system with the interior."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Hospitality branding',
            serviceType: 'Brand identity design for restaurants, bars and hotels',
            url: 'https://www.belenko.design/branding',
            provider: { '@id': 'https://www.belenko.design/#organization' },
            areaServed: ['Spain', 'Europe', 'United States'],
            description:
              'Naming, logo and visual identity, menus, signage, tableware, uniforms and digital touchpoints for hospitality venues, designed together with the interior.'
          })
        }}
      />

      <BrandingStack items={gallery} />
    </SubpageShell>
  )
}
