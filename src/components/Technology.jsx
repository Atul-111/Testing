import ParallaxSection from './ParallaxSection';

export default function Technology({ technologies }) {
  return (
    <ParallaxSection speed={0.2}>
      <section id="technology" className="section animate technology-section">
        <div className="section-heading-row">
          <div>
            <h2 className="gradient-text">Technology Stack</h2>
            <p className="section-lead">
              We build modern solutions using a powerful mix of backend, frontend, cloud, and AI tools.
            </p>
          </div>
        </div>
        <ul className="tech-list">
          {technologies.map((tech, index) => (
            <li key={tech.name} className="tech-item elastic-hover shimmer" style={{ animationDelay: `${index * 0.1}s` }}>
              <img src={tech.icon} alt={`${tech.name} icon`} className="tilt" />
              <span>{tech.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </ParallaxSection>
  );
}
