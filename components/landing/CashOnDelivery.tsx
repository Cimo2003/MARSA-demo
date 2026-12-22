import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { formatMoney, formatNumber, type Lang } from '@/lib/i18n';
import { Grow, Reveal } from '@/components/motion/Reveal';
import { CountUp } from '@/components/motion/CountUp';
import { WhatsAppConfirm } from './WhatsAppConfirm';
import { CELL_DIVIDER, CellHeading, Container, GRID, SectionIntro, type LandingCopy } from './primitives';

/** A dotted tray that holds the example UI of a feature cell. */
function Tray({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mt-auto rounded-[14px] bg-dots p-[18px]', className)}>{children}</div>;
}

const CARD = 'rounded-xl border border-line bg-white p-4 text-[13.5px]';

function Feature({ divider, index, children }: { divider?: boolean; index: number; children: ReactNode }) {
  return (
    <Reveal
      delay={index * 0.12}
      className={cn('flex flex-col gap-[22px] p-[clamp(24px,2.8vw,36px)] md:col-span-4', divider && CELL_DIVIDER)}
    >
      {children}
    </Reveal>
  );
}

const CASH = [
  { label: 'lCollected', value: 357000, color: 'bg-ink' },
  { label: 'lWith', value: 118200, color: 'bg-brand' },
  { label: 'lRet', value: 31400, color: 'bg-[#C9D2EC]' },
] as const;

/** "Made for cash on delivery": confirm, ship, follow the cash. */
export function CashOnDelivery({ c, lang }: { c: LandingCopy; lang: Lang }) {
  return (
    <section id="cod" aria-labelledby="cod-h" className="border-b border-line">
      <Container>
        <SectionIntro id="cod-h" title={c.codH} lede={c.codP} wide />
        <div className={GRID}>
          <Feature index={0}>
            <CellHeading title={c.cod1h} text={c.cod1p} />
            <WhatsAppConfirm c={c} lang={lang} />
          </Feature>

          <Feature divider index={1}>
            <CellHeading title={c.cod2h} text={c.cod2p} />
            <Tray>
              <div className={cn(CARD, 'flex flex-col gap-3')}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] font-semibold">MR-1042</span>
                  <span className="text-muted">{c.shipVia}</span>
                </div>
                <div className="grid grid-cols-4 gap-1" aria-hidden="true">
                  {['bg-ink', 'bg-ink', 'bg-brand', 'bg-[#E1E5F0]'].map((bg, i) => (
                    <Grow key={i} delay={0.4 + i * 0.18} duration={0.5} className={cn('h-[5px] rounded-[3px]', bg)} />
                  ))}
                </div>
                <dl className="contents">
                  {[
                    [c.lStatus, <span className="font-medium">{c.outDel}</span>],
                    [c.lTo, c.addr],
                    [c.lCollect, <span className="font-semibold">{formatMoney(7400, lang)}</span>],
                  ].map(([label, value], i) => (
                    <div key={i} className="flex justify-between gap-2.5">
                      <dt className="text-muted">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-2.5 flex gap-2 text-[12.5px]">
                <span className="flex-1 rounded-lg bg-ink p-[7px] text-center text-white">{c.home}</span>
                <span className="flex-1 rounded-lg border border-line bg-white p-[7px] text-center">{c.pickup}</span>
              </div>
            </Tray>
          </Feature>

          <Feature divider index={2}>
            <CellHeading title={c.cod3h} text={c.cod3p} />
            <Tray>
              <div className={cn(CARD, 'flex flex-col gap-3.5')}>
                <span className="text-muted">{c.last14}</span>
                <span className="text-[26px] leading-none font-semibold tracking-[-0.02em]">
                  <CountUp value={357000} format={(n) => formatNumber(n, lang)} />{' '}
                  <span className="text-sm font-normal text-muted">{c.dzdCollected}</span>
                </span>
                <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-[5px]" aria-hidden="true">
                  {CASH.map((x, i) => (
                    <Grow key={x.label} delay={0.3 + i * 0.2} className={x.color} style={{ flex: x.value }} />
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  {CASH.map((x) => (
                    <span key={x.label} className="flex justify-between">
                      <span className="flex items-center gap-[7px]">
                        <span className={cn('size-2 rounded-xs', x.color)} />
                        {c[x.label]}
                      </span>
                      <span>{formatNumber(x.value, lang)}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Tray>
          </Feature>
        </div>
      </Container>
    </section>
  );
}
