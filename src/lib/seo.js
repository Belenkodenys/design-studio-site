// Helpers that keep <title> and <meta name="description"> inside the lengths
// Google shows in full: titles up to 60 characters, descriptions up to 155.
// Everything else on the page (H1, copy, schema) stays as long as it needs to be.

export const TITLE_MAX = 60
export const DESC_MAX = 155

/**
 * Pick the first title variant that fits. Pass the variants from the most to
 * the least detailed, e.g. ['Mimosa — Restaurant, Kyiv | Belenko Design', 'Mimosa — Restaurant, Kyiv | Belenko', 'Mimosa — Restaurant, Kyiv'].
 * When nothing fits, the last variant is cut at a word boundary.
 */
export function fitTitle(...variants) {
  const list = variants.flat().filter(Boolean)
  for (const v of list) if (v.length <= TITLE_MAX) return v
  const last = list[list.length - 1] || ''
  return cutAtWord(last, TITLE_MAX, '')
}

/**
 * Shorten a description to DESC_MAX characters: first at a sentence end,
 * otherwise at a word boundary with an ellipsis. Short texts pass unchanged.
 */
export function fitDescription(text, max = DESC_MAX) {
  if (!text) return text
  const s = String(text).replace(/\s+/g, ' ').trim()
  if (s.length <= max) return s
  // sentence boundary: keep whole sentences when they cover at least 60 % of the limit
  const head = s.slice(0, max)
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '))
  if (sentenceEnd >= max * 0.6) return head.slice(0, sentenceEnd + 1)
  if (/[.!?]$/.test(head)) return head
  return cutAtWord(s, max, '…')
}

function cutAtWord(s, max, ellipsis) {
  const room = max - ellipsis.length
  const head = s.slice(0, room)
  const cut = head.lastIndexOf(' ')
  return (cut > room * 0.5 ? head.slice(0, cut) : head).replace(/[\s,;:—–-]+$/, '') + ellipsis
}
