import React from 'react';
import { motion } from 'framer-motion';
import { experiences } from '../../data/experience';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import AnimatedBadge from '../ui/AnimatedBadge';

export default function Experience() {
  const { ref, isInView, containerVariants, itemVariants } = useScrollReveal({ amount: 0.15, once: true });

  return (
    <section 
      id="experience" 
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#050816] relative z-10 border-t border-slate-900/[0.03] dark:border-white/[0.03] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          number="04 — EXPERIENCE" 
          title="Where I've Worked" 
          isInView={isInView}
        />

        {/* Experience container */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-16 flex flex-col gap-12"
        >
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative border-l border-slate-900/5 dark:border-white/5 lg:border-none pl-6 lg:pl-0"
            >
              {/* Timeline indicator node (desktop only) */}
              <div className="absolute left-[-5px] lg:left-[33%] top-6 w-2.5 h-2.5 rounded-full bg-violetAccent shadow-[0_0_12px_#7C3AED] z-20 pointer-events-none" />

              {/* Left Column: Company & Duration info */}
              <div className="lg:col-span-4 text-left flex items-start gap-4">
                {/* Logo Initial circle */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] flex items-center justify-center font-clash text-base font-bold text-[#F8FAFC] shadow-md select-none shrink-0 animate-pulse">
                  {exp.initials || 'IS'}
                </div>

                <div className="flex flex-col">
                  <h3 className="font-clash text-lg font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug">
                    {exp.company}
                  </h3>
                  <span className="font-satoshi text-sm text-slate-700 dark:text-slate-300 mt-1 font-semibold">
                    {exp.role}
                  </span>
                  
                  {/* Info Badge & Duration */}
                  <div className="flex items-center gap-2.5 mt-2.5">
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-violetAccent/10 text-violet-600 dark:text-violet-400 border border-violetAccent/20 font-bold uppercase tracking-wider">
                      {exp.type}
                    </span>
                    <span className="font-satoshi text-xs text-slate-500 font-bold">
                      {exp.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Desktop gap separator spacing column */}
              <div className="hidden lg:block lg:col-span-1 h-full" />

              {/* Right Column: Achievements list details */}
              <div className="lg:col-span-7 text-left">
                <p className="font-satoshi text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="flex flex-col gap-3.5">
                  {exp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-3">
                      <span className="text-violetAccent font-bold mt-0.5 select-none font-mono">→</span>
                      <p className="font-satoshi text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {ach}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
