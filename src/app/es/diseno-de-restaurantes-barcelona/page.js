import { projects } from '../../../data/projects'
import ServicePageClient from '../../services/ServicePageClient'

// Spanish landing page for the searches people in Spain actually type
// (Google Ads data, Dec 2026): "diseño de restaurantes", "decoración de
// restaurantes", "interiorismo restaurantes", "diseño de bares y restaurantes",
// "interiorismo hostelería", "interiorista restaurantes", with and without
// "Barcelona". English twin: /services/restaurant-design.

const URL = 'https://www.belenko.design/es/diseno-de-restaurantes-barcelona'
const URL_EN = 'https://www.belenko.design/services/restaurant-design'

export const metadata = {
  title: { absolute: 'Diseño de restaurantes en Barcelona · Interiorismo | Belenko' },
  description: 'Estudio de diseño de restaurantes en Barcelona: interiorismo, decoración y proyecto integral de restaurantes y bares. 27 años, 250 proyectos de hostelería.',
  keywords: [
    'diseño de restaurantes',
    'diseño de restaurantes Barcelona',
    'interiorismo restaurantes',
    'interiorismo restaurantes Barcelona',
    'decoración de restaurantes',
    'diseño de interiores restaurantes',
    'diseño de bares y restaurantes',
    'interiorismo bares y restaurantes',
    'interiorismo hostelería',
    'interiorista restaurantes Barcelona'
  ],
  openGraph: {
    url: URL,
    siteName: 'Belenko Design Studio',
    title: 'Diseño de restaurantes en Barcelona | Belenko Design Studio',
    description: 'Interiorismo y decoración de restaurantes y bares en Barcelona: concepto, diseño de interiores, mobiliario y supervisión de obra. 27 años, 250 proyectos.',
    images: [{ url: 'https://www.belenko.design/projects/belenko-design-barcelona-restaurant-interior-design-wine-love-kyiv-01.webp', width: 1200, height: 630 }],
    type: 'website',
    locale: 'es_ES',
    alternateLocale: ['en_US'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diseño de restaurantes en Barcelona | Belenko Design',
    description: 'Estudio de interiorismo de restaurantes y bares en Barcelona: 27 años de experiencia y 250 proyectos de hostelería.',
  },
  alternates: {
    canonical: URL,
    languages: {
      es: URL,
      en: URL_EN,
      'x-default': URL_EN
    }
  },
}

// Schema.org structured data for this page (Spanish)
const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Diseño de restaurantes',
  name: 'Diseño e interiorismo de restaurantes en Barcelona',
  description: 'Diseño de restaurantes en Barcelona: concepto, interiorismo, decoración, mobiliario y supervisión de obra para restaurantes, bares y cafeterías.',
  url: URL,
  provider: {
    '@type': 'ProfessionalService',
    '@id': 'https://www.belenko.design/#organization',
    name: 'Belenko Design Studio',
    url: 'https://www.belenko.design',
    telephone: '+34671825489',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pl. de Lesseps, 6-7',
      addressLocality: 'Barcelona',
      addressRegion: 'Catalonia',
      postalCode: '08023',
      addressCountry: 'ES'
    }
  },
  areaServed: [
    { '@type': 'City', name: 'Barcelona', containedInPlace: { '@type': 'Country', name: 'España' } },
    { '@type': 'Country', name: 'España' }
  ]
}

const restaurantProjects = projects.filter(p =>
  p.category === 'Restaurant' || p.category === 'Fine Dining'
).slice(0, 6)

