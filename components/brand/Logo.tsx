'use client';
import type { CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import { MARSA_MARK_PATH } from '@/components/icons/paths';
import { useLang } from '@/lib/lang-context';
import { LOCKUP_AR_BOX, LOCKUP_BOX } from './geometry';
import { MARSA_PARTS } from './marsa-logo-parts';
import './marsa-logo-motion.css';

type Tone = 'light' | 'dark';

const COLORS: Record<Tone, { mark: string; dot: string }> = {
  light: { mark: '#0B1533', dot: '#2F5BFF' },
  dark: { mark: '#FFFFFF', dot: '#6F8BFF' },
};

/**
 * The MARSA mark (two sails and a dot). `tone="dark"` is for navy backgrounds.
 * The dot bobs once when the mark, or a link around it, is hovered or focused (marsa-logo-motion.css).
 */
export function LogoMark({
  tone = 'light',
  width = 40,
  className,
}: {
  tone?: Tone;
  width?: number;
  className?: string;
}) {
  const c = COLORS[tone];
  return (
    <svg
      viewBox="18 64 220 122"
      width={width}
      height={Math.round((width * 122) / 220)}
      aria-hidden="true"
      className={cn('mx mx-hover', className)}
      style={{ '--mx-ink': c.mark, '--mx-dot': c.dot } as CSSProperties}
    >
      <path className="mx-ink" d={MARSA_MARK_PATH} />
      <circle className="mx-dotc" cx="219.7" cy="167.93" r="15.8" />
    </svg>
  );
}

/**
 * The brand lockup: mark + "MARSA" (mark + مرسى on Arabic pages), drawn from the same shapes as
 * the animated logo, so the first-visit intro can fly onto it and land exactly (lib/intro.ts).
 * `height` is the Latin lockup's height in px; the Arabic one keeps the same mark size and is
 * taller because of the word's descender. The dot bobs once on hover, like LogoMark.
 * `introTarget` marks the header logo the intro lands on.
 */
export function Logo({
  tone = 'light',
  height = 20,
  introTarget,
  className,
}: {
  tone?: Tone;
  height?: number;
  introTarget?: boolean;
  className?: string;
}) {
  const ar = useLang() === 'ar';
  const c = COLORS[tone];
  const [x, y, w, h] = ar ? LOCKUP_AR_BOX : LOCKUP_BOX;
  const unit = height / LOCKUP_BOX[3];
  const p = MARSA_PARTS[ar ? 'ar' : 'en'];
  const [cx, cy, r] = p.dot;
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      height={Math.round(h * unit * 10) / 10}
      width={Math.round(w * unit * 10) / 10}
      role="img"
      aria-label={ar ? 'مرسى' : 'MARSA'}
      className={cn('mx mx-hover flex-none', className)}
      style={{ '--mx-ink': c.mark, '--mx-dot': c.dot } as CSSProperties}
      data-intro-target={introTarget ? '' : undefined}
    >
      <path className="mx-ink" d={p.s1} />
      <path className="mx-ink" d={p.s2} />
      <circle className="mx-dotc" cx={cx} cy={cy} r={r} />
      {p.letters.map((d, i) => (
        <path key={i} className="mx-ink" d={d} />
      ))}
      {p.arabic && <path className="mx-ink" d={p.arabic} />}
    </svg>
  );
}
