import React from 'react';

export default function GradientText({ 
  children, 
  className = '', 
  from = 'from-violetAccent', 
  to = 'to-cyanAccent', 
  animated = true 
}) {
  return (
    <span className={`
      bg-gradient-to-r bg-clip-text text-transparent ${from} ${to}
      ${animated ? 'animate-[pulse_4s_infinite]' : ''}
      ${className}
    `}>
      {children}
    </span>
  );
}