const sections = [
  {
    title: 'Interiorismo de restaurantes',
    text: [
      'El interiorismo de restaurantes empieza por la distribución: los recorridos de sala y de servicio, la relación entre cocina, barra y comedor, el número de plazas y la rotación de mesas. Sobre esa base definimos materiales, mobiliario a medida e iluminación.',
      'Nuestro equipo de arquitectos e interioristas de restaurantes desarrolla el proyecto completo, desde el primer boceto hasta la documentación de obra, para que el diseño de interiores del restaurante responda tanto a la idea como a la operativa diaria.'
    ]
  },
  {
    title: 'Decoración de restaurantes',
    text: [
      'La decoración de restaurantes no es un añadido final: el mobiliario, los textiles, el arte, la vajilla, la vegetación, la señalética y los uniformes forman parte del mismo concepto.',
      'Nuestro departamento de FF&E especifica y selecciona mobiliario, luminarias y piezas decorativas, gestiona proveedores, compras y logística, y coordina el montaje hasta el día de la apertura.'
    ]
  },
  {
    title: 'Diseño de bares y restaurantes',
    text: [
      'Diseñamos bares y restaurantes como un único producto: la barra como escenario, la sala, la terraza y los espacios de paso. Bares de cócteles, vinotecas, cafeterías y restaurantes de hotel comparten la misma lógica: un ambiente reconocible para el cliente y una operativa cómoda para el equipo.'
    ]
  },
  {
    title: 'Interiorismo para hostelería',
    text: [
      'Estamos especializados en hostelería: restaurantes, bares, cafeterías y hoteles boutique. Además del interiorismo desarrollamos el concepto y el posicionamiento, la marca y la identidad gráfica, y supervisamos la obra, de modo que el proyecto tiene un único responsable de principio a fin.'
    ]
  }
]

const faqs = [
  {
    question: '¿Cuánto cuesta el diseño de un restaurante en Barcelona?',
    answer: 'Los honorarios de diseño de un restaurante en Barcelona suelen situarse entre 80 y 200 € por metro cuadrado, según la complejidad del proyecto. Para un restaurante de 150 m², el proyecto completo de diseño puede costar entre 12.000 y 30.000 €. La obra y el mobiliario se presupuestan aparte. Escríbenos y preparamos una propuesta para tu local.'
  },
  {
    question: '¿Cuánto tiempo lleva un proyecto de interiorismo de restaurante?',
    answer: 'Normalmente entre 3 y 6 meses desde el concepto hasta la apertura: 2-3 semanas de concepto, 4-6 semanas de diseño, 2-3 semanas de documentación técnica y de 2 a 4 meses de supervisión de obra. El plazo depende del tamaño y la complejidad del local.'
  },
  {
    question: '¿Qué diferencia hay entre el interiorismo y la decoración de un restaurante?',
    answer: 'El interiorismo define el espacio: distribución, recorridos, instalaciones, materiales, mobiliario fijo e iluminación. La decoración trabaja la capa visible final: mobiliario suelto, textiles, arte, vegetación y detalles. En un restaurante las dos cosas deben responder al mismo concepto, por eso las desarrollamos juntas.'
  },
  {
    question: '¿Qué incluye el servicio de diseño de restaurantes?',
    answer: 'Desarrollo del concepto y posicionamiento, distribución del espacio, selección de materiales y acabados, diseño de mobiliario a medida, proyecto de iluminación, integración de la marca, documentación de obra y supervisión de autor durante la ejecución.'
  },
  {
    question: '¿Diseñáis también bares, cafeterías y hoteles?',
    answer: 'Sí. Diseñamos restaurantes, bares de cócteles, cafeterías y hoteles boutique, y también desarrollamos el concepto, la marca y la supervisión de obra de cada proyecto.'
  },
  {
    question: '¿Trabajáis fuera de Barcelona?',
    answer: 'Sí. Tenemos el estudio en Barcelona (Plaça de Lesseps, Gràcia) y trabajamos en toda España, en Europa y en otros países: hemos realizado proyectos en 11 países, entre ellos España, Turquía, Ucrania y Azerbaiyán.'
  }
]

const process = [
  {
    title: 'Investigación y concepto',
    description: 'Estudiamos la marca, el público objetivo, la propuesta gastronómica y los objetivos del negocio. Analizamos el local, el mercado de la zona y la competencia. Esta fase incluye visitas al local, entrevistas con el equipo y el desarrollo del concepto con moodboards y primeros bocetos.',
    duration: '2-3 semanas'
  },
  {
    title: 'Distribución y diseño',
    description: 'Desarrollamos planos de distribución que optimizan el recorrido del cliente, la eficiencia de la cocina y el aforo. Incluye visualizaciones 3D, selección de materiales, planos de mobiliario y proyecto de iluminación. Equilibramos la idea estética con las exigencias operativas: accesibilidad, recorridos de servicio y salidas de emergencia.',
    duration: '4-6 semanas'
  },
  {
    title: 'Documentación técnica',
    description: 'Preparamos los planos de ejecución, las especificaciones y las mediciones de materiales para los contratistas: planos eléctricos, fontanería, climatización y detalles de mobiliario a medida. La documentación se prepara conforme a la normativa local.',
    duration: '2-3 semanas'
  },
  {
    title: 'Supervisión de obra',
    description: 'Supervisamos la obra para que el diseño se ejecute tal como se proyectó: visitas periódicas, revisión de muestras de materiales, coordinación con los contratistas y resolución de incidencias. También dirigimos el estilismo final y la puesta a punto antes de la apertura.',
    duration: '2-4 meses'
  }
]

