import heroImage from "../assets/professorfix-hero.png";
import {
  displayPhone,
  email,
  phone,
  reviews,
  services,
  whatsappUrl,
} from "../data/siteData";
import { BookingForm, ContactMiniForm } from "./Forms";

export function HeroSection({ goTo }) {
  return (
    <section className="hero-section">
      <div className="blob blob-one"></div>
      <div className="blob blob-two"></div>
      <div className="section-shell hero-grid">
        <div className="hero-copy reveal">
          <span className="eyebrow">
            Fast & reliable appliance repair in Lucknow
          </span>
          <h2>Fast & Reliable Appliance Repair Services</h2>
          <p>
            Expert technicians for AC, fridge, washing machine, and water
            purifier repair at your doorstep. Same-day visits, transparent
            pricing, and genuine parts.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary btn-accent"
              onClick={() => goTo("booking")}
              type="button"
            >
              Book Service
            </button>
            <a className="btn btn-outline" href={`tel:${phone}`}>
              Call Now
            </a>
            <a
              className="btn btn-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Chat
            </a>
            <a className="btn btn-light" href={`mailto:${email}`}>
              Email
            </a>
          </div>
          <div className="trust-row">
            <span>Same Day Service</span>
            <span>Verified Technicians</span>
            <span>Affordable Pricing</span>
          </div>
          <div className="stats-row">
            <strong>
              2000+<small>Jobs Done</small>
            </strong>
            <strong>
              4.9★<small>Customer Rating</small>
            </strong>
            <strong>
              60min<small>Response Time</small>
            </strong>
          </div>
        </div>
        <div className="hero-visual reveal">
          <img
            src={heroImage}
            alt="ProfessorFix technicians repairing home appliances"
          />
          <div className="live-card">
            <div>
              <span>Live bookings</span>
              <strong>Technician Assignment</strong>
            </div>
            {[
              ["AC Repair", "Assigned"],
              ["Fridge Repair", "Pending"],
              ["Washing Machine", "Done"],
            ].map(([name, status]) => (
              <div className="status-line" key={name}>
                <span>{name}</span>
                <em className={status.toLowerCase().replace(" ", "-")}>
                  {status}
                </em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section-shell section-block" id="services">
      <div className="section-heading reveal">
        <span className="eyebrow">Doorstep appliance support</span>
        <h2>Our Services</h2>
        <p>
          Repair, installation, cleaning, and spare parts support for homes and
          businesses.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card reveal" key={service.title}>
            <div className="icon-box">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <strong>{service.price}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export function WhySection() {
  const features = [
    ["⚡", "Fast Response", "Technician at your door in 120 minutes."],
    ["💰", "Transparent Pricing", "No hidden charges, upfront estimates."],
    [
      "🎓",
      "Certified Technicians",
      "Background-verified professionals with 3+ years experience.",
    ],
    [
      "🛡️",
      "90-Day Repair Warranty",
      "Genuine spare parts and reliable post-service support.",
    ],
  ];

  return (
    <section className="why-section">
      <div className="section-shell split-grid">
        <div className="guarantee-card reveal">
          <span>Same-Day Service Guarantee</span>
          <h2>60min response. 90-day warranty.</h2>
          <div className="mini-stats">
            <strong>
              2000+<small>Happy customers</small>
            </strong>
            <strong>
              4.9★<small>Local rating</small>
            </strong>
          </div>
          <div className="floating-badge">Top-Rated in Lucknow</div>
        </div>
        <div className="reveal">
          <span className="eyebrow">Why choose ProfessorFix?</span>
          <h2>
            Reliable service with clear communication from booking to billing.
          </h2>
          <div className="feature-list">
            {features.map(([icon, title, text]) => (
              <div className="feature-row" key={title}>
                <span>{icon}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="dark-section">
      <div className="blob blob-three"></div>
      <div className="section-shell split-grid">
        <div className="reveal">
          <span className="eyebrow light">About ProfessorFix</span>
          <h2>Lucknow's trusted repair company for modern homes.</h2>
          <p>
            ProfessorFix helps families and small businesses fix essential
            appliances quickly, safely, and affordably. Our team handles ACs,
            refrigerators, washing machines, water purifiers, gas refilling,
            installations, and spare parts replacement.
          </p>
          <div className="value-grid">
            {[
              "First-time Fix Rate",
              "Verified Technicians",
              "Pan-Lucknow Coverage",
              "WhatsApp Support",
            ].map((item) => (
              <div key={item}>{item}</div>
            ))}
          </div>
        </div>
        <div className="tech-card reveal">
          <div className="tech-card-head">
            <span>Verified Team</span>
            <strong>On-duty specialists</strong>
          </div>
          {[
            ["Rajesh Kumar", "AC Specialist", "8yr"],
            ["Amit Sharma", "Fridge Expert", "6yr"],
            ["Suresh Yadav", "WM Technician", "5yr"],
          ].map(([name, role, exp]) => (
            <div className="tech-profile" key={name}>
              <span className="tech-avatar">{name.charAt(0)}</span>
              <div>
                <strong>{name}</strong>
                <small>
                  {role} • {exp} • ★★★★★
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section-shell section-block">
      <div className="section-heading reveal">
        <span className="eyebrow">Simple process</span>
        <h2>How It Works</h2>
      </div>
      <div className="steps-grid">
        {[
          "Book Service",
          "Technician Assigned",
          "Repair at Your Home",
          "Payment After Service",
        ].map((step, index) => (
          <div className="step-card reveal" key={step}>
            <span>{index + 1}</span>
            <h3>{step}</h3>
            <p>
              {
                [
                  "Share your issue",
                  "Get confirmed slot",
                  "Doorstep diagnosis",
                  "Pay after completion",
                ][index]
              }
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EstimateSection({ goTo }) {
  return (
    <section className="estimate-band">
      <div className="section-shell">
        <div>
          <span className="eyebrow">Starting estimates</span>
          <h2>Clear prices before work begins.</h2>
          <p>
            Final price depends on inspection. Spare part jobs include labour
            charge.
          </p>
        </div>
        <div className="estimate-grid">
          {[
            "AC Service ₹149",
            "Fridge Repair ₹149",
            "Washing Machine ₹149",
            "Water Purifier ₹149",
          ].map((price) => (
            <button key={price} onClick={() => goTo("pricing")} type="button">
              {price}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section-shell section-block">
      <div className="section-heading reveal">
        <span className="eyebrow">Local proof</span>
        <h2>What Our Customers Say</h2>
      </div>
      <div className="review-grid">
        {reviews.map(([name, area, text]) => (
          <article className="review-card reveal" key={name}>
            <strong>★★★★★</strong>
            <p>“{text}”</p>
            <span>
              {name}, {area}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BookingPreview({ showToast }) {
  return (
    <section className="section-shell section-block" id="book">
      <div className="booking-split">
        <div className="how-card reveal">
          <h2>Book a Technician</h2>
          {[
            "Fill Form",
            "Get Confirmed",
            "Technician Arrives",
            "Problem Solved",
          ].map((step, index) => (
            <div className="timeline-row" key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
        <BookingForm showToast={showToast} compact />
      </div>
    </section>
  );
}

export function FaqSection({ openFaq, setOpenFaq }) {
  const faqs = [
    [
      "Which areas in Lucknow do you serve?",
      "We cover Gomti Nagar, Alambagh, Indira Nagar, Vikas Nagar, Rajajipuram, Mahanagar, Chinhat, Jankipuram, Kursi Road, Sultanpur Road, Aliganj, Telibagh, and nearby areas.",
    ],
    [
      "How much does AC service cost?",
      "AC service starts from ₹499 for lite service and ₹599 for foam jet service. Final pricing depends on inspection.",
    ],
    [
      "Do you offer same-day service?",
      "Yes, same-day service is available for most Lucknow areas depending on slot availability.",
    ],
    [
      "Is there a warranty on repairs?",
      "Selected repairs and genuine spare parts include up to 90-day service warranty.",
    ],
    [
      "Do you use genuine spare parts?",
      "Yes, we use genuine or high-quality compatible spare parts and explain options before replacement.",
    ],
    [
      "When do I pay before or after service?",
      "You pay after inspection or service completion, based on the approved estimate.",
    ],
    [
      "What brands do you service?",
      "We handle most major AC, refrigerator, washing machine, and water purifier brands.",
    ],
  ];

  return (
    <section className="faq-section">
      <div className="section-shell narrow">
        <div className="section-heading reveal">
          <span className="eyebrow">FAQ</span>
          <h2>Questions before booking?</h2>
        </div>
        {faqs.map(([question, answer], index) => (
          <button
            className={`faq-item ${openFaq === index ? "open" : ""}`}
            key={question}
            onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
            type="button"
          >
            <span>{question}</span>
            {openFaq === index && <p>{answer}</p>}
          </button>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ showToast }) {
  return (
    <section className="contact-section">
      <div className="section-shell">
        <div className="section-heading reveal">
          <span className="eyebrow">Lead support</span>
          <h2>Contact ProfessorFix</h2>
          <p>
            Need AC, Fridge or Washing Machine repair? Our expert technicians
            are just one click away.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Get in Touch</h3>
            <p>📞 {displayPhone}</p>
            <p>💬 WhatsApp available 24/7</p>
            <p>📍 Lucknow, Delhi, Noida, Kolkata</p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`tel:${phone}`}>
                Call Now
              </a>
              <a
                className="btn btn-whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
          <ContactMiniForm showToast={showToast} />
        </div>
      </div>
    </section>
  );
}
