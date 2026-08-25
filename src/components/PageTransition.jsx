import { useEffect, useState } from 'react';
import './PageTransition.css';

const PageTransition = ({ children, isVisible = true }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  return (
    <div className={`page-transition ${isAnimating ? 'exiting' : 'entering'}`}>
      {children}
    </div>
  );
};

export default PageTransition;