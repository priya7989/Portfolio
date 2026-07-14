import React from 'react';
import useMagneticEffect from '../../hooks/useMagneticEffect';

export default function MagneticButton({ 
  children, 
  className = '', 
  onClick, 
  ...props 
}) {
  const ref = useMagneticEffect(8);

  return (
    <div ref={ref} className="inline-block">
      <button className={className} onClick={onClick} {...props}>
        {children}
      </button>
    </div>
  );
}