const deliverables = [
  {
    icon: '📋',
    title: 'Presentación del concepto',
    description: 'Moodboards, referencias de estilo, paleta de colores y dirección de diseño con renders conceptuales en 3D'
  },
  {
    icon: '📐',
    title: 'Planos de distribución',
    description: 'Planos detallados con mobiliario, recorridos, zonas de cocina y disposición de mesas'
  },
  {
    icon: '🎨',
    title: 'Visualizaciones 3D',
    description: 'Renders fotorrealistas de los espacios clave: sala, barra, entrada y elementos singulares'
  },
  {
    icon: '💡',
    title: 'Proyecto de iluminación',
    description: 'Esquema completo de iluminación con especificación de luminarias, escenas de regulación y ambientes'
  },
  {
    icon: '🪑',
    title: 'Listado de FF&E',
    description: 'Especificación de mobiliario, luminarias y equipamiento con proveedores, cantidades y presupuestos'
  },
  {
    icon: '📄',
    title: 'Documentación de obra',
    description: 'Planos técnicos, especificaciones de materiales y documentos de coordinación con contratistas'
  }
]

const pricing = {
  description: 'Nuestros honorarios dependen del alcance, la complejidad y los plazos del proyecto. Trabajamos con distintos formatos, desde un paquete solo de concepto hasta un proyecto llave en mano. Cada proyecto recibe una propuesta a medida tras una primera consulta.',
  startingFrom: '15.000 €',
  factors: [
    'Superficie total del local en metros cuadrados',
    'Complejidad del diseño y elementos a medida',
    'Nivel de documentación necesario',
    'Alcance de la supervisión de obra',
    'Plazos y urgencia',
    'Ubicación y desplazamientos'
  ]
}

export default function DisenoDeRestaurantesBarcelonaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <ServicePageClient
        lang="es"
        path="/es/diseno-de-restaurantes-barcelona"
        title="Diseño de restaurantes en Barcelona"
        subtitle="Estudio de interiorismo de restaurantes y bares: concepto, diseño de interiores, decoración y supervisión de obra para espacios de hostelería a los que el cliente vuelve"
        heroImage="/projects/belenko-design-barcelona-restaurant-interior-design-wine-love-kyiv-01.webp"
        stats={[
          { number: '250', label: 'Restaurantes, bares y hoteles' },
          { number: '27', label: 'Años de experiencia' },
          { number: '11', label: 'Países' }
        ]}
        introTitle="Estudio de diseño de restaurantes con sede en Barcelona"
        introText={[
          'Belenko Design es un estudio de diseño de restaurantes con sede en Barcelona y 27 años de experiencia: 250 restaurantes, bares y hoteles en 11 países. Conocemos la cultura de la hostelería en España y creamos espacios que funcionan igual de bien para el público local y para el internacional.',
          'Entendemos el diseño de un restaurante como una herramienta de negocio: arquitectura, iluminación y ambiente trabajan juntos para que el cliente se quede más tiempo, vuelva y recomiende el local. Diseñamos desde restaurantes de alta cocina hasta conceptos informales, bares de cócteles y cafeterías.',
          'Cada restaurante tiene una historia que contar. Cuidamos cada punto de contacto: la entrada que genera expectativa, la luz que favorece al plato y al comensal, la acústica que permite conversar y los detalles que hacen que el local no se olvide.'
        ]}
        sections={sections}
        process={process}
        deliverables={deliverables}
        pricing={pricing}
        projects={restaurantProjects}
        projectAltLabel="diseño e interiorismo de restaurante"
        faqs={faqs}
        ctaTitle="¿Vas a abrir o reformar un restaurante en Barcelona?"
        ctaSubtitle="Cuéntanos tu proyecto: la primera consulta es gratuita"
        altLink={{ href: '/services/restaurant-design', lang: 'en', label: 'English version: Restaurant interior design Barcelona' }}
      />
    </>
  )
}
