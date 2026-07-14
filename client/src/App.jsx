import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LoadingScreen from './components/layout/LoadingScreen';
import CustomCursor from './components/layout/CustomCursor';
import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Certifications from './components/sections/Certifications';
import Contact from './components/sections/Contact';
import NoiseTexture from './components/ui/NoiseTexture';
import FeedbackPopup from './components/ui/FeedbackPopup';
import useMouseGlow from './hooks/useMouseGlow';

function SectionDivider() {
  return (
    <div className="w-full flex justify-center py-4 bg-[#F8FAFC] dark:bg-[#050816] transition-colors duration-300 select-none pointer-events-none">
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="w-[120px] h-[1px] bg-gradient-to-r from-violetAccent to-cyanAccent origin-center"
      />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Theme state synced with localStorage, default to dark
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) return stored;
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#050816';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#F8FAFC';
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const glowStyle = useMouseGlow(theme);

  // Expose Lenis instance to the window for accessibility across navbar/footer
  useEffect(() => {
    import('./lib/lenis').then((module) => {
      window.__lenis = module.default;
    });
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050816] text-[#0F172A] dark:text-[#F8FAFC] font-satoshi relative overflow-x-hidden transition-colors duration-300">
      {/* Custom 2-layer Cursor */}
      <CustomCursor />

      {/* Global Feedback Engagement Popup */}
      <FeedbackPopup theme={theme} />

      {/* Noise Film Grain Overlay */}
      <NoiseTexture />

      {/* Top Fixed Scroll Progress */}
      <ScrollProgress />

      {/* Radial spotlight follow mouse */}
      <div 
        className="fixed inset-0 pointer-events-none z-30 opacity-100 transition-opacity duration-300"
        style={glowStyle}
      />

      {/* Sticky Header Nav */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero theme={theme} />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
