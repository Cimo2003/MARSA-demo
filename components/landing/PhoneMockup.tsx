import { cn } from '@/lib/cn';
import { formatMoney, type Lang } from '@/lib/i18n';
import { BagIcon, BellIcon, ChevronDownIcon, GridIcon, HomeIcon, SparkleIcon } from '@/components/icons';
import { CountUp } from '@/components/motion/CountUp';
import { Reveal } from '@/components/motion/Reveal';
import type { LandingCopy } from './primitives';

/** The app's tabs. Home is open. */
const TABS = [
  { key: 'tbHome', Icon: HomeIcon },
  { key: 'tbOrders', Icon: BagIcon },
  { key: 'tbProducts', Icon: GridIcon },
  { key: 'nAi', Icon: SparkleIcon },
] as const;

/** Today's sales, one point per hour, drawn as a small line under the total. */
const SPARK = 'M0 26 L14 24 L28 25 L42 19 L56 21 L70 14 L84 16 L98 9 L112 11 L126 4';

function StatusBar() {
  return (
    <div dir="ltr" className="flex h-[50px] flex-none items-center justify-between px-7 pt-1 text-[13px] font-semibold">
      <span>9:41</span>
      <span className="flex items-center gap-[4px]" aria-hidden="true">
        <svg width="16" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="14" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 2.2c2.2 0 4.2.8 5.7 2.2l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.3l1.1 1.1a8 8 0 0 1 5.7-2.2z" />
          <path d="M7.5 5.4c1.3 0 2.5.5 3.4 1.3L12 5.6a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.8 2.1-1.3 3.4-1.3z" />
          <path d="M9.7 7.9a3.2 3.2 0 0 0-4.4 0l2.2 2.3 2.2-2.3z" />
        </svg>
        <span className="relative h-[11.5px] w-[22px] rounded-[3.5px] border border-current/40 p-[1.5px]">
          <span className="block h-full w-[72%] rounded-[2px] bg-current" />
          <span className="absolute top-1/2 -right-[3.5px] h-1 w-[1.5px] -translate-y-1/2 rounded-r-sm bg-current/40" />
        </span>
      </span>
    </div>
  );
}

/** The MARSA app on a phone, on its Home tab: today's sales and one suggestion from the assistant. */
export function PhoneMockup({ c, lang }: { c: LandingCopy; lang: Lang }) {
  return (
    <div role="img" aria-label={c.phoneAria} className="relative w-[304px] max-w-full">
      {/* side buttons */}
      <span className="absolute top-[122px] -left-[3px] h-7 w-[3px] rounded-l bg-[#1C2647]" />
      <span className="absolute top-[160px] -left-[3px] h-12 w-[3px] rounded-l bg-[#1C2647]" />
      <span className="absolute top-[218px] -left-[3px] h-12 w-[3px] rounded-l bg-[#1C2647]" />
      <span className="absolute top-[180px] -right-[3px] h-[72px] w-[3px] rounded-r bg-[#1C2647]" />

      <div className="rounded-[52px] bg-gradient-to-b from-[#2A3560] via-[#0B1533] to-[#1C2647] p-[3px] shadow-[0_50px_90px_-40px_rgb(11_21_51/0.65),0_0_0_1px_rgb(11_21_51/0.4)]">
        <div className="rounded-[49px] bg-[#05091A] p-[9px]">
          <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[40px] bg-canvas text-ink">
            <span className="absolute top-[11px] left-1/2 z-10 h-[26px] w-[84px] -translate-x-1/2 rounded-full bg-[#05091A]" />
            <StatusBar />

            <div className="flex min-h-0 flex-1 flex-col gap-3 px-3.5 pt-1">
              {/* store switcher and notifications */}
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-[10px] bg-ink text-[11px] font-semibold text-white">
                    AL
                  </span>
                  <span>
                    <span className="block text-[10.5px] leading-tight text-muted">{c.phHello}</span>
                    <span className="flex items-center gap-1 text-[15px] leading-tight font-semibold">
                      Atelier Lina
                      <ChevronDownIcon size={13} className="text-muted" />
                    </span>
                  </span>
                </span>
                <span className="relative grid size-9 place-items-center rounded-full border border-line bg-white">
                  <BellIcon size={17} />
                  <span className="absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full bg-brand text-[9px] font-semibold text-white">
                    3
                  </span>
                </span>
              </div>

              {/* today's sales */}
              <Reveal y={14} className="rounded-[18px] bg-ink p-3.5 text-white">
                <div className="flex items-start justify-between gap-2">
                  <span>
                    <span className="block text-[11px] text-night-muted">{c.phSales}</span>
                    <span className="block text-[26px] leading-tight font-semibold tracking-[-0.02em] whitespace-nowrap">
                      <CountUp value={48600} format={(n) => formatMoney(n, lang)} />
                    </span>
                  </span>
                  <span
                    dir="ltr"
                    className="mt-0.5 rounded-full bg-[#7BE0A8]/15 px-2 py-0.5 text-[10.5px] font-medium whitespace-nowrap text-[#7BE0A8]"
                  >
                    {c.phVs}
                  </span>
                </div>
                <svg
                  viewBox="0 0 126 30"
                  className="mt-4 h-[96px] w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ph-spark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#6F8BFF" stopOpacity=".45" />
                      <stop offset="1" stopColor="#6F8BFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={`${SPARK} L126 30 L0 30 Z`} fill="url(#ph-spark)" />
                  <path d={SPARK} fill="none" stroke="#8CA2FF" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                </svg>
              </Reveal>

              {/* the assistant's morning brief, waiting for approval */}
              <Reveal y={14} delay={0.15} className="rounded-[18px] border border-line bg-white p-3">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-brand">
                  <SparkleIcon size={13} />
                  {c.phBrief}
                </span>
                <p className="mt-1.5 text-[12.5px] leading-[1.45]">{c.phBriefTxt}</p>
                <span className="mt-2.5 flex gap-1.5">
                  <span className="flex-1 rounded-[10px] border border-line py-[6px] text-center text-[12px] font-medium">
                    {c.phReview}
                  </span>
                  <span className="flex-1 rounded-[10px] bg-brand py-[7px] text-center text-[12px] font-medium text-white">
                    {c.phSend}
                  </span>
                </span>
              </Reveal>
            </div>

            {/* tab bar */}
            <div className="flex-none border-t border-line bg-white/95 px-2 pt-2 pb-[22px]">
              <div className="grid grid-cols-4">
                {TABS.map((t, i) => (
                  <span
                    key={t.key}
                    className={cn(
                      'flex flex-col items-center gap-[3px] text-[9.5px]',
                      i === 0 ? 'font-semibold text-brand' : 'text-[#8A94B0]',
                    )}
                  >
                    <t.Icon size={19} />
                    {c[t.key]}
                  </span>
                ))}
              </div>
              <span className="mx-auto mt-2.5 block h-[4px] w-[108px] rounded-full bg-ink" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
