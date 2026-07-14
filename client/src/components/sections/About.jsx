import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check } from 'lucide-react';
import { themeClasses } from '../../utils/theme';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

function StatCounter({ target, label, suffix = '+' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!inView) return;
    
    let start = 0;
    const duration = 1200; // 1.2 seconds duration
    const steps = 60;
    const increment = target / steps;
    const stepTime = duration / steps;
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="flex flex-col border-l border-slate-900/10 dark:border-white/10 pl-5">
      <span className="font-clash text-2xl md:text-3xl font-bold bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent leading-none select-none">
        {count}{suffix}
      </span>
      <span className="font-satoshi text-[9px] md:text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-2 select-none font-semibold">
        {label}
      </span>
    </div>
  );
}

export default function About() {
  const { ref, isInView, containerVariants, itemVariants } = useScrollReveal({ amount: 0.15, once: true });
  const [codeText, setCodeText] = useState('');
  
  const codeString = `{
  "developer": "Marri Devi Priya",
  "role": "AI-Focused Software Developer",
  "focus": [
    "AI Automation",
    "Workflow Orchestration",
    "Full-Stack Systems"
  ],
  "engine": "FastAPI + React",
  "mission": "Solving complex engineering challenges"
}`;

  useEffect(() => {
    if (!isInView) return;
    let idx = 0;
    const timer = setInterval(() => {
      setCodeText(codeString.slice(0, idx + 1));
      idx++;
      if (idx >= codeString.length) {
        clearInterval(timer);
      }
    }, 15);
    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section 
      id="about" 
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#050816] relative z-10 border-t border-slate-900/[0.03] dark:border-white/[0.03] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          number="01 — ABOUT ME" 
          title="Building the future, one line at a time." 
          subtitle="Crafting intelligent systems and scalable digital experiences."
          isInView={isInView}
        />

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-12"
        >
          {/* Left Column: Bio */}
          <motion.div variants={itemVariants} className="lg:col-span-7 flex flex-col gap-6 text-left max-w-3xl">
            {/* High contrast premium lead paragraph */}
            <p className="font-satoshi text-slate-800 dark:text-slate-200 text-base sm:text-lg md:text-xl font-medium leading-relaxed">
              I am <span className="text-slate-950 dark:text-white font-bold bg-gradient-to-r from-violetAccent to-cyanAccent bg-clip-text text-transparent">Marri Devi Priya</span>, a software engineer with a deep-seated passion for designing AI-driven automation systems, building intelligent agents, and developing scalable multi-step pipelines.
            </p>
            <p className="font-satoshi text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              My engineering expertise spans the entire development stack—from building high-performance, robust backend APIs with FastAPI to constructing sleek, responsive React user interfaces. I love solving complex, real-world business challenges with modular and maintainable code architectures.
            </p>
            <p className="font-satoshi text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Constantly pushing the boundaries of technology, I focus on system reliability, fast APIs, and clean engineering. My goal is to build intelligent platforms that make processes effortless and scalable.
            </p>

            {/* What I Bring */}
            <div className="mt-6 pt-4 border-t border-slate-900/5 dark:border-white/5">
              <h3 className="font-clash text-slate-900 dark:text-[#F8FAFC] text-lg font-bold mb-4">What I bring:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "AI & Automation Systems",
                  "Full Stack Development",
                  "Scalable Backend Architecture",
                  "Workflow Orchestration"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-violetAccent/10 border border-violetAccent/20 flex items-center justify-center">
                      <Check className="text-violetAccent w-3 h-3" />
                    </div>
                    <span className="font-satoshi text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Code Snippet Card & Stats */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-8 w-full">
            <GlassCard className="p-6 md:p-8 border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.04] select-none text-left relative overflow-hidden" hover={false} glow={true}>
              {/* Card Header Panel */}
              <div className="flex items-center mb-4 pb-3 border-b border-slate-900/[0.06] dark:border-white/[0.06]">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                <span className="text-[10px] text-slate-500 font-mono ml-2 font-semibold">sys_context.json</span>
              </div>
              <pre className="font-mono text-xs text-[#06B6D4] leading-relaxed overflow-x-auto min-h-[180px]">
                <code>
                  {codeText.split('\n').map((line, idx) => {
                    let coloredLine = line;
                    if (line.includes('"developer"')) {
                      coloredLine = line.replace('"developer"', '<span class="text-[#7C3AED]">"developer"</span>');
                    } else if (line.includes('"role"')) {
                      coloredLine = line.replace('"role"', '<span class="text-[#7C3AED]">"role"</span>');
                    } else if (line.includes('"focus"')) {
                      coloredLine = line.replace('"focus"', '<span class="text-emerald-400">"focus"</span>');
                    } else if (line.includes('"engine"')) {
                      coloredLine = line.replace('"engine"', '<span class="text-[#06B6D4]">"engine"</span>');
                    } else if (line.includes('"mission"')) {
                      coloredLine = line.replace('"mission"', '<span class="text-[#CA8A04]">"mission"</span>');
                    }
                    return (
                      <span 
                        key={idx} 
                        className="block"
                        dangerouslySetInnerHTML={{ __html: coloredLine }}
                      />
                    );
                  })}
                </code>
              </pre>
            </GlassCard>

            {/* Stat Counters */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-2">
              <StatCounter target={2} label="Years Coding" />
              <StatCounter target={10} label="Projects Built" />
              <StatCounter target={4} label="Tech Mastered" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
