'use client';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { commonCopy } from '@/content/common';
import { Logo } from '@/components/brand/Logo';
import { SmartLink } from '@/components/ui/SmartLink';
import { AccountMenu } from './AccountMenu';
import { LanguageSwitch } from './LanguageSwitch';
import { FitToHeight } from './FitToHeight';

/**
 * Signed-in screens: a white header with the logo (back to the landing page), the language
 * switch and the account menu.
 * With `fit`, the screen is exactly one screen tall from tablet width up (its content shrinks
 * to fit instead of scrolling) and has no language switch.
 */
export function AppShell({ children, className, fit }: { children: ReactNode; className?: string; fit?: boolean }) {
  const { c } = useCopy(commonCopy);
  return (
    <div className={cn('flex min-h-screen flex-col', fit && 'md:h-svh md:min-h-0 md:overflow-hidden', className)}>
      <header className="flex flex-none items-center justify-between gap-4 border-b border-line bg-white px-[clamp(20px,3vw,40px)] py-3.5">
        <SmartLink href="/" aria-label={c.home} className="text-ink no-underline">
          <Logo />
        </SmartLink>
        <div className="flex items-center gap-3.5">
          {!fit && <LanguageSwitch label={c.langAria} />}
          <AccountMenu />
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
  fit,
}: {
  main: ReactNode;
  aside: ReactNode;
  ratio?: 'even' | 'wideMain';
  /** Inside a `fit` AppShell: each column shrinks to fit the screen height. */
  fit?: boolean;
}) {
  return (
    <div
      className={cn(
        'grid flex-1 md:grid-cols-2',
        ratio === 'wideMain' && 'md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]',
        fit && 'md:min-h-0 md:grid-rows-[minmax(0,1fr)]',
      )}
    >
      {fit ? <FitToHeight className="md:h-full">{main}</FitToHeight> : main}
      <aside className="flex items-start justify-center border-t border-line bg-dots px-[clamp(20px,4vw,64px)] py-[clamp(28px,5vw,72px)] md:border-s md:border-t-0">
        {fit ? (
          <FitToHeight className="w-full md:h-full">
            <div className="flex justify-center">{aside}</div>
          </FitToHeight>
        ) : (
          aside
        )}
      </aside>
    </div>
  );
}
