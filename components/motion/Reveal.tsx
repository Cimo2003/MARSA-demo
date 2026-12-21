'use client';
import type { CSSProperties, ReactNode } from 'react';
import { m, type HTMLMotionProps } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children' | 'initial' | 'animate' | 'whileInView'> {
  children?: ReactNode;
  /** Seconds to wait once it scrolls into view. Use index * 0.08 for a stagger. */
  delay?: number;
  /** Starting offset in px. Negative slides down into place. */
  y?: number;
  /** Fade in without moving. */
  fade?: boolean;
  /** Animate on page load instead of on scroll. */
  immediate?: boolean;
  as?: 'div' | 'li' | 'section' | 'p' | 'span';
}

/** Fades and lifts its content into place the first time it is seen. */
export function Reveal({ children, delay = 0, y = 24, fade, immediate, as = 'div', ...rest }: RevealProps) {
  const Tag = m[as] as typeof m.div;
  const from = { opacity: 0, y: fade ? 0 : y };
  const to = { opacity: 1, y: 0 };
  const transition = { duration: 0.45, delay: Math.min(delay, 0.15), ease: EASE };
  return (
    <Tag
      initial={from}
      {...(immediate ? { animate: to } : { whileInView: to, viewport: { once: true, margin: '0px 0px -4% 0px' } })}
      transition={transition}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * A bar that grows from its start edge when seen. `axis="x"` grows sideways
 * (the start edge follows the page direction), "y" grows upward.
 */
export function Grow({
  axis = 'x',
  delay = 0,
  duration = 0.6,
  className,
  style,
}: {
  axis?: 'x' | 'y';
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const isX = axis === 'x';
  return (
    <m.span
      initial={isX ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={isX ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration, delay: Math.min(delay, 0.4), ease: EASE }}
      className={className}
      style={{ ...style, transformOrigin: isX ? 'var(--grow-origin, left)' : 'bottom' }}
    />
  );
}
