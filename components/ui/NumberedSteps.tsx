import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface NumberedStep {
  title: ReactNode;
  text?: ReactNode;
}

const TONES = {
  light: { line: 'border-line', number: 'text-brand', text: 'text-muted' },
  dark: { line: 'border-night-edge', number: 'text-brand-soft', text: 'text-night-muted' },
  night: { line: 'border-night-line', number: 'text-brand-soft', text: 'text-night-muted' },
} as const;

/** A 1-2-3 list with a line between items. */
export function NumberedSteps({
  steps,
  tone = 'light',
  className,
  itemClassName,
}: {
  steps: readonly NumberedStep[];
  tone?: keyof typeof TONES;
  className?: string;
  itemClassName?: string;
}) {
  const t = TONES[tone];
  return (
    <ol className={cn('flex flex-col', t.line, className)}>
      {steps.map((s, i) => (
        <li key={i} className={cn('flex gap-4 py-[18px]', i < steps.length - 1 && 'border-b', t.line, itemClassName)}>
          <span className={cn('font-medium', t.number)}>{i + 1}</span>
          <span>
            <span className={cn(s.text !== undefined && 'block font-medium')}>{s.title}</span>
            {s.text !== undefined && <span className={cn('text-[15px]', t.text)}>{s.text}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
