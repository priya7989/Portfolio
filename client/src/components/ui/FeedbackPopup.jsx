import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X } from 'lucide-react';
// DEVELOPMENT MODE TOGGLE:
// - true: Development Mode. Ignores localStorage/sessionStorage flags so the popup reappears on every page refresh/reload (ideal for testing).
// - false: Production Mode. Popup appears once per session and is permanently disabled upon feedback submission.
const IS_DEV_MODE = true;

// NOTE FOR TESTING: You can temporarily change the delay on line 51 from 70000ms (70s) to 5000ms (5s) for instant testing.

export default function FeedbackPopup({ theme }) {
  const [show, setShow] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
  const lastScrollTime = useRef(Date.now());

  // Listen to scroll events to prevent showing the popup while scrolling rapidly
  useEffect(() => {
    const handleScroll = () => {
      lastScrollTime.current = Date.now();
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Delay trigger mechanism (idle gating)
  useEffect(() => {
    // Bypass storage check in Development Mode
    if (!IS_DEV_MODE) {
      if (localStorage.getItem('portfolio-feedback-submitted') === 'true') return;
      if (sessionStorage.getItem('portfolio-feedback-dismissed') === 'true') return;
    }

    let checkInterval;
    const initialDelay = setTimeout(() => {
      // Periodic check: wait until the user has stopped scrolling for at least 2.5 seconds
      checkInterval = setInterval(() => {
        const timeSinceLastScroll = Date.now() - lastScrollTime.current;
        if (timeSinceLastScroll > 2500) {
          setShow(true);
          clearInterval(checkInterval);
        }
      }, 2000);
    }, 70000); // 70 seconds delay (fits 60-90s window)

    return () => {
      clearTimeout(initialDelay);
      if (checkInterval) clearInterval(checkInterval);
    };
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem('portfolio-feedback-dismissed', 'true');
    setShow(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return;

    // Simulate feedback submission saving to localStorage
    localStorage.setItem('portfolio-feedback-submitted', 'true');
    setSubmitted(true);

    // Auto-close after successful submission
    setTimeout(() => {
      setShow(false);
    }, 3500);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 dark:bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Main Card */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`relative w-full max-w-md overflow-hidden rounded-2xl p-6 sm:p-8 select-none transition-colors duration-300 ${
              theme === 'dark' 
                ? 'bg-[#0B1120]/75 border border-white/10 shadow-[0_0_50px_rgba(6,182,212,0.15)]' 
                : 'bg-white/70 border border-slate-200/50 shadow-[0_15px_40px_rgba(124,58,237,0.1)]'
            } backdrop-blur-xl`}
          >
            {/* Cinematic subtle edge glows (Dark Mode only) */}
            {theme === 'dark' && (
              <>
                <div className="absolute top-0 left-0 w-24 h-[1px] bg-gradient-to-r from-violetAccent to-transparent" />
                <div className="absolute bottom-0 right-0 w-24 h-[1px] bg-gradient-to-r from-transparent to-cyanAccent" />
              </>
            )}

            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className={`absolute top-4 right-4 p-1 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 ${
                theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'
              }`}
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="feedback-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col text-center"
                >
                  <h3 className="font-clash text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] mb-2 leading-snug">
                    Looks like you’re enjoying the portfolio 👀
                  </h3>
                  <p className={`font-satoshi text-xs sm:text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} mb-6`}>
                    I’d love to hear your thoughts and suggestions.
                  </p>

                  {/* Interactive Star Rating */}
                  <div className="flex justify-center gap-3 mb-6">
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      const isActive = starVal <= (hoveredRating || rating);
                      const isSelected = starVal <= rating;
                      return (
                        <motion.button
                          key={starVal}
                          type="button"
                          onClick={() => setRating(starVal)}
                          onMouseEnter={() => setHoveredRating(starVal)}
                          onMouseLeave={() => setHoveredRating(0)}
                          whileHover={{ scale: 1.15, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className="focus:outline-none relative"
                        >
                          <Star
                            size={28}
                            className={`transition-colors duration-300 ${
                              isActive 
                                ? theme === 'dark' ? 'text-cyanAccent fill-cyanAccent' : 'text-violetAccent fill-violetAccent' 
                                : theme === 'dark' ? 'text-slate-700' : 'text-slate-300'
                            }`}
                          />
                          {/* Selected Glow */}
                          {isSelected && (
                            <motion.div
                              layoutId="activeStarGlow"
                              className={`absolute inset-0 rounded-full blur-[8px] pointer-events-none opacity-40 ${
                                theme === 'dark' ? 'bg-cyanAccent' : 'bg-violetAccent'
                              }`}
                              initial={{ scale: 0.8 }}
                              animate={{ scale: 1.4 }}
                              transition={{ duration: 0.4 }}
                            />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Comment Textarea */}
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Share your thoughts or suggestions..."
                    className={`w-full h-24 p-3 rounded-xl border text-xs sm:text-sm font-satoshi resize-none focus:outline-none transition-all duration-300 mb-6 ${
                      theme === 'dark' 
                        ? 'bg-black/35 border-white/5 text-slate-200 placeholder-slate-500 focus:border-cyanAccent/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
                        : 'bg-slate-100/40 border-slate-200/50 text-slate-800 placeholder-slate-400 focus:border-violetAccent/50 focus:shadow-[0_0_15px_rgba(124,58,237,0.1)]'
                    }`}
                  />

                  {/* Actions */}
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={handleDismiss}
                      className={`flex-1 py-3 rounded-full border font-satoshi text-xs uppercase tracking-widest font-black transition-all duration-300 ${
                        theme === 'dark' 
                          ? 'bg-transparent border-white/10 hover:border-white/20 text-slate-400 hover:text-white' 
                          : 'bg-transparent border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800'
                      }`}
                    >
                      Maybe Later
                    </button>
                    <button
                      type="submit"
                      disabled={rating === 0}
                      className={`flex-1 py-3 rounded-full font-satoshi text-xs uppercase tracking-widest font-black transition-all duration-300 ${
                        rating === 0 
                          ? theme === 'dark' ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-violetAccent to-cyanAccent text-[#F8FAFC] hover:shadow-[0_0_20px_rgba(124,58,237,0.25)] hover:scale-[1.02] active:scale-[0.98]'
                      }`}
                    >
                      Submit Feedback
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-6 text-center"
                >
                  <motion.div 
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                      theme === 'dark' ? 'bg-cyanAccent/10 text-cyanAccent' : 'bg-violetAccent/10 text-violetAccent'
                    }`}
                  >
                    <Star className="fill-current" size={24} />
                  </motion.div>
                  <h3 className="font-clash text-2xl font-bold mb-2">Thank you for your feedback 💜</h3>
                  <p className={`font-satoshi text-xs sm:text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    Your input helps me craft better intelligent systems.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
