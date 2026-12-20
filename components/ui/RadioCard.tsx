import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface RadioCardProps {
  name: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  className?: string;
}

/** A card that works as a radio button. The real input is visually hidden but focusable. */
export function RadioCard({ name, checked, onChange, children, className }: RadioCardProps) {
  return (
    <label
      className={cn(
        'relative flex cursor-pointer items-center gap-4 rounded-xl border bg-white px-5 py-[18px]',
        'transition-[border-color,box-shadow] duration-150 hover:border-brand has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand',
        checked ? 'border-brand ring-3 ring-brand/14' : 'border-edge',
        className,
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          'grid size-5 flex-none place-items-center rounded-full border-2',
          checked ? 'border-brand' : 'border-dash',
        )}
      >
        <span className={cn('size-2.5 rounded-full', checked && 'bg-brand')} />
      </span>
      {children}
    </label>
  );
}
