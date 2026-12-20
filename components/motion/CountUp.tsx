'use client';
import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/** Counts from 0 to `value` when scrolled into view. `format` turns the number into text (money, spaces…). */
export function CountUp({
  value,
  format = (n) => String(n),
  duration = 1,
  className,
}: {
  value: number;
  format?: (n: number) => string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const formatRef = useRef(format);
  formatRef.current = format;

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    el.textContent = formatRef.current(0);
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => {
        el.textContent = formatRef.current(Math.round(n));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  // Server and first paint show the final number, so nothing jumps without JavaScript.
  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
