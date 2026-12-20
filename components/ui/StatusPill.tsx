import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

const TONES = {
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning',
  neutral: 'bg-mist text-muted',
  confirmed: 'bg-[#E3F3EA] text-[#1F7A4D]',
  pending: 'bg-[#FFF4DB] text-[#8A5A00]',
  cancelled: 'bg-[#FDE7E8] text-[#C0262D]',
} as const;

export type PillTone = keyof typeof TONES;

/** A rounded status label, optionally with a dot. */
export function StatusPill({
  tone,
  dot,
  children,
  className,
}: {
  tone: PillTone;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12.5px] whitespace-nowrap',
        TONES[tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
