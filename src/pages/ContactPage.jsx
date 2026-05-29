import { ContactSection } from '../components/HomeSections'
import { PageHero } from '../components/Layout'

export function ContactPage({ showToast }) {
  return (
    <PageHero title="Contact ProfessorFix" text="Call, WhatsApp, email, or send a booking request for appliance repair.">
      <ContactSection showToast={showToast} />
      <section className="section-shell section-block">
        <div className="map-placeholder">
          <strong>Google Maps Embed Placeholder</strong>
          <span>Lucknow, Uttar Pradesh, India</span>
        </div>
      </section>
    </PageHero>
  )
}
