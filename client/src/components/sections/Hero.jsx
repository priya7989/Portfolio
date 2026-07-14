import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, ChevronDown } from 'lucide-react';
import { gsap } from '../../lib/gsap';
import { lenis } from '../../lib/lenis';
import ParticleField from '../ui/ParticleField';

const rotatingTitles = [
  "AI-Focused Software Developer",
  "Full Stack Developer",
  "Building Intelligent Digital Experiences",
  "Automation Systems Engineer"
];

export default function Hero({ theme }) {
  const [titleIdx, setTitleIdx] = useState(0);
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const nameRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollRef = useRef(null);

  // Cycle rotating titles
  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % rotatingTitles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // GSAP Entrance reveal on mount
  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      gsap.to(heroRef.current, { opacity: 1, duration: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(badgeRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo('.hero-word', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, stagger: 0.15 }, '-=0.3')
        .fromTo(titleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo(descRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.4')
        .fromTo(ctaRef.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.5 }, '-=0.3')
        .fromTo(scrollRef.current, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.2');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollExplore = () => {
    const target = document.getElementById('about');
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -72, duration: 1.4 });
    } else if (lenis) {
      lenis.scrollTo('#about', { offset: -72 });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      id="hero" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#F8FAFC] dark:bg-[#050816] px-6 lg:px-8 py-20 lg:py-0 transition-colors duration-300"
    >
      <style>{`
        @keyframes conicSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes scrollMouse {
          0% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0; }
          100% { transform: translateY(0); opacity: 0; }
        }
        @keyframes bounceDown {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: meshShift 6s ease infinite;
        }
        @keyframes flow-streak {
          from { stroke-dashoffset: 250; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes slow-spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .hud-ring-1 {
          transform-origin: 250px 250px;
          animation: slow-spin 48s linear infinite;
        }
        .hud-ring-2 {
          transform-origin: 250px 250px;
          animation: slow-spin-reverse 72s linear infinite;
        }
        .gpu-accelerated {
          transform: translateZ(0);
          will-change: transform, opacity;
        }
      `}</style>

      {/* R3F Particle background */}
      <ParticleField />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.025)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none select-none -z-10" />

      {/* Floating Blobs Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-20">
        <div className="absolute top-[10%] left-[5%] w-[450px] md:w-[600px] h-[450px] md:h-[600px] rounded-full bg-violetAccent opacity-[0.04] dark:opacity-[0.06] blur-[120px] orb-1" />
        <div className="absolute bottom-[10%] right-[5%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-cyanAccent opacity-[0.03] dark:opacity-[0.05] blur-[120px] orb-2" />
        <div className="absolute top-[30%] left-[30%] w-[600px] md:w-[800px] h-[600px] md:h-[800px] rounded-full bg-violetAccent/40 opacity-[0.02] dark:opacity-[0.03] blur-[140px] orb-3" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Bio Details */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Available Pill */}
          <div 
            ref={badgeRef} 
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/[0.02] dark:bg-white/[0.03] border border-slate-900/[0.08] dark:border-white/[0.08] shadow-[0_0_15px_rgba(124,58,237,0.05)] dark:shadow-[0_0_15px_rgba(124,58,237,0.1)] backdrop-blur-xl mb-6 select-none"
          >
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="font-mono text-[10px] text-slate-600 dark:text-slate-300 font-semibold tracking-wider uppercase">
              ✦ Available for Opportunities
            </span>
          </div>

          {/* Name Header - Revealed with Clip Path */}
          <h1 
            ref={nameRef}
            className="font-clash text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-4 text-slate-900 dark:text-[#F8FAFC] select-none"
          >
            <span className="hero-word inline-block mr-4">Marri</span>
            <span className="hero-word inline-block mr-4">Devi</span>
            <span className="hero-word inline-block bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent animate-gradient-shift">
              Priya
            </span>
          </h1>

          {/* Rotating Titles */}
          <div ref={titleRef} className="h-12 mb-6 select-none font-satoshi text-base sm:text-xl font-bold text-slate-700 dark:text-slate-300">
            <AnimatePresence mode="wait">
              <motion.div
                key={titleIdx}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent"
              >
                {rotatingTitles[titleIdx]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Description */}
          <p 
            ref={descRef} 
            className="font-satoshi text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-lg mb-8 leading-relaxed"
          >
            Crafting intelligent systems and scalable digital experiences that push the boundaries of what's possible. Specializing in AI-driven automation, backend architectures, and modern web applications.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto select-none">
            <button
              onClick={handleScrollExplore}
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-[#F8FAFC] font-satoshi text-xs uppercase tracking-widest font-black rounded-full hover:shadow-[0_0_25px_rgba(124,58,237,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden group"
            >
              <span>View Projects</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border border-slate-900/10 dark:border-white/10 hover:border-slate-900/20 dark:hover:border-white/20 text-slate-800 dark:text-[#F8FAFC] font-satoshi text-xs uppercase tracking-widest font-black rounded-full hover:bg-slate-900/5 dark:hover:bg-white/5 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <span>Download Resume</span>
              <Download size={13} />
            </a>
            <button
              onClick={() => {
                const target = document.getElementById('contact');
                if (window.__lenis) {
                  window.__lenis.scrollTo(target, { offset: -72, duration: 1.4 });
                } else if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-violetAccent/10 border border-violetAccent/30 hover:border-violetAccent/60 text-violet-600 dark:text-violet-300 font-satoshi text-xs uppercase tracking-widest font-black rounded-full hover:bg-violetAccent/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <span>Hire Me</span>
            </button>
          </div>
        </div>

        {/* Right Column: Circular profile container with cinematic digital energy composition */}
        <div className="hidden lg:flex lg:col-span-5 justify-center items-center select-none relative h-[450px] w-full">
          {/* Layered Atmospheric radial glows for depth */}
          <div className="absolute w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-violetAccent to-cyanAccent opacity-[0.08] dark:opacity-[0.16] blur-3xl pointer-events-none gpu-accelerated" />
          <div className="absolute w-[280px] h-[280px] rounded-full bg-violetAccent opacity-[0.1] dark:opacity-[0.2] blur-[80px] pointer-events-none animate-pulse gpu-accelerated" />
          <div className="absolute w-[200px] h-[200px] rounded-full bg-cyanAccent opacity-[0.06] dark:opacity-[0.12] blur-[40px] pointer-events-none gpu-accelerated" />

          {/* SVG Neural/Energy waves and Orbit HUD rings */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none z-0 gpu-accelerated" 
            viewBox="0 0 500 500" 
            fill="none"
          >
            <defs>
              {/* Gradients with theme-adaptive colors */}
              <linearGradient id="wave-grad-1" x1="0" y1="0" x2="500" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={theme === 'dark' ? '#7C3AED' : '#A78BFA'} stopOpacity="0" />
                <stop offset="50%" stopColor={theme === 'dark' ? '#7C3AED' : '#A78BFA'} stopOpacity="0.22" />
                <stop offset="100%" stopColor={theme === 'dark' ? '#06B6D4' : '#22D3EE'} stopOpacity="0" />
              </linearGradient>
              <linearGradient id="wave-grad-2" x1="0" y1="0" x2="500" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={theme === 'dark' ? '#06B6D4' : '#22D3EE'} stopOpacity="0" />
                <stop offset="50%" stopColor={theme === 'dark' ? '#7C3AED' : '#A78BFA'} stopOpacity="0.18" />
                <stop offset="100%" stopColor={theme === 'dark' ? '#06B6D4' : '#22D3EE'} stopOpacity="0" />
              </linearGradient>
              {/* Soft glow filter */}
              <filter id="soft-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static background energy waves */}
            <path 
              d="M -30,160 C 120,40 380,360 530,220" 
              stroke="url(#wave-grad-1)" 
              strokeWidth="1" 
              style={{ opacity: theme === 'dark' ? 0.15 : 0.08 }} 
            />
            <path 
              d="M -30,340 C 120,420 380,240 530,320" 
              stroke="url(#wave-grad-2)" 
              strokeWidth="1" 
              style={{ opacity: theme === 'dark' ? 0.12 : 0.06 }} 
            />
            <path 
              d="M 50,40 C 180,200 280,300 450,440" 
              stroke="url(#wave-grad-1)" 
              strokeWidth="0.75" 
              style={{ opacity: theme === 'dark' ? 0.1 : 0.05 }} 
            />

            {/* Flowing animated highlights along the paths */}
            <path 
              d="M -30,160 C 120,40 380,360 530,220" 
              stroke="url(#wave-grad-1)" 
              strokeWidth="1.25" 
              strokeDasharray="50 180"
              style={{
                animation: 'flow-streak 22s linear infinite',
                filter: 'url(#soft-glow)',
                opacity: theme === 'dark' ? 0.35 : 0.2
              }}
            />
            <path 
              d="M -30,340 C 120,420 380,240 530,320" 
              stroke="url(#wave-grad-2)" 
              strokeWidth="1.25" 
              strokeDasharray="40 220"
              style={{
                animation: 'flow-streak 28s linear infinite reverse',
                filter: 'url(#soft-glow)',
                opacity: theme === 'dark' ? 0.3 : 0.15
              }}
            />

            {/* Minimal HUD concentric rings (Slow rotate, low opacity) */}
            <circle 
              cx="250" 
              cy="250" 
              r="155" 
              stroke="url(#wave-grad-1)" 
              strokeWidth="0.75" 
              strokeDasharray="6 20" 
              className="hud-ring-1" 
            />
            <circle 
              cx="250" 
              cy="250" 
              r="195" 
              stroke="url(#wave-grad-2)" 
              strokeWidth="0.75" 
              strokeDasharray="2 12" 
              className="hud-ring-2" 
            />
          </svg>

          {/* Exactly 3 small ambient dots placed around the profile portal */}
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[22%] top-[24%] w-1.5 h-1.5 rounded-full pointer-events-none gpu-accelerated"
            style={{
              backgroundColor: theme === 'dark' ? '#06B6D4' : '#7C3AED',
              boxShadow: theme === 'dark' ? '0 0 8px #06B6D4' : '0 0 6px #7C3AED'
            }}
          />
          <motion.div
            animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute right-[20%] bottom-[20%] w-1 h-1 rounded-full pointer-events-none gpu-accelerated"
            style={{
              backgroundColor: theme === 'dark' ? '#06B6D4' : '#7C3AED',
              boxShadow: theme === 'dark' ? '0 0 6px #06B6D4' : '0 0 4px #7C3AED'
            }}
          />
          <motion.div
            animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute left-[18%] bottom-[28%] w-[5px] h-[5px] rounded-full pointer-events-none gpu-accelerated"
            style={{
              backgroundColor: theme === 'dark' ? '#06B6D4' : '#7C3AED',
              boxShadow: theme === 'dark' ? '0 0 7px #06B6D4' : '0 0 5px #7C3AED'
            }}
          />

          {/* Center Floating Profile Portal Frame */}
          <motion.div 
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-[260px] h-[260px] rounded-full flex items-center justify-center p-[2px] shadow-[0_0_40px_rgba(124,58,237,0.12)] dark:shadow-[0_0_50px_rgba(124,58,237,0.3)] z-10 gpu-accelerated"
          >
            {/* Spinning Conic Gradient Neon Border */}
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                background: theme === 'dark' 
                  ? 'conic-gradient(from 0deg, #7C3AED, #06B6D4, #7C3AED)' 
                  : 'conic-gradient(from 0deg, #A78BFA, #22D3EE, #A78BFA)',
                animation: 'conicSpin 6s linear infinite'
              }}
            />
            
            {/* Ambient Pulsing Rings */}
            <div className="absolute inset-[-10px] rounded-full border border-violetAccent/10 animate-ping opacity-20 pointer-events-none" />
            <div className="absolute inset-[-5px] rounded-full border border-cyanAccent/5 animate-pulse opacity-30 pointer-events-none" />

            {/* Theme-Adaptive Mask Background */}
            <div className="absolute inset-[3px] rounded-full bg-[#F8FAFC] dark:bg-[#050816] transition-colors duration-300 z-10" />

            {/* Profile image with subtle radial edge blending/feathering and cinematic filters */}
            <div className="absolute inset-[4px] rounded-full overflow-hidden z-20">
              <img 
                src="/profile.jpg" 
                alt="Marri Devi Priya" 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105 filter contrast-[1.03] saturate-[0.98] brightness-[0.96]"
                style={{
                  maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)'
                }}
              />
              {/* Inner shadow overlay to blend image borders into theme */}
              <div className={`absolute inset-0 rounded-full pointer-events-none transition-colors duration-300 ${
                theme === 'dark' 
                  ? 'shadow-[inset_0_0_20px_rgba(5,8,22,0.75)]' 
                  : 'shadow-[inset_0_0_20px_rgba(248,250,252,0.75)]'
              }`} />
            </div>
            
            {/* Cinematic lighting sweep reflection */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/10 to-white/0 transform -rotate-45 pointer-events-none z-30" />
          </motion.div>
        </div>

      </div>

      {/* Mouse scroll Indicator */}
      <div 
        ref={scrollRef} 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none pointer-events-none"
      >
        <span className="font-satoshi text-[10px] uppercase tracking-[0.25em] text-slate-500 dark:text-slate-500 font-bold">
          Scroll to explore
        </span>
        <button 
          onClick={handleScrollExplore}
          className="pointer-events-auto w-[24px] h-[36px] border-2 border-violetAccent/30 dark:border-violetAccent/50 rounded-full mt-1.5 flex justify-center p-[6px] relative bg-transparent hover:border-violetAccent transition-colors"
          aria-label="Explore section"
        >
          <div 
            className="w-1.5 h-1.5 rounded-full bg-cyanAccent"
            style={{
              animation: 'scrollMouse 1.8s infinite ease-in-out'
            }}
          />
        </button>
        <ChevronDown 
          size={14} 
          className="text-slate-500 mt-1 animate-bounce"
        />
      </div>

    </section>
  );
}
