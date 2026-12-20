'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { commonCopy } from '@/content/common';
import { ChevronBackIcon } from '@/components/icons';
import { Logo } from '@/components/brand/Logo';
import { LanguageSwitch } from './LanguageSwitch';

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
    <div className="grid min-h-screen md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="flex flex-col gap-3.5 bg-navy bg-dots-dark p-5 text-white sm:gap-10 sm:p-[clamp(24px,4vw,56px)] md:min-h-screen">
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

      <main className="flex min-w-0 flex-col gap-2 px-[clamp(20px,5vw,80px)] py-[clamp(20px,4vw,56px)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={back.href}
            className="inline-flex items-center gap-2 text-[15px] text-muted no-underline hover:text-ink"
          >
            <ChevronBackIcon size={16} />
            {back.label}
          </Link>
          <LanguageSwitch label={c.langAria} />
        </div>
        <div className="mx-auto w-full max-w-[460px] pt-[clamp(28px,6vh,80px)]">{children}</div>
      </main>
    </div>
  );
}
