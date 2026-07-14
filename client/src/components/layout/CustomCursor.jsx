import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState('default'); // 'default', 'hover', 'text'

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 220 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Hide cursor completely on touch devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) {
      document.documentElement.style.cursor = 'auto';
      return;
    }

    setIsVisible(true);
    document.documentElement.style.cursor = 'none';

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const isClickable = target.closest('a') || 
                          target.closest('button') || 
                          target.closest('input') || 
                          target.closest('textarea') || 
                          target.closest('[role="button"]') || 
                          target.classList.contains('cursor-pointer');
      
      const isText = target.tagName === 'P' || 
                     target.tagName === 'SPAN' || 
                     target.tagName === 'H1' || 
                     target.tagName === 'H2' || 
                     target.tagName === 'H3' || 
                     target.tagName === 'LI' ||
                     target.tagName === 'CODE';

      if (isClickable) {
        setCursorType('hover');
      } else if (isText) {
        setCursorType('text');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.documentElement.style.cursor = 'auto';
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-[6px] h-[6px] bg-cyanAccent rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorType === 'hover' ? 8 : cursorType === 'text' ? 1.5 : 1,
          opacity: cursorType === 'hover' ? 0.2 : 1,
          backgroundColor: cursorType === 'text' ? '#7C3AED' : '#06B6D4',
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-[32px] h-[32px] border border-violetAccent/40 rounded-full pointer-events-none z-[9999]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorType === 'hover' ? 1.4 : cursorType === 'text' ? 0.8 : 1,
          backgroundColor: cursorType === 'hover' 
            ? (document.documentElement.classList.contains('dark') ? 'rgba(255,255,255,0.95)' : 'rgba(15,23,42,0.95)')
            : 'rgba(255,255,255,0)',
          borderColor: cursorType === 'hover' 
            ? (document.documentElement.classList.contains('dark') ? '#FFFFFF' : '#0F172A')
            : '#7C3AED',
          borderRadius: cursorType === 'text' ? '0px' : '9999px',
          width: cursorType === 'text' ? 24 : 32,
          height: cursorType === 'text' ? 2 : 32,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
