import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../../data/certifications';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

export default function Certifications() {
  const { ref, isInView, containerVariants, itemVariants } = useScrollReveal({ amount: 0.1, once: true });

  return (
    <section 
      id="certifications" 
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#050816] relative z-10 border-t border-slate-900/[0.03] dark:border-white/[0.03] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          number="05 — CERTIFICATIONS" 
          title="Credentials" 
          isInView={isInView}
        />

        {/* Grid of credentials */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {certifications.map((cert, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <GlassCard className="p-6 flex flex-col justify-between items-start h-full border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.04]" hover={true} glow={true}>
                <div className="w-full">
                  
                  {/* Issuer Initial Badge */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] flex items-center justify-center font-clash text-sm font-bold text-[#F8FAFC] mb-6 shadow-md select-none">
                    {cert.initials}
                  </div>

                  {/* Cert Name */}
                  <h3 className="font-satoshi text-base sm:text-lg font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug mb-2 text-left">
                    {cert.name}
                  </h3>

                  {/* Issuer */}
                  <p className="font-satoshi text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 text-left select-none">
                    {cert.issuer}
                  </p>

                </div>

                {/* Status Badge */}
                <div className={`font-satoshi text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full select-none ${
                  cert.status === 'Completed'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                    : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 animate-pulse'
                }`}>
                  {cert.status === 'Completed' ? '✓ Certified' : '⟳ In Progress'}
                </div>

              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
