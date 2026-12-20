import { cn } from '@/lib/cn';
import { cleanCode } from '@/lib/validation';

interface CodeInputProps {
  value: string;
  onChange: (code: string) => void;
  invalid?: boolean;
  name?: string;
}

/** A large, centred input for a 6-digit one-time code. Only digits get through. */
export function CodeInput({ value, onChange, invalid, name = 'code' }: CodeInputProps) {
  return (
    <input
      name={name}
      type="text"
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={6}
      dir="ltr"
      value={value}
      onChange={(e) => onChange(cleanCode(e.target.value))}
      placeholder="••••••"
      aria-invalid={invalid || undefined}
      className={cn(
        'min-h-[62px] w-full rounded-[10px] border bg-white pr-3.5 pl-[calc(14px+0.5em)] text-center text-[26px] font-semibold tracking-[0.5em] text-ink',
        'focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none',
        invalid ? 'border-danger-edge' : 'border-edge',
      )}
    />
  );
}
