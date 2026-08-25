import { useState, useEffect } from 'react';

export default function TypewriterText({ text, speed = 100, delay = 1000 }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const startTyping = () => {
      setIsTyping(true);
      const timer = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev < text.length) {
            setDisplayText(text.slice(0, prev + 1));
            return prev + 1;
          } else {
            clearInterval(timer);
            setIsTyping(false);
            return prev;
          }
        });
      }, speed);

      return () => clearInterval(timer);
    };

    const delayTimer = setTimeout(startTyping, delay);
    return () => clearTimeout(delayTimer);
  }, [text, speed, delay]);

  return (
    <span>
      {displayText}
      {isTyping && <span className="cursor">|</span>}
    </span>
  );
}