import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeUp } from '../../utils/animations';

export default function SectionHeading({ number, title, subtitle, isInView = true }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="text-left mb-16 select-none"
    >
      {/* Label */}
      <motion.span 
        variants={fadeUp}
        className="font-mono text-sm sm:text-base text-violetAccent tracking-[0.25em] font-black block mb-4 uppercase"
      >
        {number}
      </motion.span>

      {/* Title */}
      <motion.h2 
        variants={fadeUp}
        className="font-clash text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-slate-800 to-slate-600 dark:from-white dark:via-slate-200 dark:to-slate-400 tracking-tight leading-none relative inline-block pb-3 after:content-[''] after:block after:w-24 after:h-[3px] after:bg-gradient-to-r after:from-violetAccent after:to-cyanAccent after:rounded after:mt-5 after:shadow-[0_0_15px_#7C3AED]"
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p 
          variants={fadeUp}
          className="font-satoshi text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] max-w-2xl mt-6 leading-relaxed font-medium"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
