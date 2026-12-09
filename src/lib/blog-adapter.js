import sanitizeHtml from 'sanitize-html'

const SANITIZE = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'h1', 'h2', 'iframe', 'video', 'source', 'u', 's']),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    a: ['href', 'name', 'target', 'rel', 'title'],
    img: ['src', 'srcset', 'alt', 'title', 'width', 'height', 'loading'],
    iframe: ['src', 'width', 'height', 'allow', 'allowfullscreen', 'frameborder', 'title'],
    video: ['src', 'poster', 'controls', 'autoplay', 'muted', 'loop', 'playsinline', 'width', 'height'],
    source: ['src', 'type'],
    '*': ['class', 'id', 'style'],
  },
  allowedIframeHostnames: ['www.youtube.com', 'youtube.com', 'player.vimeo.com'],
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
}
const LANGUAGES = ['en', 'ru', 'uk', 'es']

function extractFirstImage(html) {
  const m = (html || '').match(/<img[^>]+src="([^"]+)"/i)
  return m ? m[1] : '/hero-bg.jpg'
}

function htmlToText(html) {
  return (html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
}

function readTime(html) {
  const words = htmlToText(html).split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function adaptAdminPost(post) {
  const baseTitle = post.title || post.slug
  const baseContent = post.content || ''
  const baseExcerpt = post.metaDescription || htmlToText(baseContent).slice(0, 160)

  const title = {}
  const content = {}
  const excerpt = {}
  for (const lang of LANGUAGES) {
    const tr = post.translations?.[lang]
    title[lang] = tr?.title || baseTitle
    // Admin-authored HTML is sanitised before it is ever rendered with dangerouslySetInnerHTML.
    content[lang] = sanitizeHtml(tr?.content || baseContent, SANITIZE)
    excerpt[lang] = tr?.metaDescription || (tr?.content ? htmlToText(tr.content).slice(0, 160) : baseExcerpt)
  }

  return {
    id: post.slug,
    slug: post.slug,
    title,
    excerpt,
    content,
    image: extractFirstImage(baseContent),
    category: 'Blog',
    date: post.createdAt,
    readTime: readTime(baseContent),
    isHtml: true,
  }
}
