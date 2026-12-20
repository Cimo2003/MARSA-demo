// Layout pieces shared by the landing page sections.
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/motion/Reveal';
import type { Copy } from '@/lib/i18n';
import type { landingCopy } from '@/content/landing';

export type LandingCopy = Copy<typeof landingCopy>;

/** The 1240px column with hairline borders on both sides. `grid` makes it a 12-column grid on wide screens. */
export function Container({
  tone = 'light',
  grid,
  className,
  children,
}: {
  tone?: 'light' | 'dark';
  grid?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'mx-auto max-w-[1240px] sm:border-x',
        tone === 'light' ? 'border-line' : 'border-night-line',
        grid && 'grid md:grid-cols-12',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** 12-column grid on wide screens, one column below 960px. */
export const GRID = 'grid md:grid-cols-12';

/**
 * Borders between grid cells: a line at the start on wide screens,
 * a line on top once the cells stack.
 */
export const CELL_DIVIDER = 'border-t border-line md:border-t-0 md:border-s';
export const CELL_DIVIDER_DARK = 'md:border-s md:border-night-line';

/** Section title (h2). */
export function SectionTitle({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className={cn(
        'text-[clamp(32px,3.6vw,52px)] leading-[1.05] font-semibold tracking-[-0.034em] text-balance',
        className,
      )}
    >
      <Reveal as="span" className="block">
        {children}
      </Reveal>
    </h2>
  );
}

export function Lede({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Reveal as="p" delay={0.1} className={cn('max-w-[33em] text-lg text-muted', className)}>
      {children}
    </Reveal>
  );
}

/** Section header row: title and intro on the left, a dotted cell on the right. */
export function SectionIntro({
  id,
  title,
  lede,
  wide = false,
}: {
  id: string;
  title: ReactNode;
  lede: ReactNode;
  /** 8 columns of text instead of 7. */
  wide?: boolean;
}) {
  return (
    <div className={cn(GRID, 'border-b border-line')}>
      <div
        className={cn(
          'px-[clamp(20px,3.4vw,48px)] pt-[clamp(64px,8vw,112px)] pb-[clamp(32px,4vw,48px)]',
          wide ? 'md:col-span-8 md:pt-[clamp(72px,9vw,120px)]' : 'md:col-span-7',
        )}
      >
        <SectionTitle id={id}>{title}</SectionTitle>
        <Lede className="mt-4">{lede}</Lede>
      </div>
      <div className={cn('hidden border-s border-line bg-dots md:block', wide ? 'md:col-span-4' : 'md:col-span-5')} />
    </div>
  );
}

/** A small heading + text pair used inside feature cells. */
export function CellHeading({ title, text }: { title: ReactNode; text: ReactNode }) {
  return (
    <div>
      <h3 className="text-[21px] font-medium">{title}</h3>
      <p className="mt-1.5 text-[15.5px] text-muted">{text}</p>
    </div>
  );
}
