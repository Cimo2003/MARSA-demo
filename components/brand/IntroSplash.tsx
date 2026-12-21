'use client';
import type { Lang } from '@/lib/i18n';
import { MarsaLogo } from './MarsaLogo';

/**
 * White cover with the logo intro, shown on someone's first visit to the landing page.
 * It is always in the HTML but hidden; the script in lib/intro.ts decides before the first
 * paint whether it plays (see the `intro-splash` rules in globals.css). After the intro the
 * logo flies to the header logo (Logo), which uses the same lockup and box for the language:
 * MARSA, or مرسى on Arabic pages.
 */
export function IntroSplash({ lang }: { lang: Lang }) {
  return (
    <div className="intro-splash" aria-hidden="true">
      <MarsaLogo variant="lockup" locale={lang} motion="intro" tight decorative className="intro-splash-logo" />
    </div>
  );
}
