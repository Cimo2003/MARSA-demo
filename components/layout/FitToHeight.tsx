'use client';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Fills the space it is given and shrinks its content, when it is taller, so it fits
 * without scrolling. Only from `minWidth` up: on phones the content keeps its size and scrolls.
 */
export function FitToHeight({
  children,
  className,
  minWidth = 768,
}: {
  children: ReactNode;
  className?: string;
  minWidth?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const outer = box.current;
    const inner = content.current;
    if (!outer || !inner) return;
    const media = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => {
      // offsetHeight ignores transforms, so this is the content's natural height.
      const natural = inner.offsetHeight;
      const next = media.matches && natural > 0 ? Math.min(1, outer.clientHeight / natural) : 1;
      setScale((s) => (Math.abs(s - next) < 0.005 ? s : next));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(outer);
    ro.observe(inner);
    media.addEventListener('change', update);
    return () => {
      ro.disconnect();
      media.removeEventListener('change', update);
    };
  }, [minWidth]);

  return (
    <div ref={box} className={cn('relative min-h-0 md:overflow-hidden', className)}>
      <div
        ref={content}
        style={scale < 1 ? { transform: `scale(${scale})`, transformOrigin: 'top center' } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
