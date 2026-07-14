import { useRef, useEffect } from 'react';
import { gsap } from '../lib/gsap';

export default function useMagneticEffect(maxOffset = 8) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      
      // Keep within max offset boundary
      const targetX = Math.max(-maxOffset, Math.min(maxOffset, x * 0.35));
      const targetY = Math.max(-maxOffset, Math.min(maxOffset, y * 0.35));
      
      gsap.to(el, {
        x: targetX,
        y: targetY,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1.1, 0.4)',
        overwrite: 'auto'
      });
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [maxOffset]);

  return ref;
}
