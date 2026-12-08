import { Analytics } from '@vercel/analytics/react'
import { LanguageProvider } from '../i18n/LanguageContext'
import CookieConsent from '../components/CookieConsent'
import '../index.css'
import '../App.css'
import './typography.css'

export const metadata = {
  metadataBase: new URL('https://www.belenko.design'),
  title: {
    default: 'Restaurant Interior Design Barcelona | Belenko Design Studio',
    template: '%s | Belenko Design'
  },
  description: 'Belenko Design — restaurant interior design studio and hospitality design studio in Europe, based in Barcelona. Luxury interior design for restaurants, cocktail bars and boutique hotels; international restaurant architects with 27 years of experience and 250 projects in Spain, Portugal, France, Italy, Germany, the UK and the US.',
  keywords: [
    // Core positioning
    'restaurant interior design studio',
    'hospitality design studio Europe',
    'luxury interior design Barcelona',
    'cocktail bar interior design',
    'boutique hotel interior design',
    'international restaurant architects',

    // Barcelona & Spain
    'restaurant interior design Barcelona',
    'diseño de restaurantes Barcelona',
    'restaurant design Spain',
    'bar interior design Barcelona',
    'cafe design Barcelona',
    'hotel interior design Barcelona',
    'diseño de interiores restaurantes España',

    // Europe
    'restaurant design Europe',
    'hospitality design studio Europe',
    'European restaurant interior designer',
    'luxury restaurant design Europe',
    'bar design Europe',
    'cafe interior design Europe',
    'hotel design Europe',

    // Industry terms
    'hospitality design',
    'food and beverage design',
    'hospitality architecture',
    'restaurant architect',
    'interior designer restaurants',
    'commercial interior design',
    'boutique hotel design',
    'cocktail bar design',
    'fine dining restaurant design',

    // Multilingual
    'diseño de bares',
    'diseño de cafeterías',
    'diseño de hoteles',
    'дизайн ресторанів',
    'дизайн інтер\'єру ресторану',
    'дизайн бару',
    'дизайн кафе'
  ],
  authors: [{ name: 'Denys Belenko', url: 'https://www.belenko.design' }],
  creator: 'Belenko Design Studio',
  publisher: 'Belenko Design Studio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['es_ES', 'ru_RU', 'uk_UA'],
    url: 'https://www.belenko.design',
    siteName: 'Belenko Design Studio',
    title: 'Restaurant Interior Design Barcelona | Belenko Design Studio',
    description: 'Restaurant interior design studio in Barcelona — a hospitality design studio for Europe: luxury restaurants, cocktail bars and boutique hotels. 250 projects, 27 years.',
    images: [
      {
        url: '/og-belenko-logo.jpg',
        width: 1200,
        height: 630,
        alt: 'Belenko Design Studio - Restaurant Interior Design Barcelona'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Restaurant Interior Design Barcelona | Belenko Design Studio',
    description: 'Restaurant interior design studio in Barcelona. International restaurant architects — 27 years, 250 hospitality projects.',
    images: ['/og-belenko-logo.jpg'],
    creator: '@belenko_studio'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: 'LSOY2QzqjCexbMAi7TQuLwDTbzeNNg-l85zs4wPGCWg',
    // Pinterest website claim (Settings → Link to Pinterest → Websites)
    other: { 'p:domain_verify': '759c6e295c4575e52145f48d394f73fc' }
  },
  category: 'Interior Design'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600;700&family=Oswald:wght@200;300;400&family=Anton&display=swap" rel="stylesheet" />

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": "https://www.belenko.design/#organization",
              "name": "Belenko Design Studio",
              "alternateName": ["Belenko Studio", "Студія Беленко", "Estudio Belenko"],
              "description": "Award-winning restaurant interior design studio based in Barcelona, Spain. Specializing in restaurant, bar, cafe, and hotel interior design with 27 years of experience and 250 completed projects worldwide.",
              "url": "https://www.belenko.design",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.belenko.design/belenko-logo.png",
                "width": 300,
                "height": 100
              },
              "image": [
                "https://www.belenko.design/projects/belenko-design-barcelona-restaurant-interior-design-wine-love-kyiv-01.webp",
                "https://www.belenko.design/projects/belenko-design-barcelona-restaurant-interior-design-agatha-kyiv-01.webp",
                "https://www.belenko.design/projects/belenko-design-barcelona-cafe-interior-design-milk-bar-kyiv-v2-01.webp"
              ],
              "telephone": "+34671825489",
              "email": "office@belenko.design",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Pl. de Lesseps, 6-7",
                "addressLocality": "Barcelona",
                "addressRegion": "Catalonia",
                "postalCode": "08023",
                "addressCountry": "ES"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 41.4063,
                "longitude": 2.1507
              },
              "areaServed": [
                {
                  "@type": "City",
                  "name": "Barcelona",
                  "containedInPlace": { "@type": "Country", "name": "Spain" }
                },
                {
                  "@type": "City",
                  "name": "Miami",
                  "containedInPlace": { "@type": "AdministrativeArea", "name": "Florida" }
                },
                { "@type": "AdministrativeArea", "name": "South Florida" },
                {
                  "@type": "AdministrativeArea",
                  "name": "California",
                  "containedInPlace": { "@type": "Country", "name": "United States" }
                },
                { "@type": "City", "name": "Los Angeles" },
                { "@type": "City", "name": "San Francisco" },
                { "@type": "City", "name": "Madrid" },
                { "@type": "City", "name": "Valencia" },
                { "@type": "City", "name": "Marbella" },
                { "@type": "City", "name": "Lisbon" },
                { "@type": "City", "name": "Paris" },
                { "@type": "City", "name": "Milan" },
                { "@type": "City", "name": "Rome" },
                { "@type": "City", "name": "London" },
                { "@type": "City", "name": "Berlin" },
                { "@type": "City", "name": "Munich" },
                { "@type": "City", "name": "Vienna" },
                { "@type": "City", "name": "Amsterdam" },
                { "@type": "City", "name": "Dubai" },
                { "@type": "Country", "name": "Spain" },
                { "@type": "Country", "name": "Portugal" },
                { "@type": "Country", "name": "France" },
                { "@type": "Country", "name": "Italy" },
                { "@type": "Country", "name": "Germany" },
                { "@type": "Country", "name": "United Kingdom" },
                { "@type": "Country", "name": "Netherlands" },
                { "@type": "Country", "name": "Austria" },
                { "@type": "Country", "name": "Ukraine" },
                { "@type": "Country", "name": "Turkey" },
                { "@type": "Country", "name": "UAE" },
                { "@type": "Continent", "name": "Europe" },
                "Worldwide"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Interior Design Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Restaurant Interior Design",
                      "description": "Complete interior design for restaurants including concept development, space planning, furniture selection, and project supervision."
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Bar Interior Design",
                      "description": "Specialized bar and nightclub interior design creating unique atmospheres and memorable experiences."
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Cafe Interior Design",
                      "description": "Cafe and coffee shop design that balances aesthetics with functionality and brand identity."
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Hotel Interior Design",
                      "description": "Hotel and hospitality interior design for lobbies, rooms, restaurants, and common areas."
                    }
                  }
                ]
              },
              "foundingDate": "2000",
              "founder": {
                "@type": "Person",
                "name": "Denys Belenko",
                "jobTitle": "Founder & Creative Director",
                "description": "Award-winning interior designer with 27 years of experience in hospitality design."
              },
              "numberOfEmployees": {
                "@type": "QuantitativeValue",
                "value": 28
              },
              "slogan": "We design feelings, not just spaces",
              "knowsAbout": [
                "Restaurant interior design studio",
                "Hospitality design studio Europe",
                "Luxury interior design Barcelona",
                "Cocktail bar interior design",
                "Boutique hotel interior design",
                "International restaurant architects",
                "Restaurant Interior Design",
                "Bar Design",
                "Cafe Design",
                "Hotel Design",
                "Hospitality Architecture",
                "Commercial Interior Design",
                "Food & Beverage Design",
                "Brand Identity for Restaurants"
              ],
              "award": [
                "Award-winning hospitality design studio",
                "250 completed hospitality projects"
              ],
              "priceRange": "$$$$",
              "paymentAccepted": ["Bank Transfer", "Credit Card"],
              "currenciesAccepted": "EUR, USD",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "11:00",
                "closes": "19:00"
              },
              "sameAs": [
                "https://instagram.com/belenko",
                "https://www.linkedin.com/in/denisbelenko/",
                "https://t.me/belenko_studio",
                "https://www.behance.net/belenko"
              ]
            })
          }}
        />

        {/* Structured Data - WebSite for search box */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Belenko Design Studio",
              "alternateName": "Belenko",
              "url": "https://www.belenko.design",
              "description": "Restaurant interior design studio in Barcelona",
              "inLanguage": ["en", "es", "ru", "uk"],
              "publisher": {
                "@id": "https://www.belenko.design/#organization"
              }
            })
          }}
        />

        {/* Structured Data - Person (Founder) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": "https://www.belenko.design/#founder",
              "name": "Denys Belenko",
              "alternateName": ["Denis Belenko", "Денис Беленко"],
              "jobTitle": "Founder & Creative Director",
              "description": "Architect and founder of Belenko Design — a restaurant interior design studio and hospitality design studio in Europe. One of the international restaurant architects behind 250 restaurants, cocktail bars and boutique hotels; luxury interior design in Barcelona since 2000.",
              "url": "https://www.belenko.design",
              "image": "https://www.belenko.design/belenko-design-founder-denys-belenko-studio.webp",
              "worksFor": {
                "@id": "https://www.belenko.design/#organization"
              },
              "knowsAbout": [
                "Restaurant Interior Design",
                "Hospitality Architecture",
                "Bar Design",
                "Cafe Design",
                "Hotel Design",
                "Brand Identity"
              ],
              "sameAs": [
                "https://instagram.com/belenko",
                "https://www.linkedin.com/in/denisbelenko/",
                "https://www.behance.net/belenko"
              ]
            })
          }}
        />

        {/* Structured Data - ImageGallery (Portfolio) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ImageGallery",
              "name": "Belenko Design Studio Portfolio",
              "description": "Portfolio of 250 restaurant, bar, cafe and hotel interior design projects by Belenko Design Studio",
              "url": "https://www.belenko.design/projects",
              "numberOfItems": 200,
              "author": {
                "@id": "https://www.belenko.design/#organization"
              }
            })
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <CookieConsent />
          <div className="app">
            {children}
          </div>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
