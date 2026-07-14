import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Database, Brain, Code2 } from 'lucide-react';
import { skillGroups } from '../../data/skills';
import { themeClasses } from '../../utils/theme';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const iconMap = {
  Layers: Layers,
  Code2: Layers, // Fallback mapping Code2 to Layers to match spec
  Server: Server,
  Database: Database,
  Brain: Brain
};

export default function Skills() {
  const { ref, isInView, containerVariants, itemVariants } = useScrollReveal({ amount: 0.1, once: true });

  return (
    <section 
      id="skills" 
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#050816] relative z-10 border-t border-slate-900/[0.03] dark:border-white/[0.03] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          number="02 — SKILLS" 
          title="Technical Arsenal" 
          isInView={isInView}
        />

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
        >
          {skillGroups.map((group, gIdx) => {
            const Icon = iconMap[group.iconName] || Layers;
            return (
              <motion.div key={gIdx} variants={itemVariants}>
                <GlassCard className="p-6 md:p-8 border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.04] text-left" hover={true} glow={true}>
                  <div className="flex items-center gap-3.5 mb-8 select-none">
                    <div className="w-10 h-10 rounded-xl bg-violetAccent/10 border border-violetAccent/20 flex items-center justify-center text-violetAccent">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-clash text-lg font-bold text-slate-900 dark:text-[#F8FAFC] tracking-wide">
                      {group.category}
                    </h3>
                  </div>

                  {/* Skill Progress Tracks */}
                  <div className="flex flex-col gap-5">
                    {group.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex flex-col font-satoshi">
                        <div className="flex justify-between items-center mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                          <span>{skill.name}</span>
                          <span className="text-cyanAccent font-mono">{skill.level}%</span>
                        </div>

                        {/* Progress Bar Container */}
                        <div className="w-full h-[6px] bg-slate-900/10 dark:bg-white/10 rounded-full overflow-hidden border border-slate-900/5 dark:border-white/5 relative">
                          <motion.div
                            className="h-full bg-gradient-to-r from-violetAccent to-cyanAccent rounded-full absolute left-0 top-0"
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ 
                              type: 'spring',
                              stiffness: 100,
                              damping: 15,
                              delay: sIdx * 0.06 + 0.1 
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
