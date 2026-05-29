import { ServicesSection } from '../components/HomeSections'
import { PageHero } from '../components/Layout'
import { services } from '../data/siteData'

export function ServicesPage({ goTo }) {
  return (
    <PageHero title="Services" text="Premium repair and installation support for every essential home appliance.">
      <ServicesSection />
      <section className="section-shell section-block">
        <div className="detail-grid">
          {services.slice(0, 4).map((service) => (
            <article className="detail-card" key={service.title}>
              <span>{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <button className="btn btn-primary" onClick={() => goTo('booking')} type="button">
                Book This Service
              </button>
            </article>
          ))}
        </div>
      </section>
    </PageHero>
  )
}
