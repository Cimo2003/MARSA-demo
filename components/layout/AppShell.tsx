'use client';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { fullName, initialsOf } from '@/lib/demo-store';
import { useCopy } from '@/lib/use-copy';
import { commonCopy } from '@/content/common';
import { Logo } from '@/components/brand/Logo';
import { Avatar } from '@/components/ui/Avatar';
import { LanguageSwitch } from './LanguageSwitch';

/** Signed-in screens: a white header with the logo, the language switch and the person's initials. */
export function AppShell({ children, className }: { children: ReactNode; className?: string }) {
  const { c, demo } = useCopy(commonCopy);
  const name = fullName(demo);
  return (
    <div className={cn('flex min-h-screen flex-col', className)}>
      <header className="flex items-center justify-between gap-4 border-b border-line bg-white px-[clamp(20px,3vw,40px)] py-3.5">
        <Logo />
        <div className="flex items-center gap-3.5">
          <LanguageSwitch label={c.langAria} />
          <Avatar initials={initialsOf(name)} title={name} />
        </div>
      </header>
      {children}
    </div>
  );
}

/** Two columns on wide screens: the form, then a preview or summary panel. */
export function SplitLayout({
  main,
  aside,
  ratio = 'even',
}: {
  main: ReactNode;
  aside: ReactNode;
  ratio?: 'even' | 'wideMain';
}) {
  return (
    <div
      className={cn(
        'grid flex-1 md:grid-cols-2',
        ratio === 'wideMain' && 'md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]',
      )}
    >
      {main}
      <aside className="flex items-start justify-center border-t border-line bg-dots px-[clamp(20px,4vw,64px)] py-[clamp(28px,5vw,72px)] md:border-s md:border-t-0">
        {aside}
      </aside>
    </div>
  );
}
