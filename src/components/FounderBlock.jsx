import './FounderBlock.css'

export const FOUNDER = {
  name: 'Denys Belenko',
  role: 'Founder & Creative Director of BELENKO Design',
  studio: '/belenko-design-founder-denys-belenko-studio.webp',
  studioM: '/belenko-design-founder-denys-belenko-studio-m.webp',
  og: '/belenko-design-founder-denys-belenko-og.jpg',
  paragraphs: [
    'Denys Belenko is an architect, designer and entrepreneur with over 25 years of professional experience, and the founder of BELENKO, an international design studio based in Barcelona.',
    'His creative philosophy brings together architecture, art, cultural identity and the psychology of human perception. With a particular focus on hospitality, his approach extends beyond aesthetics, integrating storytelling, brand identity, emotional experience and commercial strategy.',
    'His work has received international recognition, including the Restaurant & Bar Design Awards, Kyoto Global Design Awards and FoodInSpace Awards.',
    'Today, Denys leads a multidisciplinary team, developing distinctive concepts across hospitality and high-end residential design — from the initial idea to its finest detail.'
  ],
  quote: 'Exceptional design is defined not only by how a space looks, but by how it makes people feel.'
}

// Founder block inside About: portrait on the left, a short introduction on
// the right and a link to the full page. Phones stack the two.
export default function FounderBlock() {
  return (
    <section className="founder" aria-labelledby="founder-name">
      <figure className="founder-photo">
        <img
          src={FOUNDER.studio}
          srcSet={`${FOUNDER.studioM} 700w, ${FOUNDER.studio} 1096w`}
          sizes="(max-width: 720px) 100vw, 420px"
          width="1096"
          height="1436"
          alt="Denys Belenko, founder and creative director of Belenko Design Studio"
          loading="lazy"
        />
      </figure>
      <div className="founder-text">
        <p className="founder-eyebrow">Founder &amp; Creative Director</p>
        <h3 id="founder-name" className="founder-name">{FOUNDER.name}</h3>
        {FOUNDER.paragraphs.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <p>At the heart of his philosophy is a belief that exceptional design is defined not only by how a space looks, but by how it makes people feel.</p>
        <blockquote className="founder-quote">
          <p>&ldquo;{FOUNDER.quote}&rdquo;</p>
        </blockquote>
      </div>
    </section>
  )
}
