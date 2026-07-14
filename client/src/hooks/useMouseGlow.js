import { useState, useEffect } from 'react';

/**
 * Tracks cursor positions to return a radial gradient backdrop style.
 * Produces the requested mouse-follow radial glow effect, adapted to theme.
 */
export default function useMouseGlow(theme = 'dark') {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePos = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePos, { passive: true });
    return () => {
      window.removeEventListener('mousemove', updateMousePos);
    };
  }, []);

  const color = theme === 'dark' ? 'rgba(124, 58, 237, 0.08)' : 'rgba(124, 58, 237, 0.035)';

  const glowStyle = {
    background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, ${color}, transparent 80%)`,
  };

  return glowStyle;
}
