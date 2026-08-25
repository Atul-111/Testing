import { useState } from 'react';

export default function Navigation({ items, activeSection, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (id) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  const serviceItems = [
    'Custom software development',
    'Web application design',
    'API integration',
    'Cloud solutions',
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">𝐁𝐓</span>
          BlueTech
        </div>

        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <div className={`navbar-menu ${isMenuOpen ? 'open' : ''}`}>
          <div className="navbar-items">
            {items.map((item) => (
              <div key={item.id} className="nav-item-wrapper">
                {item.id === 'services' ? (
                  <>
                    <button
                      className={`nav-item dropdown-toggle ${activeSection === item.id ? 'active' : ''}`}
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                      {item.label} <span className="dropdown-arrow">▼</span>
                    </button>
                    {isDropdownOpen && (
                      <div className="dropdown-menu">
                        {serviceItems.map((service, idx) => (
                          <button
                            key={idx}
                            className="dropdown-item"
                            onClick={() => {
                              onNavigate('services');
                              setIsMenuOpen(false);
                              setIsDropdownOpen(false);
                            }}
                          >
                            {service}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>

          <button className="cta-button">Get Started</button>
        </div>
      </div>
    </nav>
  );
}
