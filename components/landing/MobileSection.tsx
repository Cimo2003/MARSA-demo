import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { Lang } from '@/lib/i18n';
import { Reveal } from '@/components/motion/Reveal';
import { AppleIcon, PlayStoreIcon } from '@/components/icons';
import { PhoneMockup } from './PhoneMockup';
import { CELL_DIVIDER, Container, Lede, SectionTitle, type LandingCopy } from './primitives';

/** "Coming soon on Google Play / App Store". Plain pills, not the official store badges. */
function StorePill({ soon, name, icon }: { soon: string; name: string; icon: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-[10px] border border-edge bg-white px-3.5 py-2 text-sm">
      {icon}
      <span>
        <span className="block text-[11px] leading-[1.2] text-muted">{soon}</span>
        <span className="font-medium">{name}</span>
      </span>
    </span>
  );
}

/** "The MARSA app": a short line, store pills and the phone. */
export function MobileSection({ c, lang }: { c: LandingCopy; lang: Lang }) {
  return (
    <section id="mobile" aria-labelledby="mob-h" className="border-b border-line">
      <Container grid>
        <div className="flex flex-col justify-center gap-[18px] px-[clamp(20px,3.4vw,48px)] py-[clamp(72px,9vw,120px)] md:col-span-6">
          <SectionTitle id="mob-h">{c.mobH}</SectionTitle>
          <Lede className="max-w-[30em]">{c.mobP}</Lede>

          <Reveal delay={0.2} y={12} className="mt-2 flex flex-wrap gap-2.5">
            <StorePill soon={c.appSoon} name="Google Play" icon={<PlayStoreIcon size={18} />} />
            <StorePill soon={c.appSoon} name="App Store" icon={<AppleIcon size={18} />} />
          </Reveal>
        </div>
        <div
          className={cn(
            CELL_DIVIDER,
            'flex flex-col items-center justify-center gap-4 bg-dots px-[clamp(20px,3vw,40px)] py-[clamp(40px,5vw,72px)] md:col-span-6',
          )}
        >
          <Reveal y={64} className="max-w-full">
            <PhoneMockup c={c} lang={lang} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
