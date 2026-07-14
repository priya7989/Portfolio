import React from 'react';

export default function GlassCard({ children, className = '', hover = true, glow = true }) {
  return (
    <div className={`
      bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl rounded-2xl
      ${hover ? 'transition-all duration-300 hover:-translate-y-1' : ''}
      ${glow ? 'hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] hover:border-violet-500/30' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
}
