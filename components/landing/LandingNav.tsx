'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import type { Lang } from '@/lib/i18n';
import { ROUTES } from '@/lib/site';
import { Logo } from '@/components/brand/Logo';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import { ButtonLink } from '@/components/ui/Button';
import type { LandingCopy } from './primitives';

export const SECTION_LINKS = [
  { href: '#store', key: 'nStore' },
  { href: '#assistant', key: 'nAi' },
  { href: '#cod', key: 'nDel' },
  { href: '#pricing', key: 'nPrice' },
] as const;

/**
 * Sticky top bar. At the top of the page it spans the full width and sits flat;
 * once the page scrolls it shrinks into a floating, frosted pill.
 */
export function LandingNav({ c, langLabel, onLang }: { c: LandingCopy; langLabel: string; onLang: (l: Lang) => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    // The wrapper keeps a fixed 66px of layout space so the hero never jumps when the bar changes shape.
    <div className="sticky top-0 z-40 h-[66px]">
      <div
        className={cn('px-0 transition-[padding] duration-300 ease-out', scrolled && 'px-[clamp(12px,2vw,24px)] pt-3')}
      >
        <nav
          aria-label="Main"
          className={cn(
            'mx-auto w-full border-line bg-white/86 backdrop-blur-[14px] transition-[max-width,height,border-radius,box-shadow,background-color] duration-300 ease-out',
            scrolled
              ? 'h-[54px] max-w-[1240px] rounded-[14px] border shadow-[0_8px_30px_-18px_rgb(11_21_51/0.25)]'
              : 'h-[66px] max-w-[100vw] rounded-none border-b bg-white/95 shadow-none',
          )}
        >
          <div
            className={cn(
              'mx-auto flex h-full max-w-[1240px] items-center justify-between gap-4 transition-[padding] duration-300',
              scrolled ? 'ps-[18px] pe-[9px]' : 'px-[clamp(20px,3.4vw,48px)]',
            )}
          >
            <a href="#top" rel="home" aria-label="MARSA home" className="flex items-center text-ink no-underline">
              <Logo className="gap-2.5" textClassName="text-lg" />
            </a>
            <span className="hidden gap-7 text-[15.5px] md:flex">
              {SECTION_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="text-ink no-underline hover:text-brand">
                  {c[l.key]}
                </a>
              ))}
            </span>
            <span className="flex items-center gap-2.5">
              <LanguageSwitch label={langLabel} size="sm" onChange={onLang} />
              <Link
                href={ROUTES.signIn}
                className="hidden min-h-[42px] items-center px-1.5 text-[15px] font-medium whitespace-nowrap text-ink no-underline hover:text-brand sm:inline-flex"
              >
                {c.logIn}
              </Link>
              <ButtonLink
                href={ROUTES.signUp}
                variant="dark"
                size="sm"
                className="hidden whitespace-nowrap sm:inline-flex"
              >
                {c.navCta}
              </ButtonLink>
            </span>
          </div>
        </nav>
      </div>
    </div>
  );
}
