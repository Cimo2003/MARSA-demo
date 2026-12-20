import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

const SIZES = {
  /** Form titles next to the dark side panel. */
  md: 'text-[clamp(28px,2.6vw,38px)]',
  /** Page titles under the app header. */
  lg: 'text-[clamp(30px,2.8vw,40px)]',
} as const;

interface TitleBlockProps {
  title: ReactNode;
  lede?: ReactNode;
  as?: 'h1' | 'h2';
  size?: keyof typeof SIZES;
  icon?: ReactNode;
  className?: string;
}

/** A screen or step title with its intro line. */
export function TitleBlock({ title, lede, as: Heading = 'h2', size = 'md', icon, className }: TitleBlockProps) {
  return (
    <div className={cn('flex flex-col gap-2.5', className)}>
      {icon && <div className="mb-1.5">{icon}</div>}
      <Heading className={cn('leading-[1.15] font-semibold tracking-[-0.03em]', SIZES[size])}>{title}</Heading>
      {lede && <p className="text-muted">{lede}</p>}
    </div>
  );
}
