'use client';
import { useState } from 'react';
import { cn } from '@/lib/cn';
import { Input, type InputProps } from './Field';

interface PasswordInputProps extends Omit<InputProps, 'type'> {
  showLabel: string;
  hideLabel: string;
}

/** A password input with a Show / Hide button inside it. */
export function PasswordInput({ showLabel, hideLabel, className, ...rest }: PasswordInputProps) {
  const [shown, setShown] = useState(false);
  return (
    <span dir="ltr" className="relative block">
      <Input type={shown ? 'text' : 'password'} className={cn('pe-[84px]', className)} {...rest} />
      <button
        type="button"
        onClick={() => setShown((v) => !v)}
        aria-pressed={shown}
        className="absolute top-1/2 right-1.5 min-h-[38px] -translate-y-1/2 rounded-[7px] px-3 text-sm font-medium text-brand"
      >
        {shown ? hideLabel : showLabel}
      </button>
    </span>
  );
}
