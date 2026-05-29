import { BookingForm } from '../components/Forms'
import { PageHero } from '../components/Layout'

export function BookingPage({ showToast }) {
  return (
    <PageHero title="Book a Service" text="Confirm your appliance issue on WhatsApp and get a technician assigned quickly.">
      <section className="section-shell section-block">
        <div className="booking-split">
          <div className="how-card">
            <h2>How your booking moves</h2>
            {['Submit request', 'Slot confirmation', 'Technician assignment', 'Invoice after service'].map(
              (item, index) => (
                <div className="timeline-row" key={item}>
                  <span>{index + 1}</span>
                  <p>{item}</p>
                </div>
              ),
            )}
          </div>
          <BookingForm showToast={showToast} />
        </div>
      </section>
    </PageHero>
  )
}
