'use client';
import { SmartLink as Link } from '@/components/ui/SmartLink';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { commonCopy } from '@/content/common';
import { ChevronBackIcon } from '@/components/icons';
import { Logo } from '@/components/brand/Logo';
import { FitToHeight } from './FitToHeight';

interface AuthLayoutProps {
  /** Big title in the dark side panel. */
  title: string;
  lede: string;
  back: { href: string; label: string };
  /** Extra content at the bottom of the side panel (hidden on small screens). */
  asideFooter?: ReactNode;
  children: ReactNode;
}

/** Sign-up, sign-in and password screens: a dark panel on one side, the form on the other. */
export function AuthLayout({ title, lede, back, asideFooter, children }: AuthLayoutProps) {
  const { c } = useCopy(commonCopy);
  return (
    // From tablet width up the page is exactly one screen tall: nothing scrolls, and the
    // form shrinks to fit when the screen is short.
    <div className="grid min-h-svh md:h-svh md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:overflow-hidden">
      <aside className="flex flex-col gap-3.5 bg-navy bg-dots-dark p-5 text-white sm:gap-10 sm:p-[clamp(24px,4vw,56px)] md:h-svh md:overflow-hidden md:py-[clamp(20px,4.5vh,56px)]">
        <Link href="/" aria-label={c.home} className="self-start text-white no-underline">
          <Logo tone="dark" />
        </Link>
        <div className={cn('flex flex-col gap-2 sm:my-auto sm:gap-[18px]', asideFooter && 'sm:mb-0')}>
          <h1 className="text-[30px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[clamp(36px,3.6vw,54px)]">
            {title}
          </h1>
          <p className="max-w-[28em] text-base leading-[1.55] text-night-soft sm:text-lg">{lede}</p>
        </div>
        {asideFooter && <div className="mb-auto hidden md:block">{asideFooter}</div>}
      </aside>

      <main className="flex min-w-0 flex-col gap-2 px-[clamp(20px,5vw,80px)] py-[clamp(20px,4vw,56px)] md:h-svh md:py-[clamp(16px,4vh,48px)]">
        <div className="flex flex-none items-center">
          <Link
            href={back.href}
            className="inline-flex items-center gap-2 text-[15px] text-muted no-underline hover:text-ink"
          >
            <ChevronBackIcon size={16} />
            {back.label}
          </Link>
        </div>
        <FitToHeight className="flex-1">
          <div className="mx-auto w-full max-w-[460px] pt-[clamp(20px,5vh,72px)]">{children}</div>
        </FitToHeight>
      </main>
    </div>
  );
}
