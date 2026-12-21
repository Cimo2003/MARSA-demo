'use client';
import { useId, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import { LOCKUP_AR_BOX, LOCKUP_BOX, MARK_BOX } from './geometry';
import { MARSA_PARTS } from './marsa-logo-parts';
import './marsa-logo-motion.css';

type Variant = 'lockup' | 'symbol' | 'mark';
type Motion = 'intro' | 'loop' | 'hover' | 'static';

interface MarsaLogoProps {
  /** lockup = sails + MARSA (مرسى in Arabic); symbol = sails + dot on the square icon canvas; mark = the same, cropped tight. */
  variant?: Variant;
  locale?: 'en' | 'fr' | 'ar';
  /** intro plays once when it mounts; loop = the assistant is working; hover = one bob on hover; static = still. */
  motion?: Motion;
  /** dark = white sails, for navy backgrounds. */
  tone?: 'light' | 'dark';
  /** For marks under ~40 px tall: a thicker, stronger ripple so the loop still reads. */
  small?: boolean;
  /** Lockups: no padding around it, the same box as the header logo (Logo). */
  tight?: boolean;
  /** Slows down (>1) or speeds up (<1) every timing. */
  timeScale?: number;
  /** Hide it from screen readers when the text beside it already says what is happening. */
  decorative?: boolean;
  className?: string;
}

/**
 * The MARSA logo with its "Arrival" motion (see marsa-logo-motion.css).
 * Remount it (change its `key`) to replay the intro.
 */
export function MarsaLogo({
  variant = 'lockup',
  locale = 'en',
  motion = 'static',
  tone = 'light',
  small,
  tight,
  timeScale = 1,
  decorative,
  className,
}: MarsaLogoProps) {
  // React's ids contain characters that are not safe inside url(#…).
  const uid = 'mx' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const key = variant === 'lockup' ? (locale === 'ar' ? 'ar' : 'en') : 'symbol';
  const p = MARSA_PARTS[key];
  const box = variant === 'mark' ? MARK_BOX : !tight ? p.viewBox : key === 'ar' ? LOCKUP_AR_BOX : LOCKUP_BOX;
  const [x, y, w, h] = box;
  const [cx, cy, r] = p.dot;
  const arabicBottom = 'arabicBottom' in p ? p.arabicBottom : null;
  const a11y = decorative
    ? ({ 'aria-hidden': true } as const)
    : ({ role: 'img', 'aria-label': locale === 'ar' ? 'مرسى' : 'MARSA' } as const);

  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      className={cn('mx', `mx-${motion}`, tone === 'dark' && 'mx-dark', small && 'mx-sm', className)}
      style={{ '--mx-t': timeScale } as CSSProperties}
      {...a11y}
    >
      <defs>
        {/* The waterline: sails and letters rise from behind it. */}
        <clipPath id={`${uid}-w`}>
          <rect x={x} y={y} width={w} height={p.baseline - y + 1.5} />
        </clipPath>
        {arabicBottom != null && (
          <clipPath id={`${uid}-a`}>
            <rect x={x} y={y} width={w} height={arabicBottom - y + 2} />
          </clipPath>
        )}
      </defs>
      <circle className="mx-rip" cx={cx} cy={cy} r={r} />
      <g clipPath={`url(#${uid}-w)`}>
        <path className="mx-ink mx-s1" d={p.s1} />
        <path className="mx-ink mx-s2" d={p.s2} />
      </g>
      <circle className="mx-dotc" cx={cx} cy={cy} r={r} />
      {p.letters.length > 0 && (
        <g clipPath={`url(#${uid}-w)`}>
          {p.letters.map((d, i) => (
            <path key={i} className="mx-ink mx-l" style={{ '--i': i } as CSSProperties} d={d} />
          ))}
        </g>
      )}
      {p.arabic && arabicBottom != null && (
        <g clipPath={`url(#${uid}-a)`}>
          <path className="mx-ink mx-ar" d={p.arabic} />
        </g>
      )}
    </svg>
  );
}
