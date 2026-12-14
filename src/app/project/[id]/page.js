import { fitTitle, fitDescription } from '../../../lib/seo'
import { projects } from '../../../data/projects'
import { projectTranslations } from '../../../i18n/projectTranslations'
import ProjectDetailClient from './ProjectDetailClient'

// Generate static params for all projects
export async function generateStaticParams() {
  return projects.map((project) => ({
    id: String(project.id),
  }))
}

// Generate metadata for each project (SSG)
export async function generateMetadata({ params }) {
  const { id } = await params
  const project = projects.find(p => p.id === parseInt(id))

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project was not found.'
    }
  }

  const { title, category, location, year, description, image } = project
  const [city, country] = (location || '').split(', ')

  // Title: "Venue — Restaurant interior design, City | Belenko Design", shortened
  // step by step until it fits Google's 60 characters.
  const kind = `${category} interior design`
  const place = city && !title.toLowerCase().includes(city.toLowerCase()) ? `, ${city}` : ''
  const seoTitle = fitTitle(
    `${title} — ${kind}${place} | Belenko Design`,
    `${title} — ${kind}${place} | Belenko`,
    `${title} — ${category}${place} | Belenko Design`,
    `${title} — ${category}${place} | Belenko`,
    `${title} — ${category}${place}`
  )

  // Description: the project text, cut at a sentence or word boundary (≤155 characters).
  const seoDescription = fitDescription(description)

  const imageUrl = image?.startsWith('http') ? image : `https://www.belenko.design${image}`

  return {
    title: { absolute: seoTitle },
    description: seoDescription,
    openGraph: {
      url: `https://www.belenko.design/project/${id}`,
      title: seoTitle,
      description: seoDescription,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title
        }
      ],
      type: 'article',
      siteName: 'Belenko Design Studio',
      publishedTime: `${year}-01-01T00:00:00.000Z`,
      authors: ['https://www.belenko.design/about'],
      section: category,
      tags: [`${category} interior design`, 'hospitality design', city, country].filter(Boolean)
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [imageUrl]
    },
    alternates: {
      canonical: `https://www.belenko.design/project/${id}`
    }
  }
}

export default async function ProjectPage({ params }) {
  const { id } = await params
  const project = projects.find(p => p.id === parseInt(id))

  if (!project) {
    return (
      <div className="project-not-found">
        <h1>Project not found</h1>
        <a href="/projects">Back to Portfolio</a>
      </div>
    )
  }

  const currentIndex = projects.findIndex(p => p.id === parseInt(id))
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1]
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0]

  const projectImageUrl = project.image?.startsWith('http')
    ? project.image
    : `https://www.belenko.design${project.image}`

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.belenko.design/" },
      { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": "https://www.belenko.design/projects" },
      { "@type": "ListItem", "position": 3, "name": project.title, "item": `https://www.belenko.design/project/${id}` }
    ]
  }

  const imageObjectSchema = project.image ? {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "contentUrl": projectImageUrl,
    "name": project.title,
    "description": project.description,
    "creditText": "Belenko Design Studio",
    "creator": { "@type": "Organization", "name": "Belenko Design Studio" }
  } : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {imageObjectSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObjectSchema) }}
        />
      )}
      <ProjectDetailClient
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  )
}
