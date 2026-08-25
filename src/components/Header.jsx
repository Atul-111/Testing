import { useState } from 'react';
import Logo from './Logo';
import TypewriterText from './TypewriterText';

export default function Header({ onNavigate, heroImage, theme, setTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <Logo />
          </div>

          <div className="theme-toggle-container">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>

          <button
            className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>

          <div className={`navbar-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <div className="navbar-items">
              <button className="nav-item" onClick={() => handleNavClick('services')}>Services</button>
              <button className="nav-item" onClick={() => handleNavClick('technology')}>Technology</button>
              <button className="nav-item" onClick={() => handleNavClick('partners')}>Partners</button>
              <button className="nav-item" onClick={() => handleNavClick('about')}>About</button>
              <button className="nav-item" onClick={() => handleNavClick('contact')}>Contact</button>
            </div>
            <button className="work-with-us" onClick={() => handleNavClick('contact')}>
              Work with us
            </button>
          </div>
        </div>
      </nav>

      <header className="hero hero-background" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-overlay"></div>

      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy hero-intro">
            <h1>
              <TypewriterText
                text="Digital ecommerce, cloud, and AI solutions for growing brands."
                speed={80}
                delay={500}
              />
            </h1>
            <p>
              BlueTech combines modern engineering, enterprise-grade systems, and design-driven experiences
              to launch high-performance digital products that help businesses scale.
            </p>
            <div className="hero-actions">
              <button type="button" onClick={() => handleNavClick('contact')} className="btn-primary">
                Work with us
              </button>
              <button type="button" onClick={() => handleNavClick('contact')} className="btn-secondary">
                Contact Us
              </button>
            </div>
            <div className="hero-stats">
              <div>
                <strong>500+</strong>
                <span>Happy Clients</span>
              </div>
              <div>
                <strong>650+</strong>
                <span>Projects Delivered</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Support Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
