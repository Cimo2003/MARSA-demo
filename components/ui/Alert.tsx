import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

const TONES = {
  error: 'bg-danger-bg text-danger',
  info: 'bg-mist text-slate',
} as const;

/** An inline message. Errors are announced right away, info politely. */
export function Alert({
  tone = 'error',
  className,
  children,
}: {
  tone?: keyof typeof TONES;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('rounded-[10px] px-3.5 py-3 text-[15px]', TONES[tone], className)}
    >
      {children}
    </div>
  );
}
