import React from 'react';
import Tilt from 'react-parallax-tilt';

export default function TiltCard({ children, className = '', maxTilt = 8, scale = 1.02 }) {
  return (
    <Tilt
      tiltMaxAngleX={maxTilt}
      tiltMaxAngleY={maxTilt}
      perspective={1000}
      scale={scale}
      transitionSpeed={800}
      className={className}
    >
      {children}
    </Tilt>
  );
}
