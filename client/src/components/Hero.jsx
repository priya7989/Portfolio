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
export default function Hero() {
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
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050816] px-6 lg:px-8 py-20 lg:py-0"
    >
      <style>{`
        @keyframes conicSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes orbitReact {
          0% { transform: rotate(0deg) translateX(140px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(140px) rotate(-360deg); }
        }
        @keyframes orbitPython {
          0% { transform: rotate(120deg) translateX(140px) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(140px) rotate(-480deg); }
        }
        @keyframes orbitFastAPI {
          0% { transform: rotate(240deg) translateX(140px) rotate(-240deg); }
          100% { transform: rotate(600deg) translateX(140px) rotate(-600deg); }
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
      `}</style>
      {/* R3F Particle background */}
      <ParticleField />
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none select-none -z-10" />
      {/* Floating Blobs Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-20">
        <div className="absolute top-[10%] left-[5%] w-[450px] md:w-[600px] h-[450px] md:h-[600px] rounded-full bg-violetAccent opacity-[0.06] blur-[120px] orb-1" />
        <div className="absolute bottom-[10%] right-[5%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-cyanAccent opacity-[0.05] blur-[120px] orb-2" />
        <div className="absolute top-[30%] left-[30%] w-[600px] md:w-[800px] h-[600px] md:h-[800px] rounded-full bg-violetAccent/40 opacity-[0.03] blur-[140px] orb-3" />
      </div>
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Bio Details */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Badge */}
          <div 
            ref={badgeRef} 
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] shadow-[0_0_15px_rgba(124,58,237,0.1)] backdrop-blur-xl mb-6 select-none"
          >
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="font-mono text-[10px] text-slate-300 font-semibold tracking-wider uppercase">
              ✦ Available for Opportunities
            </span>
          </div>
          {/* Name Header - Revealed with Clip Path */}
          <h1 
            ref={nameRef}
            className="font-clash text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-4 text-[#F8FAFC] select-none"
          >
            <span className="hero-word inline-block mr-4">Marri</span>
            <span className="hero-word inline-block mr-4">Devi</span>
            <span className="hero-word inline-block bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent animate-gradient-shift">
              Priya
            </span>
          </h1>
          {/* Rotating Titles */}
          <div ref={titleRef} className="h-12 mb-6 select-none font-satoshi text-base sm:text-xl font-bold text-slate-300">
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
            className="font-satoshi text-sm sm:text-base md:text-lg text-slate-400 max-w-lg mb-8 leading-relaxed"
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
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border border-white/10 hover:border-white/20 text-[#F8FAFC] font-satoshi text-xs uppercase tracking-widest font-black rounded-full hover:bg-white/5 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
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
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-violetAccent/10 border border-violetAccent/30 hover:border-violetAccent/60 text-violet-300 font-satoshi text-xs uppercase tracking-widest font-black rounded-full hover:bg-violetAccent/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <span>Hire Me</span>
            </button>
          </div>
        </div>
        {/* Right Column: Circular profile frame with spinning border & orbiting skills */}
        <div className="hidden lg:flex lg:col-span-5 justify-center items-center select-none relative h-[400px]">
          {/* Orbit Track */}
          <div className="absolute w-[280px] h-[280px] rounded-full border border-white/5 pointer-events-none" />
          {/* Profile Initials Circle */}
          <div className="relative w-[220px] h-[220px] rounded-full flex items-center justify-center overflow-hidden p-[2.5px] shadow-[0_0_40px_rgba(124,58,237,0.15)]">
            {/* Spinning Conic gradient */}
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #7C3AED, #06B6D4, #7C3AED)',
                animation: 'conicSpin 6s linear infinite'
              }}
            />
            {/* Inner Glass */}
            <div className="absolute inset-1.5 rounded-full bg-[#050816] backdrop-blur-xl flex flex-col items-center justify-center border border-white/[0.08]">
              <span className="font-clash text-5xl font-black bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent">
                MDP
              </span>
            </div>
          </div>
          {/* Orbiting Tech Pills */}
          <div 
            className="absolute px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl text-slate-300 text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ animation: 'orbitReact 10s linear infinite' }}
          >
            React
          </div>
          <div 
            className="absolute px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl text-slate-300 text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ animation: 'orbitPython 14s linear infinite' }}
          >
            Python
          </div>
          <div 
            className="absolute px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl text-slate-300 text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ animation: 'orbitFastAPI 12s linear infinite' }}
          >
            FastAPI
          </div>
        </div>
      </div>
      {/* Mouse scroll Indicator */}
      <div 
        ref={scrollRef} 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none pointer-events-none"
      >
        <span className="font-satoshi text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold">
          Scroll to explore
        </span>
        <button 
          onClick={handleScrollExplore}
          className="pointer-events-auto w-[24px] h-[36px] border-2 border-violetAccent/50 rounded-full mt-1.5 flex justify-center p-[6px] relative bg-transparent hover:border-violetAccent transition-colors"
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
          className="text-slate-500 mt-1"
          style={{
            animation: 'bounceDown 1.5s infinite ease-in-out'
          }}
        />
      </div>
    </section>
  );
}
