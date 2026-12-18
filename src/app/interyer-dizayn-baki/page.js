import { projects } from '../../data/projects'
import ServicePageClient from '../services/ServicePageClient'

// Baku landing page (az) — one of three language versions (az / ru / en) built for the
// searches measured in Baku (Dec 2026). Home-design queries are carried by the Residential
// twin: /residential/az/locations/baku.

const URL = 'https://www.belenko.design/interyer-dizayn-baki'

export const metadata = {
  title: { absolute: "İnteryer dizayn Bakı — interyer dizayn studiyası | Belenko" },
  description: "Bakıda interyer dizayn studiyası: restoran, otel, mənzil və ev dizaynı. Lüks interyer dizaynı və interyer dizayn xidmətləri — 27 il təcrübə, 250 layihə.",
  keywords: ["interyer dizayn", "interyer dizayn Bakı", "interyer dizayn studiyası", "interyer dizayneri", "lüks interyer dizaynı", "interyer dizayn xidmətləri", "interyer dizayn qiymətləri", "restoran dizaynı", "mənzil dizaynı", "ev dizaynı", "villa dizaynı"],
  openGraph: {
    url: URL,
    siteName: 'Belenko Design Studio',
    title: "İnteryer dizayn Bakı — interyer dizayn studiyası | Belenko",
    description: "Bakıda interyer dizayn studiyası: restoran, otel, mənzil və ev dizaynı. Lüks interyer dizaynı və interyer dizayn xidmətləri — 27 il təcrübə, 250 layihə.",
    images: [{ url: 'https://www.belenko.design/projects/belenko-design-barcelona-restaurant-interior-design-iva-baku-v2-01.webp', width: 1200, height: 630 }],
    type: 'website',
    locale: 'az_AZ',
  },
  twitter: {
    card: 'summary_large_image',
    title: "İnteryer dizayn Bakı — interyer dizayn studiyası | Belenko",
    description: "Bakıda interyer dizayn studiyası: restoran, otel, mənzil və ev dizaynı. Lüks interyer dizaynı və interyer dizayn xidmətləri — 27 il təcrübə, 250 layihə.",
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
  "serviceType": "İnteryer dizayn",
  "name": "Bakıda interyer dizayn studiyası",
  "description": "Bakıda interyer dizayn: restoranlar, barlar, otellər və fərdi yaşayış məkanları — konsepsiya, interyer və işıq dizaynı, komplektasiya və müəllif nəzarəti.",
  "url": "https://www.belenko.design/interyer-dizayn-baki",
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
    "title": "Bakıda restoran və bar dizaynı",
    "text": [
      "Restoranlar, kokteyl barları və kafelər: konsepsiya və mövqeləndirmə, planlaşdırma, interyer və işıq dizaynı, fərdi sifarişlə mebel və brendinq — ilk eskizdən açılış gününə qədər."
    ]
  },
  {
    "title": "Otel dizaynı",
    "text": [
      "Butik otellər və otel restoranları: ümumi zonalar, otaqlar və lüks nömrələr vahid qonaq təcrübəsi kimi layihələndirilir."
    ]
  },
  {
    "title": "Mənzil dizaynı, ev dizaynı və villa dizaynı",
    "text": [
      "Fərdi mənzillər, penthauslar və villalarla Belenko Residential məşğul olur: lüks interyer dizaynı və layihənin tam icrası."
    ],
    "link": {
      "href": "/residential/az/locations/baku",
      "label": "Bakıda mənzil və ev dizaynı →"
    }
  },
  {
    "title": "İnteryer dizayneri və interyer dizayn xidmətləri",
    "text": [
      "Memarlar, interyer dizaynerləri, 3D vizualizatorlar və komplektasiya mütəxəssisləri vahid komanda kimi işləyir: planlaşdırma və materiallardan mebelə, işığa və müəllif nəzarətinə qədər."
    ]
  }
]

const faqs = [
  {
    "question": "İnteryer dizayn qiymətləri necə hesablanır?",
    "answer": "Qiymət fərdi hesablanır: sahədən, obyektin növündən, işlərin həcmindən və detallaşdırma səviyyəsindən asılıdır. Layihəniz haqqında bizə yazın — sizə təklif hazırlayaq."
  },
  {
    "question": "Bakıda Barselonadan işləyirsiniz?",
    "answer": "Bəli. Layihə Barselona studiyasından idarə olunur, əsas mərhələlərdə obyektə gəlirik və Bakıda yerli podratçılarla işləyirik. Şəhərdə üç restoranın dizaynını hazırlamışıq: Iva, M’EAT və Baku Cafe."
  },
  {
    "question": "Hansı dillərdə işləyirsiniz?",
    "answer": "Rus və ingilis dillərində."
  },
  {
    "question": "Layihəyə necə başlamaq olar?",
    "answer": "Bizə yazın və ya saytdan sorğu göndərin: ilk məsləhət pulsuzdur. Obyekt və tapşırıqla tanış olduqdan sonra işlərin həcmi və müddətləri ilə təklif hazırlayırıq."
  }
]

export default function InteryerDizaynBakiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <ServicePageClient
        lang="az"
        path="/interyer-dizayn-baki"
        title="Bakıda interyer dizayn studiyası"
        subtitle="Belenko — Bakıda üç restoranın dizaynını hazırlamış beynəlxalq interyer dizayn studiyası: restoran, bar, otel və fərdi yaşayış məkanları konsepsiyadan açılışa qədər"
        heroImage="/projects/belenko-design-barcelona-restaurant-interior-design-iva-baku-v2-01.webp"
        stats={[{"number": "250", "label": "Tamamlanmış layihə"}, {"number": "27", "label": "İl təcrübə"}, {"number": "3", "label": "Bakıda restoran"}]}
        introTitle="Bakıda təcrübəsi olan interyer dizayn studiyası"
        introText={[
          "Belenko Design — Barselonada yerləşən interyer dizayn studiyasıdır: 27 illik təcrübə və 11 ölkədə 250 tamamlanmış layihə. Bakıda studiya üç restoranın dizaynını hazırlayıb: Iva (2025), M’EAT (2016) və Baku Cafe (2016).",
          "Biz interyer dizaynına biznes aləti kimi yanaşırıq: memarlıq, işıq və atmosfer birlikdə işləyir ki, qonaq daha çox vaxt keçirsin, yenidən qayıtsın və məkanı tövsiyə etsin. Konsepsiya, interyer, işıqlandırma və komplektasiya ilə memar və interyer dizaynerlərindən ibarət vahid komanda məşğul olur.",
          "Bakıdakı layihələri Barselona studiyasından idarə edirik: əsas mərhələlərdə obyektə gəlirik və yerli podratçılarla işləyirik."
]}
        sections={sections}
        projects={bakuProjects}
        projectAltLabel="restoran interyer dizaynı"
        faqs={faqs}
        ctaTitle="Bakıda layihə planlaşdırırsınız?"
        ctaSubtitle="Bizə yazın — ilk məsləhət pulsuzdur"
        altLink={[{"href": "/dizayn-interera-baku", "lang": "ru", "label": "На русском: студия дизайна интерьера в Баку"}, {"href": "/interior-design-baku", "lang": "en", "label": "In English: Interior design studio in Baku"}]}
      />
    </>
  )
}
