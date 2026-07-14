import React from 'react';

export default function AnimatedBadge({ children, className = '' }) {
  return (
    <span className={`
      bg-violetAccent/15 text-violet-300 border border-violetAccent/20 
      px-3 py-1 rounded-full text-[11px] font-medium font-satoshi
      transition-all duration-300 hover:border-violetAccent/40 hover:scale-105 hover:bg-violetAccent/25
      ${className}
    `}>
      {children}
    </span>
  );
}
