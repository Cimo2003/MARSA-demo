import { cn } from '@/lib/cn';
import type { Lang } from '@/lib/i18n';
import { Reveal } from '@/components/motion/Reveal';
import { PhoneMockup } from './PhoneMockup';
import { CELL_DIVIDER, Container, Lede, SectionTitle, type LandingCopy } from './primitives';

function CheckBullet() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className="mt-0.5 flex-none">
      <circle cx="11" cy="11" r="10" fill="#EEF1FA" />
      <path d="M6.5 11.3l3 3 6-6.5" stroke="#0B1533" strokeWidth="1.8" />
    </svg>
  );
}

/** "Run your shop from your phone". */
export function MobileSection({ c, lang }: { c: LandingCopy; lang: Lang }) {
  const points = [
    [c.mob1h, c.mob1p],
    [c.mob2h, c.mob2p],
    [c.mob3h, c.mob3p],
  ];
  return (
    <section id="mobile" aria-labelledby="mob-h" className="border-b border-line">
      <Container grid>
        <div className="flex flex-col justify-center gap-[18px] px-[clamp(20px,3.4vw,48px)] py-[clamp(72px,9vw,120px)] md:col-span-6">
          <SectionTitle id="mob-h">{c.mobH}</SectionTitle>
          <Lede className="max-w-[30em]">{c.mobP}</Lede>
          <ul className="mt-3.5 flex flex-col border-t border-line">
            {points.map(([title, text], i) => (
              <Reveal
                as="li"
                key={title}
                delay={0.15 + i * 0.1}
                y={16}
                className="flex gap-3.5 border-b border-line py-4"
              >
                <CheckBullet />
                <span>
                  <span className="block font-medium">{title}</span>
                  <span className="text-[15.5px] text-muted">{text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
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
