import { useEffect, useState, useRef } from 'react';

/**
 * Custom hook for triggering scroll-based animations using Intersection Observer.
 * @param {Object} options IntersectionObserver configuration options.
 * @returns {Array} [Ref object, boolean representing visibility status]
 */
export default function useScrollAnimation(options = { threshold: 0.1, triggerOnce: true }) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (options.triggerOnce && ref.current) {
          observer.unobserve(ref.current);
        }
      } else if (!options.triggerOnce) {
        setIsIntersecting(false);
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef && !options.triggerOnce) {
        observer.unobserve(currentRef);
      }
    };
  }, [options.threshold, options.triggerOnce]);

  return [ref, isIntersecting];
}
