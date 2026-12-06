import SubpageShell from '../../components/subpage/SubpageShell'
import { StudioMission, WhoWeWorkWith, ProcessFilms, HomeAwards, HomeFaq } from '../clients/proposal/ClientLanding'
import TeamStack from '../../components/TeamStack'
import { team } from '../../data/team'
import '../clients/proposal/ClientLanding.css'
import FounderBlock from '../../components/FounderBlock'

export const metadata = {
  title: 'About the Studio — Belenko Design Studio',
  description:
    'Belenko Design is a hospitality design studio in Europe — a restaurant interior design studio founded in Barcelona by architect Denys Belenko in 2000. International restaurant architects: 27 years, 250 restaurants, cocktail bars, cafés and boutique hotels in 11 countries.',
  alternates: { canonical: 'https://www.belenko.design/about' },
  openGraph: {
    title: 'About Us — Belenko Design Studio',
    description: 'Hospitality interior design studio in Barcelona — founded 2000, 250 venues in 11 countries.',
    url: 'https://www.belenko.design/about',
    type: 'website',
    images: [{ url: 'https://www.belenko.design/og-belenko-about-team.jpg', width: 1200, height: 630, alt: 'Belenko Design team — hospitality design studio in Europe, Barcelona' }]
  }
}

export default function AboutPage() {
  return (
    <SubpageShell
      current="/about"
      title="About the Studio"
      lead="BELENKO DESIGN is an award-winning international hospitality design studio based in Barcelona, founded by architect Denys Belenko in 2000. With 250 venues across 11 countries, we create restaurants, bars, cafés, hotels and beach clubs as complete business concepts — from the initial idea, interior design, branding and FF&E to opening. Through a holistic approach to the guest journey, we create distinctive destinations where design, identity and experience come together to make people fall in love — and come back."
      wide
      headMedia={
        <img
          src="/belenko-design-barcelona-interior-design-studio-team-meeting-m.webp"
          width="800"
          height="1000"
          alt="Belenko Design Studio team — hospitality design studio in Europe, Barcelona office"
        />
      }
    >
      <div className="about-wrap about-page">
        <StudioMission alwaysOpen founder={<><FounderBlock /><TeamStack people={team} /></>} />
        <WhoWeWorkWith>
          <ProcessFilms />
        </WhoWeWorkWith>
      </div>
      <div className="about-dark">
        <HomeAwards />
        <HomeFaq />
      </div>
    </SubpageShell>
  )
}
