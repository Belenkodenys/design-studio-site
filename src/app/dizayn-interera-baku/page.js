import { projects } from '../../data/projects'
import ServicePageClient from '../services/ServicePageClient'

// Baku landing page (ru) — one of three language versions (az / ru / en) built for the
// searches measured in Baku (Dec 2026). Home-design queries are carried by the Residential
// twin: /residential/ru/locations/baku.

const URL = 'https://www.belenko.design/dizayn-interera-baku'

export const metadata = {
  title: { absolute: "Студия дизайна интерьера в Баку | Belenko Design" },
  description: "Студия дизайна интерьера в Баку: рестораны, отели, квартиры и дома. Услуги дизайнера интерьера: 27 лет опыта, 250 проектов, три ресторана в Баку.",
  keywords: ["дизайн интерьера Баку", "студия дизайна интерьера Баку", "дизайнер интерьера Баку", "услуги дизайнера интерьера", "дизайн ресторана Баку", "дизайн отеля Баку", "дизайн квартиры Баку", "дизайн дома Баку", "дизайн-проект квартиры"],
  openGraph: {
    url: URL,
    siteName: 'Belenko Design Studio',
    title: "Студия дизайна интерьера в Баку | Belenko Design",
    description: "Студия дизайна интерьера в Баку: рестораны, отели, квартиры и дома. Услуги дизайнера интерьера: 27 лет опыта, 250 проектов, три ресторана в Баку.",
    images: [{ url: 'https://www.belenko.design/projects/belenko-design-barcelona-restaurant-interior-design-iva-baku-v2-01.webp', width: 1200, height: 630 }],
    type: 'website',
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Студия дизайна интерьера в Баку | Belenko Design",
    description: "Студия дизайна интерьера в Баку: рестораны, отели, квартиры и дома. Услуги дизайнера интерьера: 27 лет опыта, 250 проектов, три ресторана в Баку.",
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
  "serviceType": "Дизайн интерьера",
  "name": "Студия дизайна интерьера в Баку",
  "description": "Дизайн интерьера в Баку: рестораны, бары, отели и частные резиденции — концепция, дизайн интерьера и освещения, комплектация и авторский надзор.",
  "url": "https://www.belenko.design/dizayn-interera-baku",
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
    "title": "Дизайн ресторанов и баров в Баку",
    "text": [
      "Рестораны, коктейльные бары и кафе: концепция и позиционирование, планировка, дизайн интерьера и освещения, мебель по индивидуальным чертежам и брендинг — от первого эскиза до открытия."
    ]
  },
  {
    "title": "Дизайн отелей",
    "text": [
      "Бутик-отели и рестораны при отелях: общественные зоны, номера и сьюты как единый гостевой опыт."
    ]
  },
  {
    "title": "Дизайн квартиры и дизайн дома в Баку",
    "text": [
      "Частными квартирами, пентхаусами и резиденциями занимается Belenko Residential: дизайн-проект квартиры или дома и реализация под ключ."
    ],
    "link": {
      "href": "/residential/ru/locations/baku",
      "label": "Дизайн квартир и домов в Баку →"
    }
  },
  {
    "title": "Услуги дизайнера интерьера",
    "text": [
      "Архитекторы, дизайнеры интерьера, 3D-визуализаторы и специалисты по комплектации работают как одна команда: от планировки и материалов до мебели, света и авторского надзора."
    ]
  }
]

const faqs = [
  {
    "question": "Сколько стоит дизайн интерьера в Баку?",
    "answer": "Стоимость рассчитывается индивидуально: она зависит от площади, типа объекта, состава работ и уровня детализации. Расскажите о проекте — мы подготовим предложение."
  },
  {
    "question": "Вы работаете в Баку из Барселоны?",
    "answer": "Да. Проект ведётся из барселонской студии, с выездами на объект на ключевых этапах и местными подрядчиками в Баку. В городе мы спроектировали три ресторана: Iva, M’EAT и Baku Cafe."
  },
  {
    "question": "На каких языках вы работаете?",
    "answer": "На русском и английском."
  },
  {
    "question": "Как заказать дизайн-проект?",
    "answer": "Напишите нам или оставьте заявку на сайте: первая консультация бесплатная. После знакомства с объектом и задачей мы готовим предложение с составом работ и сроками."
  }
]

export default function DizaynInteriorovBakuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <ServicePageClient
        lang="ru"
        path="/dizayn-interera-baku"
        title="Студия дизайна интерьера в Баку"
        subtitle="Belenko — международная студия дизайна интерьера с тремя ресторанами в Баку: рестораны, бары, отели и частные резиденции от концепции до открытия"
        heroImage="/projects/belenko-design-barcelona-restaurant-interior-design-iva-baku-v2-01.webp"
        stats={[{"number": "250", "label": "Реализованных проектов"}, {"number": "27", "label": "Лет опыта"}, {"number": "3", "label": "Ресторана в Баку"}]}
        introTitle="Дизайн интерьера в Баку от студии с опытом в городе"
        introText={[
          "Belenko Design — студия дизайна интерьера из Барселоны: 27 лет опыта и 250 реализованных проектов в 11 странах. В Баку студия спроектировала три ресторана: Iva (2025), M’EAT (2016) и Baku Cafe (2016).",
          "Мы относимся к дизайну интерьера как к инструменту бизнеса: архитектура, свет и атмосфера работают вместе, чтобы гость оставался дольше, возвращался и рекомендовал заведение. Концепцию, интерьер, освещение и комплектацию ведёт одна команда архитекторов и дизайнеров интерьера.",
          "Проекты в Баку мы ведём из барселонской студии: выезжаем на объект на ключевых этапах и работаем с местными подрядчиками."
]}
        sections={sections}
        projects={bakuProjects}
        projectAltLabel="дизайн интерьера ресторана"
        faqs={faqs}
        ctaTitle="Планируете проект в Баку?"
        ctaSubtitle="Расскажите о нём — первая консультация бесплатная"
        altLink={[{"href": "/interyer-dizayn-baki", "lang": "az", "label": "Azərbaycan dilində: Bakıda interyer dizayn studiyası"}, {"href": "/interior-design-baku", "lang": "en", "label": "In English: Interior design studio in Baku"}]}
      />
    </>
  )
}
