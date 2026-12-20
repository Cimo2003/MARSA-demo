import { cn } from '@/lib/cn';
import { MARSA_MARK_PATH } from '@/components/icons/paths';

type Tone = 'light' | 'dark';

const COLORS: Record<Tone, { mark: string; dot: string }> = {
  light: { mark: '#0B1533', dot: '#2F5BFF' },
  dark: { mark: '#FFFFFF', dot: '#6F8BFF' },
};

/** The MARSA mark (two sails and a dot). `tone="dark"` is for navy backgrounds. */
export function LogoMark({
  tone = 'light',
  width = 40,
  className,
}: {
  tone?: Tone;
  width?: number;
  className?: string;
}) {
  const c = COLORS[tone];
  return (
    <svg
      viewBox="18 64 220 122"
      width={width}
      height={Math.round((width * 122) / 220)}
      aria-hidden="true"
      className={className}
    >
      <path fill={c.mark} d={MARSA_MARK_PATH} />
      <circle cx="219.7" cy="167.93" r="15.8" fill={c.dot} />
    </svg>
  );
}

/** Mark + "MARSA" wordmark. */
export function Logo({
  tone = 'light',
  markWidth = 40,
  className,
  textClassName,
}: {
  tone?: Tone;
  markWidth?: number;
  className?: string;
  textClassName?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark tone={tone} width={markWidth} />
      <span className={cn('text-[17px] font-medium tracking-wordmark', tone === 'dark' && 'text-white', textClassName)}>
        MARSA
      </span>
    </span>
  );
}
