import {
  displayPhone,
  email,
  navItems,
  phone,
  portalItems,
  services,
  whatsappUrl,
} from "../data/siteData";

export function Header({ page, scrolled, menuOpen, setMenuOpen, goTo }) {
  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <button className="brand" onClick={() => goTo("home")} type="button">
          <span className="brand-mark">PF</span>
          <span>
            <strong>ProfessorFix</strong>
            <small>Lucknow Appliance Experts</small>
          </span>
        </button>
        <nav className="desktop-nav">
          {navItems.map(([key, label]) => (
            <button
              className={page === key ? "active" : ""}
              key={key}
              onClick={() => goTo(key)}
              type="button"
            >
              {label}
            </button>
          ))}
        </nav>
        <a className="header-call" href={`tel:${phone}`}>
          Call Now
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((value) => !value)}
          type="button"
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-nav">
          {navItems.map(([key, label]) => (
            <button key={key} onClick={() => goTo(key)} type="button">
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export function Footer({ goTo }) {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <h3>ProfessorFix</h3>
          <p>
            Fast, reliable, and affordable appliance repair in Lucknow with
            verified technicians.
          </p>
          <p>
            AC Repair | Fridge Repair | Washing Machine Repair | Water Purifier
            Repair
          </p>
        </div>
        <div>
          <h4>Services</h4>
          {services.slice(0, 4).map((service) => (
            <button
              key={service.title}
              onClick={() => goTo("services")}
              type="button"
            >
              {service.title}
            </button>
          ))}
        </div>
        <div>
          <h4>Quick Links</h4>
          {navItems.slice(0, 5).map(([key, label]) => (
            <button key={key} onClick={() => goTo(key)} type="button">
              {label}
            </button>
          ))}
        </div>
        <div>
          <h4>Portals</h4>
          {portalItems.map(([key, label]) => (
            <button key={key} onClick={() => goTo(key)} type="button">
              {label}
            </button>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${phone}`}>{displayPhone}</a>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp Chat
          </a>
        </div>
      </div>
      <div className="footer-bottom section-shell">
        <p>© 2026 ProfessorFix. All rights reserved.</p>
        <a href="https://kaifwebstudio.in" target="_blank" rel="noreferrer">
          Made by Kaif Web Studio
        </a>
      </div>
    </footer>
  );
}

export function PageHero({ title, text, children }) {
  return (
    <>
      <section className="page-hero">
        <div className="section-shell">
          <span className="eyebrow">ProfessorFix</span>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
      </section>
      {children}
    </>
  );
}

export function Toast({ message }) {
  return message ? <div className="toast">{message}</div> : null;
}

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16.04 3.2A12.7 12.7 0 0 0 5.07 22.28L3.5 28.8l6.68-1.55A12.7 12.7 0 1 0 16.04 3.2Zm0 22.9c-2.05 0-4.03-.6-5.72-1.73l-.41-.27-3.96.92.94-3.86-.28-.43a10.15 10.15 0 1 1 9.43 5.37Zm5.62-7.6c-.31-.16-1.82-.9-2.1-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-.98 1.2-.18.2-.36.23-.67.08-.31-.16-1.3-.48-2.48-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.68-.95-2.3-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.05-1.07 2.55s1.1 2.96 1.25 3.16c.16.2 2.16 3.3 5.24 4.63.73.31 1.3.5 1.75.64.74.23 1.41.2 1.94.12.59-.09 1.82-.74 2.08-1.46.26-.72.26-1.33.18-1.46-.08-.13-.28-.2-.59-.35Z" />
      </svg>
    </a>
  );
}
