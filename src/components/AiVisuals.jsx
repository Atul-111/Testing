export default function AiVisuals({ aiImages }) {
  return (
    <section id="ai-vision" className="section animate ai-section">
      <h2>AI-Generated Visuals</h2>
      <p className="section-lead">
        Visual concepts powered by AI help us communicate ideas more clearly. These images represent the
        product design, innovation mindset, and intelligent systems we build for clients.
      </p>
      <div className="image-grid">
        {aiImages.slice(0, 3).map((image) => (
          <article key={image.title} className="ai-card">
            <img src={image.src} alt={image.title} />
            <div>
              <h3>{image.title}</h3>
              <p>{image.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
