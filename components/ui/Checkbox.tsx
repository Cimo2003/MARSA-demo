import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CheckboxProps {
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  className?: string;
}

export function Checkbox({ name, checked, onChange, children, className }: CheckboxProps) {
  return (
    <label className={cn('flex cursor-pointer items-start gap-3 text-[15px] text-slate', className)}>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-5 flex-none accent-brand"
      />
      <span>{children}</span>
    </label>
  );
}
