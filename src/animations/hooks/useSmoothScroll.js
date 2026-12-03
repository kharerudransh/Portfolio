// Lenis smooth-scroll hook driven by gsap.ticker and synchronized with ScrollTrigger.
// Disabled automatically when prefers-reduced-motion is enabled; returns scrollTo helper.
import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../gsapSetup';
import { animConfig } from '../config';

export default function useSmoothScroll(reducedMotion) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return undefined;
    }

    const lenis = new Lenis({
      duration: animConfig.lenis.duration,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [reducedMotion]);

  const scrollTo = useCallback(
    (target) => {
      if (target === null || target === undefined) return;
      if (!reducedMotion && lenisRef.current) {
        lenisRef.current.scrollTo(target);
        return;
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
        return;
      }
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      el?.scrollIntoView({ behavior: 'auto' });
    },
    [reducedMotion]
  );

  return { lenisRef, scrollTo };
}
