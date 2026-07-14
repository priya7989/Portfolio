import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { staggerContainer, fadeUp } from '../utils/animations';

export default function useScrollReveal({ amount = 0.2, once = true } = {}) {
  const ref = useRef(null);
  
  // Check if prefers-reduced-motion is active
  const prefersReduced = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;

  const isInView = useInView(ref, { once, amount: prefersReduced ? 0.05 : amount });

  // Custom variants that respect reduced motion
  const reducedItemVariants = prefersReduced 
    ? {
        hidden: { opacity: 0 },
        visible: { 
          opacity: 1, 
          transition: { duration: 0.5 } 
        }
      }
    : fadeUp;

  return {
    ref,
    isInView,
    containerVariants: staggerContainer,
    itemVariants: reducedItemVariants
  };
}
