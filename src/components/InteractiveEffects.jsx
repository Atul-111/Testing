import { useEffect, useRef } from 'react';

export default function InteractiveEffects() {
  const cursorRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    // Mouse cursor follower
    const cursor = cursorRef.current;
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const updateCursor = () => {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;

      cursorX += dx * 0.1;
      cursorY += dy * 0.1;

      if (cursor) {
        cursor.style.left = `${cursorX - 10}px`;
        cursor.style.top = `${cursorY - 10}px`;
      }

      requestAnimationFrame(updateCursor);
    };

    // Create particles
    const createParticles = () => {
      const particlesContainer = particlesRef.current;
      if (!particlesContainer) return;

      // Clear existing particles
      particlesContainer.innerHTML = '';

      // Create 20 floating particles
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random size between 2-8px
        const size = Math.random() * 6 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        // Random animation delay
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.animationDuration = `${Math.random() * 5 + 5}s`;

        particlesContainer.appendChild(particle);
      }
    };

    // Handle mouse interactions
    const handleMouseEnter = () => {
      if (cursor) cursor.classList.add('active');
    };

    const handleMouseLeave = () => {
      if (cursor) cursor.classList.remove('active');
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Interactive elements
    const interactiveElements = document.querySelectorAll('.card, .tech-item, .partner-card, .why-choose-card, .service-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    // Start cursor animation
    updateCursor();

    // Create particles
    createParticles();

    // Recreate particles on window resize
    const handleResize = () => {
      setTimeout(createParticles, 100);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);

      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Cursor follower */}
      <div ref={cursorRef} className="cursor-follower"></div>

      {/* Floating particles */}
      <div ref={particlesRef} className="particles"></div>
    </>
  );
}