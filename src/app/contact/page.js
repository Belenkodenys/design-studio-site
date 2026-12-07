import SubpageShell from '../../components/subpage/SubpageShell'
import { HomeContactForm } from '../clients/proposal/ClientLanding'
import '../clients/proposal/ClientLanding.css'

export const metadata = {
  title: 'Contacts',
  description:
    'Contact Belenko Design Studio: office@belenko.design, +34 671 825 489 (WhatsApp), Barcelona, Spain. Hospitality interior design for restaurants, bars and hotels in Europe and the United States.',
  alternates: { canonical: 'https://www.belenko.design/contact' },
  openGraph: {
    title: 'Contacts — Belenko Design Studio',
    description: 'Tell us about your venue — we reply within one business day.',
    url: 'https://www.belenko.design/contact',
    type: 'website',
    images: [{ url: 'https://www.belenko.design/og-belenko-logo.jpg', width: 1200, height: 630 }]
  }
}

export default function ContactPage() {
  return (
    <SubpageShell
      current="/contact"
      full
      title="Contacts"
      lead="Tell us about your venue — a new concept, a renovation, a location you are about to lease. We reply within one business day."
    >
      <div className="contact-grid contact-grid--form">
        <div className="contact-form-wrap">
          <HomeContactForm />
        </div>
      </div>
    </SubpageShell>
  )
}
