import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const TONES = {
  /** Outlined choice on a light background. */
  light: {
    base: 'rounded-[10px] text-ink transition-shadow duration-150 hover:inset-ring-[1.5px] hover:inset-ring-brand-soft',
    on: 'bg-white inset-ring-[1.5px] inset-ring-ink',
    off: 'bg-transparent inset-ring inset-ring-chip',
  },
  /** Outlined choice on navy. */
  dark: {
    base: 'transition-shadow duration-150 hover:inset-ring-[1.5px] hover:inset-ring-brand-soft',
    on: 'bg-night-raised text-white inset-ring-[1.5px] inset-ring-brand-soft',
    off: 'bg-transparent text-[#C9D2EC] inset-ring inset-ring-night-ring',
  },
  /** Filled choice on navy, no outline. */
  darkFill: {
    base: 'transition-shadow duration-150 hover:inset-ring-[1.5px] hover:inset-ring-brand-soft',
    on: 'bg-brand-soft text-navy',
    off: 'bg-transparent text-[#C9D2EC]',
  },
} as const;

type ToggleChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  pressed: boolean;
  tone?: keyof typeof TONES;
};

/** A button that stays pressed while its option is chosen. */
export function ToggleChip({ pressed, tone = 'light', className, ...rest }: ToggleChipProps) {
  const t = TONES[tone];
  return (
    <button type="button" aria-pressed={pressed} className={cn(t.base, pressed ? t.on : t.off, className)} {...rest} />
  );
}
