import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles() {
  const pointsRef = useRef();
  const count = 2000;

  // Pre-generate positions and mixed violet/cyan colors
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const colorViolet = new THREE.Color('#7C3AED');
    const colorCyan = new THREE.Color('#06B6D4');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12; // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8; // z

      const mixedColor = i % 2 === 0 ? colorViolet : colorCyan;
      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }
    return [pos, cols];
  }, []);

  // Frame animate loop (limited updates/throttled conceptually via requestAnimationFrame)
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const points = pointsRef.current;
    if (!points) return;

    const positionsArray = points.geometry.attributes.position.array;
    // Map mouse pointer coordinates
    const mouseX = state.pointer.x * 5;
    const mouseY = state.pointer.y * 5;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      
      // Vertical drift falling
      positionsArray[idx + 1] -= 0.004;
      if (positionsArray[idx + 1] < -6) {
        positionsArray[idx + 1] = 6;
      }

      // Horizontal sine waves
      positionsArray[idx] += Math.sin(time * 0.5 + i) * 0.0015;

      // Mouse repel check
      const dx = positionsArray[idx] - mouseX;
      const dy = positionsArray[idx + 1] - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 1.6) {
        const force = (1.6 - dist) * 0.015;
        positionsArray[idx] += (dx / dist) * force;
        positionsArray[idx + 1] += (dy / dist) * force;
      }
    }
    points.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={0.45}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleField() {
  return (
    <div className="absolute inset-0 -z-10 bg-transparent pointer-events-none select-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 70 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
