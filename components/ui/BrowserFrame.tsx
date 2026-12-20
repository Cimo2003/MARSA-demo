import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** A browser window around a store preview: three dots and an address bar. */
export function BrowserFrame({
  address,
  className,
  children,
}: {
  address: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('overflow-hidden rounded-[14px] border border-line bg-white', className)}>
      <div dir="ltr" className="flex items-center gap-3 border-b border-mist bg-paper px-3.5 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-line" />
          ))}
        </span>
        {address}
      </div>
      {children}
    </div>
  );
}
