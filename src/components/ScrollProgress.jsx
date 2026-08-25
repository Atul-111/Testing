import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const progressRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${scrollPercent / 100})`;
      }
    };

    // Update progress on scroll
    window.addEventListener('scroll', updateProgress);

    // Initial update
    updateProgress();

    return () => {
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  return <div ref={progressRef} className="scroll-progress"></div>;
}