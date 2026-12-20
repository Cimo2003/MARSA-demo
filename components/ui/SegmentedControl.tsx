import { cn } from '@/lib/cn';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  /** Accessible name when the visible label is short (e.g. "EN"). */
  ariaLabel?: string;
  lang?: string;
}

interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentOption<T>>;
  value: T;
  onChange: (value: T) => void;
  label: string;
  /** light: pill track on white pages. dark: plain buttons on navy. */
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

const BUTTON = {
  light: {
    base: 'rounded-lg font-medium text-muted hover:text-ink',
    on: 'bg-white text-ink shadow-pressed',
  },
  dark: {
    base: 'rounded-lg text-night-soft hover:text-white',
    on: 'bg-night-raised text-white',
  },
} as const;

const SIZE = {
  sm: 'min-h-9 min-w-9 px-2 text-[13.5px] rounded-[7px]',
  md: 'min-h-9 min-w-10 px-2.5 text-sm',
} as const;

/** A row of toggle buttons where exactly one is pressed: languages, Individual / Company. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  tone = 'light',
  size = 'md',
  className,
}: SegmentedControlProps<T>) {
  const styles = BUTTON[tone];
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex', tone === 'light' ? 'gap-0.5 rounded-[10px] bg-mist p-[3px]' : 'gap-1', className)}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={on}
            aria-label={o.ariaLabel}
            lang={o.lang}
            className={cn(SIZE[size], styles.base, on && styles.on, tone === 'dark' && 'min-h-[38px] px-3 text-sm')}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
