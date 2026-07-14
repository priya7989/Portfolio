import React from 'react';
import { Mail } from 'lucide-react';
import { lenis } from '../../lib/lenis';

const GithubIcon = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo('#hero');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full py-12 px-6 bg-[#050816] select-none text-center flex flex-col items-center justify-center gap-6 relative z-10 border-t border-white/[0.03]">
      {/* Brand */}
      <div className="flex flex-col items-center gap-2">
        <h3 className="font-clash text-2xl font-black bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent tracking-widest">
          Marri Devi Priya
        </h3>
        <p className="font-satoshi text-xs text-slate-500 uppercase tracking-widest font-semibold">
          AI-Focused Software Developer
        </p>
      </div>

      {/* Social Links Row */}
      <div className="flex items-center gap-4 mt-2">
        <a
          href="https://github.com/priya7989"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:border-violetAccent/40 hover:shadow-glow-violet transition-all duration-300 text-white/60 hover:text-white"
          aria-label="GitHub Profile"
        >
          <GithubIcon size={18} />
        </a>
        <a
          href="https://linkedin.com/in/marridevipriya"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:border-violetAccent/40 hover:shadow-glow-violet transition-all duration-300 text-white/60 hover:text-white"
          aria-label="LinkedIn Profile"
        >
          <LinkedinIcon size={18} />
        </a>
        <a
          href="mailto:devipriyamarri@gmail.com"
          className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:border-violetAccent/40 hover:shadow-glow-violet transition-all duration-300 text-white/60 hover:text-white"
          aria-label="Email Address"
        >
          <Mail size={18} />
        </a>
      </div>

      {/* Divider */}
      <div className="w-[200px] h-[1px] bg-gradient-to-r from-transparent via-violetAccent/40 to-transparent my-2" />

      {/* Copyright & Back to top */}
      <div className="flex flex-col items-center gap-3">
        <p className="font-satoshi text-xs text-slate-600">
          © 2025 Marri Devi Priya. Crafted with precision.
        </p>
        
        <button
          onClick={handleBackToTop}
          className="font-satoshi text-[11px] text-slate-400 hover:text-violetAccent uppercase tracking-widest font-black transition-colors bg-transparent border-none outline-none mt-1"
          aria-label="Back to Top"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
