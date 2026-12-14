import { fitTitle, fitDescription } from '../../../lib/seo'
import { getBlogPost, getAllBlogSlugs } from '../../../data/blogPosts'
import { projects } from '../../../data/projects'
import { getBlogPost as getAdminBlogPost } from '../../../lib/storage'
import { adaptAdminPost } from '../../../lib/blog-adapter'
import BlogPostClient from './BlogPostClient'

export const dynamic = 'force-dynamic'

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({
    slug: slug,
  }))
}

async function loadPost(slug) {
  const staticPost = getBlogPost(slug)
  if (staticPost) return staticPost
  try {
    const adminPost = await getAdminBlogPost(slug)
    if (adminPost && adminPost.published) return adaptAdminPost(adminPost)
  } catch (e) {
    console.error('Failed to load admin post:', e)
  }
  return null
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await loadPost(slug)

  if (!post) {
    return {
      title: 'Post Not Found | Belenko Design',
    }
  }

  const title = post.title.en
  const description = fitDescription(post.excerpt.en)
  // Short form of the headline for the <title>: the part before a colon or dash
  // when the full headline would not fit in 60 characters with the brand.
  const short = title.split(/:\s|\s[—–-]\s|\.\s/)[0]
  const seoTitle = fitTitle(
    `${title} | Belenko Design`,
    `${title} | Belenko`,
    short.length >= 18 ? `${short} | Belenko Journal` : null,
    short.length >= 18 ? `${short} | Journal` : null,
    title
  )

  return {
    title: { absolute: seoTitle },
    description: description,
    authors: [{ name: 'Denis Belenko' }],
    keywords: ['interior design', 'restaurant design', 'bar design', 'hospitality design', post.category],
    creator: 'Belenko Design Studio',
    robots: 'index, follow',
    alternates: {
      canonical: `https://www.belenko.design/blog/${slug}`,
    },
    openGraph: {
      url: `https://www.belenko.design/blog/${slug}`,
      siteName: 'Belenko Design Studio',
      title: title,
      description: description,
      images: [
        {
          url: `https://www.belenko.design${post.image}`,
          width: 1200,
          height: 630,
          alt: title,
        }
      ],
      type: 'article',
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: [`https://www.belenko.design${post.image}`],
    },
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = await loadPost(slug)

  if (!post) {
    return <div>Post not found</div>
  }

  const relatedProjectsData = post.relatedProjects
    ? post.relatedProjects.map(id => projects.find(p => p.id === id)).filter(Boolean)
    : []

  const postTitle = typeof post.title === 'string' ? post.title : (post.title.en || slug)
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.belenko.design/" },
      { "@type": "ListItem", "position": 2, "name": "Journal", "item": "https://www.belenko.design/blog" },
      { "@type": "ListItem", "position": 3, "name": postTitle, "item": `https://www.belenko.design/blog/${slug}` }
    ]
  }

  const pick = (v) => (typeof v === 'string' ? v : (v && (v.en || Object.values(v)[0])) || '')
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": postTitle,
    "description": pick(post.excerpt),
    "image": post.image ? `https://www.belenko.design${post.image}` : undefined,
    "datePublished": post.date,
    "dateModified": post.updatedAt || post.date,
    "inLanguage": ["en", "es", "ru", "uk"],
    "articleSection": post.category,
    "author": { "@type": "Organization", "name": "Belenko Design Studio", "url": "https://www.belenko.design" },
    "publisher": {
      "@type": "Organization",
      "name": "Belenko Design Studio",
      "logo": { "@type": "ImageObject", "url": "https://www.belenko.design/belenko-logo.png" }
    },
    "mainEntityOfPage": `https://www.belenko.design/blog/${slug}`,
    "about": ["restaurant interior design studio", "hospitality design studio Europe", "luxury interior design Barcelona", "cocktail bar interior design", "boutique hotel interior design", "international restaurant architects"]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogPostClient post={post} relatedProjects={relatedProjectsData} />
    </>
  )
}
