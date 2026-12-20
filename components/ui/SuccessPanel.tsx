import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { SuccessTile } from './IconTile';

interface SuccessPanelProps {
  title: ReactNode;
  /** h1 on pages where this is the main content, h2 under a side panel title. */
  headingLevel?: 1 | 2;
  children?: ReactNode;
  /** Buttons at the bottom. */
  actions?: ReactNode;
  className?: string;
}

/** The "done" state of a flow: a check mark, a title, some text and what to do next. */
export function SuccessPanel({ title, headingLevel = 2, children, actions, className }: SuccessPanelProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <div role="status" className={cn('flex flex-col gap-[18px]', className)}>
      <SuccessTile />
      <Heading className="text-[34px] leading-[1.15] font-semibold tracking-[-0.03em]">{title}</Heading>
      {children}
      {actions && <div className="flex flex-wrap gap-3 pt-1.5">{actions}</div>}
    </div>
  );
}

/** Body text of a success panel. */
export function SuccessText({ children }: { children: ReactNode }) {
  return <p className="text-[17px] leading-[1.6] text-muted">{children}</p>;
}
