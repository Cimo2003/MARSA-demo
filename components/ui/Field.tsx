import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface FieldProps {
  label: ReactNode;
  /** Shown after the label, in a lighter weight, e.g. "(optional)". */
  labelNote?: ReactNode;
  /** Shown at the end of the label row, e.g. a "Forgot it?" link. */
  labelAside?: ReactNode;
  /** Help text under the input. */
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** A labelled form control: label, the control, then optional help text. */
export function Field({ label, labelNote, labelAside, hint, className, children }: FieldProps) {
  return (
    <label className={cn('flex flex-col gap-[7px] text-[14.5px] font-medium', className)}>
      <span className={cn(labelAside && 'flex items-baseline justify-between')}>
        <span>
          {label}
          {labelNote && <span className="font-normal text-muted"> {labelNote}</span>}
        </span>
        {labelAside}
      </span>
      {children}
      {hint && <span className="text-[13.5px] font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function inputStyles(invalid?: boolean) {
  return cn(
    'min-h-[50px] w-full rounded-[9px] border bg-white px-3.5 text-base font-normal text-ink',
    'focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none',
    invalid ? 'border-danger-edge' : 'border-edge',
  );
}

export type InputProps = ComponentProps<'input'> & { invalid?: boolean };

export function Input({ invalid, className, ...rest }: InputProps) {
  return <input aria-invalid={invalid || undefined} className={cn(inputStyles(invalid), className)} {...rest} />;
}

/** An input with a fixed piece of text stuck to it, e.g. "+213" before a phone number. */
export function Affix({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[9px] border border-edge bg-canvas px-3 text-base font-normal text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
