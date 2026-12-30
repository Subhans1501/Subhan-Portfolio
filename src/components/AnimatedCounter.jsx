import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * Smooth numeric count-up animation for KPI stats (e.g. "62+", "14", "2").
 * Falls back cleanly if value has no leading digits or user prefers reduced motion.
 */
export default function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(target === null ? String(value) : `0${suffix}`);

  useEffect(() => {
    if (target === null) return;
    if (!inView) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      const id = requestAnimationFrame(() => setDisplay(`${target}${suffix}`));
      return () => cancelAnimationFrame(id);
    }

    const duration = 700;
    const start = performance.now();
    let rafId;

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, suffix]);

  return <span ref={ref}>{target === null ? value : display}</span>;
}
