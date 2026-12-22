import { memo, type ReactNode } from 'react';
import { m } from 'framer-motion';
import { CountUp } from '@/components/motion/CountUp';
import { EASE, Grow, Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';
import { formatMoney, formatNumber, tr, type Lang } from '@/lib/i18n';
import { ORDERS_MAP_CELLS } from './data/algeria-map';
import { CASH_BARS, TOP_WILAYAS } from './data/glance';
import { WILAYAS } from './data/wilayas';
import { CELL_DIVIDER, Container, type LandingCopy } from './primitives';

const RETURN_MARKER = { 1: { gap: 11, height: 5 }, 2: { gap: 18, height: 12 } } as const;
const MAP_FILLS = ['#DDE3F1', '#2F5BFF', '#2F5BFF'] as const;

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span>
      <span className="block text-[13px] text-muted">{label}</span>
      <span className="text-[28px] font-semibold tracking-[-0.02em]">{children}</span>
    </span>
  );
}

function CashChart({ c, lang }: { c: LandingCopy; lang: Lang }) {
  return (
    <svg viewBox="0 0 560 210" width="100%" direction="ltr" role="img" aria-label={c.chartAria} className="block">
      <path d="M0 180H560M0 140H560M0 100H560M0 60H560" stroke="#EEF1FA" />
      {CASH_BARS.map((bar, i) => {
        const x = 8 + i * 40;
        const marker = bar.returns && RETURN_MARKER[bar.returns];
        return (
          <m.g
            key={x}
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.7, delay: i * 0.05, ease: EASE }}
            style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
          >
            <rect
              x={x}
              y={bar.top}
              width="24"
              height={180 - bar.top}
              rx="4"
              fill={bar.highlight ? '#2F5BFF' : '#0B1533'}
            />
            {marker && <rect x={x} y={bar.top - marker.gap} width="24" height={marker.height} rx="3" fill="#C9D2EC" />}
          </m.g>
        );
      })}
      <g fill="#5B6787" fontSize="12" textAnchor="middle" className="font-sans">
        <text x="20" y="202">
          {c.dMon}
        </text>
        <text x="180" y="202">
          {c.dFri}
        </text>
        <text x="300" y="202">
          {c.dMon}
        </text>
        <text x="460" y="202">
          {c.dFri}
        </text>
        <text x="500" y="16" fill="#2549E0">
          {formatNumber(36000, lang)}
        </text>
      </g>
    </svg>
  );
}

/** 589 squares; drawn once. */
const OrdersMap = memo(function OrdersMap({ label }: { label: string }) {
  return (
    <svg viewBox="-5 0 540 535" width="190" height="188" role="img" aria-label={label} className="flex-none">
      {ORDERS_MAP_CELLS.map(([x, y, tone]) => (
        <rect
          key={`${x},${y}`}
          x={x}
          y={y}
          width="13.5"
          height="13.5"
          rx="2"
          fill={MAP_FILLS[tone]}
          fillOpacity={tone === 1 ? 0.5 : undefined}
        />
      ))}
    </svg>
  );
});

/** "Your shop at a glance": sales, profit, visits and conversion, a sales chart and orders by wilaya. */
export function Glance({ c, lang }: { c: LandingCopy; lang: Lang }) {
  const max = TOP_WILAYAS[0]?.orders ?? 1;
  return (
    <section aria-labelledby="glance-h" className="border-b border-line bg-white">
      <Container grid>
        <Reveal className="flex flex-col gap-[22px] p-[clamp(28px,3.4vw,48px)] md:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2
                id="glance-h"
                className="text-[clamp(26px,2.4vw,34px)] leading-[1.1] font-semibold tracking-[-0.028em]"
              >
                {c.glH}
              </h2>
              <p className="mt-2 text-[15.5px] text-muted">{c.glP}</p>
            </div>
            <span className="rounded-lg border border-line px-2.5 py-1.5 text-[13px] text-muted">{c.last14d}</span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3.5">
            <Stat label={c.lSales}>
              <CountUp value={357000} format={(n) => formatMoney(n, lang)} />
            </Stat>
            <Stat label={c.lProfit}>
              <CountUp value={118400} format={(n) => formatMoney(n, lang)} />
            </Stat>
            <Stat label={c.lVisits}>
              <CountUp value={4820} format={(n) => formatNumber(n, lang)} />
            </Stat>
            <Stat label={c.lConv}>
              {/* 3.1%, counted in tenths */}
              <CountUp
                value={31}
                format={(n) =>
                  lang === 'fr' ? `${(n / 10).toFixed(1).replace('.', ',')}\u202f%` : `${(n / 10).toFixed(1)}%`
                }
              />
            </Stat>
          </div>
          <CashChart c={c} lang={lang} />
        </Reveal>

        <Reveal
          delay={0.15}
          className={cn(CELL_DIVIDER, 'flex flex-col gap-[18px] p-[clamp(28px,3.4vw,48px)] md:col-span-5')}
        >
          <div>
            <h3 className="text-[21px] font-medium">{c.woH}</h3>
            <p className="mt-1.5 text-[15.5px] text-muted">{c.woP}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <OrdersMap label={c.woAria} />
            <ol className="flex min-w-[170px] flex-1 flex-col gap-[9px] text-sm">
              {TOP_WILAYAS.map((w, i) => (
                <li key={w.id} className="flex flex-col gap-1">
                  <span className="flex justify-between">
                    <span>{tr(WILAYAS[w.id], lang)}</span>
                    <span className="text-muted">{i === 0 ? c.o64 : w.orders}</span>
                  </span>
                  <Grow
                    delay={0.2 + i * 0.1}
                    className="h-[5px] rounded-[3px] bg-brand"
                    style={{ width: `${Math.round((w.orders / max) * 100)}%` }}
                  />
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
