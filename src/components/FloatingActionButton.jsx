import { useState, useEffect } from 'react';
import './FloatingActionButton.css';

const FloatingActionButton = ({ onClick, icon = '↑', label = 'Scroll to top' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    onClick && onClick();
  };

  return (
    <button
      className={`fab ${isVisible ? 'visible' : ''} ${isHovered ? 'hovered' : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={label}
    >
      <span className="fab-icon">{icon}</span>
      <span className="fab-label">{label}</span>
    </button>
  );
};

export default FloatingActionButton;