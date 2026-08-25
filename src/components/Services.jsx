export default function Services({ services }) {
  return (
    <section id="services" className="section animate services-panel">
      <div className="section-heading-row services-heading">
        <div>
          <span className="section-kicker">What we build</span>
          <h2>Our Services</h2>
          <p className="section-lead">
            Business-ready engineering, cloud, commerce, and AI services shaped for growth.
          </p>
        </div>
      </div>

      <div className="service-grid">
        {services.map((service, index) => (
          <article key={service.title} className="service-card" style={{ animationDelay: `${index * 0.08}s` }}>
            <div className="service-icon" aria-hidden="true">{service.icon}</div>
            <div className="service-body">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
            <button type="button" className="service-cta">Read More</button>
          </article>
        ))}
      </div>
    </section>
  );
}
