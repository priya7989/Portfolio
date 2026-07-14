import Lenis from 'lenis';
import { gsap } from './gsap';

let lenisInstance = null;

if (typeof window !== 'undefined') {
  lenisInstance = new Lenis({
    duration: 1.4,
    // Exponential easing: 1 - 2^(-10t)
    easing: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
    lerp: 0.08,
    smoothWheel: true,
    syncTouch: false
  });

  // Hook into GSAP requestAnimationFrame ticker loop
  gsap.ticker.add((time) => {
    lenisInstance.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

export const lenis = lenisInstance;
export default lenis;
