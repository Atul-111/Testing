export default function Partners({ partners }) {
  return (
    <section id="partners" className="section animate partners-section">
      <div className="section-heading-row">
        <div>
          <h2>Our Partners</h2>
          <p className="section-lead">
            We collaborate with leading cloud and technology platforms to deliver reliable enterprise solutions.
          </p>
        </div>
      </div>
      <div className="partner-grid">
        {partners.map((partner) => (
          <div key={partner.alt} className="partner-card">
            <img src={partner.src} alt={partner.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}
