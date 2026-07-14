import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';
import AnimatedBadge from '../ui/AnimatedBadge';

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

export default function Projects() {
  const { ref, isInView, containerVariants, itemVariants } = useScrollReveal({ amount: 0.1, once: true });

  // Map each project ID to a specific gradient styling matching specs
  const getGradientClass = (id) => {
    switch (id) {
      case 1:
        return 'from-violetAccent to-blue-800';
      case 2:
        return 'from-cyanAccent to-teal-800';
      case 3:
        return 'from-violetAccent to-pink-800';
      case 4:
        return 'from-cyanAccent to-yellow-600';
      case 5:
        return 'from-violetAccent to-cyanAccent';
      default:
        return 'from-violetAccent to-cyanAccent';
    }
  };

  return (
    <section 
      id="projects" 
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#050816] relative z-10 border-t border-slate-900/[0.03] dark:border-white/[0.03] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          number="03 — PROJECTS" 
          title="Featured Work" 
          isInView={isInView}
        />

        {/* Bento Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-12 gap-8 mt-12"
        >
          {projects.map((project, idx) => {
            // Asymmetric layout logic: Row 1 = 60/40 (7/5), Row 2 = 40/60 (5/7), Row 3 = 100 (12)
            let gridColSpan = 'col-span-12';
            if (idx === 0) gridColSpan = 'lg:col-span-7 col-span-12';
            else if (idx === 1) gridColSpan = 'lg:col-span-5 col-span-12';
            else if (idx === 2) gridColSpan = 'lg:col-span-5 col-span-12';
            else if (idx === 3) gridColSpan = 'lg:col-span-7 col-span-12';
            else if (idx === 4) gridColSpan = 'lg:col-span-12 col-span-12';

            return (
              <motion.div 
                key={project.id} 
                variants={itemVariants}
                className={gridColSpan}
              >
                <TiltCard maxTilt={8} scale={1.02} className="h-full">
                  <div className="group h-full flex flex-col justify-between overflow-hidden bg-slate-900/[0.02] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] backdrop-blur-xl rounded-2xl hover:border-violet-500/30 dark:hover:border-violet-500/30 hover:shadow-[0_0_20px_rgba(124,58,237,0.08)] dark:hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] transition-all duration-300 relative text-left">
                    
                    {/* Animated gradient mesh placeholder */}
                    <div className={`w-full relative overflow-hidden select-none ${idx === 4 ? 'h-56 sm:h-64 md:h-72' : 'h-48 sm:h-56'}`}>
                      <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(project.id)} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />
                      {/* Subtly moving background elements inside the thumbnail */}
                      <div className="absolute top-[10%] left-[20%] w-32 h-32 rounded-full bg-white/5 blur-2xl group-hover:translate-x-12 transition-transform duration-1000" />
                      <div className="absolute bottom-[10%] right-[20%] w-24 h-24 rounded-full bg-black/20 blur-xl group-hover:-translate-x-12 transition-transform duration-1000" />
                      
                      {/* Floating Indicator */}
                      <div className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-full bg-black/40 border border-white/10 text-white/80 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105">
                        <ArrowUpRight size={16} />
                      </div>
                    </div>

                    {/* Card content details */}
                    <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between gap-6">
                      <div>
                        {/* Upper info */}
                        <div className="flex justify-between items-center mb-3 select-none">
                          <span className="font-mono text-xs text-slate-500 font-bold group-hover:hidden transition-all">
                            {project.number}
                          </span>
                          <span className="font-mono text-xs text-violetAccent font-black hidden group-hover:inline-block transition-all">
                            View Project →
                          </span>
                        </div>

                        {/* Name & description */}
                        <h3 className="font-clash text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-wide mb-2">
                          {project.name}
                        </h3>
                        <p className="font-satoshi text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-2xl line-clamp-2">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        {/* Tech list */}
                        <div className="flex flex-wrap gap-2 mb-6 select-none">
                          {project.tech.map((tag) => (
                            <AnimatedBadge key={tag}>{tag}</AnimatedBadge>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between border-t border-slate-900/[0.06] dark:border-white/[0.06] pt-4 select-none">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View project on GitHub"
                            className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors flex items-center gap-1.5"
                          >
                            <GithubIcon size={12} />
                            GitHub
                          </a>

                          <button
                            disabled
                            aria-label="Live demo coming soon"
                            className="opacity-40 cursor-not-allowed border border-slate-900/[0.08] dark:border-white/[0.08] text-slate-400 dark:text-slate-500 text-[11px] px-3.5 py-1.5 rounded-full font-medium flex items-center gap-1.5 bg-slate-900/[0.01] dark:bg-white/[0.02]"
                          >
                            <ExternalLink size={12} />
                            Coming Soon
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
