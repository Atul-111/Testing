export default function WhyChoose() {
  const reasons = [
    { icon: '🎯', title: 'Expert Team', description: 'Highly skilled professionals with 15+ years of industry experience' },
    { icon: '⚡', title: 'Fast Delivery', description: 'Rapid deployment and agile project execution with continuous integration' },
    { icon: '🔒', title: 'Secure Solutions', description: 'Enterprise-grade security, compliance standards, and regular audits' },
    { icon: '📱', title: 'Mobile First', description: 'Responsive designs that work seamlessly on all devices and screens' },
    { icon: '🚀', title: 'Innovation', description: 'Latest technologies, AI/ML capabilities, and cloud-native architectures' },
    { icon: '💰', title: 'Cost Effective', description: 'Maximum value for investment with transparent pricing and ROI focus' },
    { icon: '🌍', title: 'Global Scale', description: 'Solutions that handle millions of users with 99.9% uptime SLA' },
    { icon: '🤝', title: 'True Partnership', description: '24/7 support, dedicated account managers, and ongoing optimization' },
    { icon: '📊', title: 'Data-Driven', description: 'Analytics-first approach with actionable insights and business intelligence' },
  ];

  return (
    <section id="why-choose" className="section why-choose-section">
      <div className="container">
        <h2>Why Choose BlueTech?</h2>
        <p className="section-lead">We deliver innovative solutions with proven expertise and commitment to excellence</p>
        
        <div className="why-choose-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="why-choose-card">
              <div className="why-choose-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
