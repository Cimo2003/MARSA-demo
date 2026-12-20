import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { CheckIcon } from '@/components/icons';

/** A soft square holding an icon, at the top of a step or a confirmation. */
export function IconTile({
  children,
  size = 'lg',
  className,
}: {
  children: ReactNode;
  size?: 'md' | 'lg';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'grid flex-none place-items-center bg-mist text-brand',
        size === 'lg' ? 'size-14 rounded-2xl' : 'size-[52px] rounded-[14px]',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SuccessTile() {
  return (
    <IconTile>
      <CheckIcon size={26} />
    </IconTile>
  );
}
