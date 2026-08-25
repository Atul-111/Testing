import ParallaxSection from './ParallaxSection';
import AnimatedCounter from './AnimatedCounter';

export default function Testimonials({ testimonials }) {
  return (
    <ParallaxSection speed={0.4}>
      <section id="testimonials" className="section animate testimonials-section">
        <div className="section-heading-row">
          <div>
            <h2 className="gradient-text">What Our Clients Say</h2>
            <p className="section-lead">
              Trusted by companies that need high-performance systems, on-time delivery, and strong support.
            </p>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div className="stat-item text-center">
            <div className="stat-number glow-pulse">
              <AnimatedCounter end={500} suffix="+" />
            </div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item text-center">
            <div className="stat-number glow-pulse">
              <AnimatedCounter end={98} suffix="%" />
            </div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
          <div className="stat-item text-center">
            <div className="stat-number glow-pulse">
              <AnimatedCounter end={50} suffix="+" />
            </div>
            <div className="stat-label">Team Members</div>
          </div>
          <div className="stat-item text-center">
            <div className="stat-number glow-pulse">
              <AnimatedCounter end={24} suffix="/7" />
            </div>
            <div className="stat-label">Support Available</div>
          </div>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <article key={item.name} className="testimonial-card flip-card bounce-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <p className="testimonial-quote">“{item.quote}”</p>
                  <div className="testimonial-author">
                    <strong>{item.name}</strong>
                    <span>{item.role} • {item.company}</span>
                  </div>
                </div>
                <div className="flip-card-back">
                  <div className="testimonial-rating">
                    {'★'.repeat(5)}
                  </div>
                  <p>Exceptional service and outstanding results!</p>
                  <div className="testimonial-author">
                    <strong>{item.name}</strong>
                    <span>{item.role} • {item.company}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </ParallaxSection>
  );
}
