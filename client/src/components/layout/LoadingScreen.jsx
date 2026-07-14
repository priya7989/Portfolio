import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let start = 0;
    const duration = 2200; // 2.2 seconds
    const intervalTime = 25;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= 100) {
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 500); // Animation transition speed buffer
        }, 200);
      } else {
        setProgress(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[9999] bg-[#050816] flex flex-col items-center justify-center select-none"
        >
          {/* Monogram logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="font-clash text-7xl md:text-8xl font-black bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent tracking-tight relative">
              MDP
              <span className="absolute -bottom-2 right-0 font-mono text-[9px] text-[#06B6D4] tracking-[0.2em] uppercase">SYSTEM</span>
            </h1>
          </motion.div>

          {/* Loading tracker details */}
          <div className="w-64 flex flex-col gap-2.5">
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 font-semibold">
              <span className="tracking-widest uppercase">Initializing Interface</span>
              <span>{progress}%</span>
            </div>

            {/* Progress track */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-violetAccent to-cyanAccent transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
