import { fitTitle, fitDescription } from '../../../../lib/seo'
import { notFound } from 'next/navigation'
import { projects } from '../../../../data/projects'
import WorkDetail from '../../../florida/work/[id]/WorkDetail'

const BASE = '/california-hospitality-design'

export async function generateStaticParams() {
  return projects.map((p) => ({ id: String(p.id) }))
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const project = projects.find((p) => String(p.id) === String(id))
  if (!project) return { title: 'Project | Belenko California' }
  return {
    title: { absolute: fitTitle(`${project.title} — ${project.category}, ${project.location} | Belenko California`, `${project.title} — ${project.category} | Belenko California`, `${project.title} | Belenko California`) },
    description: fitDescription(project.description),
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    alternates: { canonical: null }
  }
}

export default async function WorkRoutePage({ params }) {
  const { id } = await params
  const project = projects.find((p) => String(p.id) === String(id))
  if (!project) notFound()
  return <WorkDetail project={project} basePath={BASE} marketLabel="California" />
}
