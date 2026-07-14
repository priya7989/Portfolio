import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      // Detect active section on scroll
      let current = 'hero';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    
    // Check if global Lenis smooth scroll is present
    if (window.__lenis) {
      window.__lenis.scrollTo(document.getElementById(id), { offset: -80, duration: 1.6 });
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full h-[72px] z-50 transition-all duration-300 flex items-center ${
        scrolled 
          ? 'bg-[#F8FAFC]/80 dark:bg-[#050816]/80 backdrop-blur-md border-b border-slate-900/[0.06] dark:border-white/[0.06] shadow-lg' 
          : 'bg-transparent border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo "MDP" in Clash Display */}
          <div 
            className="cursor-pointer font-clash text-2xl font-black tracking-widest select-none hover:opacity-80 transition-opacity"
            onClick={() => handleNavClick('hero')}
          >
            <span className="bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(124,58,237,0.35)]">
              MDP
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 select-none">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-satoshi text-sm tracking-wide relative py-1 transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'text-slate-900 dark:text-white font-bold' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <span className="inline-block transition-transform duration-300 hover:-translate-y-[2px]">
                  {item.label}
                </span>
                {activeSection === item.id && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-violetAccent" />
                )}
              </button>
            ))}
          </div>

          {/* Desktop Right side: CTA & Theme Toggle */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              className="w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 bg-slate-900/[0.02] dark:bg-white/[0.04] border-slate-900/[0.08] dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Hire Me CTA Button */}
            <button
              onClick={() => handleNavClick('contact')}
              className="relative p-[1.5px] rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] group hover:shadow-glow-violet transition-all duration-300"
            >
              <div className="px-5 py-2 rounded-full bg-[#F8FAFC] dark:bg-[#050816] text-xs font-semibold tracking-wider font-satoshi text-slate-700 dark:text-slate-300 group-hover:bg-transparent group-hover:text-white transition-all duration-300">
                Hire Me
              </div>
            </button>
          </div>

          {/* Mobile Right side Controls (Toggle + Menu Toggle) */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              className="w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 bg-slate-900/[0.02] dark:bg-white/[0.04] border-slate-900/[0.08] dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Hamburger Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col justify-center items-center w-8 h-8 gap-1.5 z-50 relative bg-transparent border-none"
              aria-label="Toggle mobile menu"
            >
              <span className={`w-6 h-[2px] bg-slate-800 dark:bg-[#F8FAFC] rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
              <span className={`w-6 h-[2px] bg-slate-800 dark:bg-[#F8FAFC] rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-6 h-[2px] bg-slate-800 dark:bg-[#F8FAFC] rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#F8FAFC]/98 dark:bg-[#050816]/98 backdrop-blur-lg flex flex-col justify-center items-center gap-8 lg:hidden select-none"
          >
            <div className="flex flex-col items-center gap-6">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1, duration: 0.4 }}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-clash text-2xl font-bold uppercase tracking-widest ${
                    activeSection === item.id 
                      ? 'text-violetAccent' 
                      : 'text-slate-900 dark:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 + 0.1, duration: 0.4 }}
                onClick={() => handleNavClick('contact')}
                className="mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-violetAccent to-cyanAccent text-[#F8FAFC] font-satoshi font-bold text-sm tracking-wide shadow-glow-violet"
              >
                Hire Me
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
