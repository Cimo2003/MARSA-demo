import { cn } from '@/lib/cn';
import { formatMoney, tr, type Lang } from '@/lib/i18n';
import { BagIcon, BoxIcon, CheckIcon, GridIcon, HomeIcon, PhoneCallIcon } from '@/components/icons';
import { CountUp } from '@/components/motion/CountUp';
import { Reveal } from '@/components/motion/Reveal';
import { WILAYAS, type WilayaId } from './data/wilayas';
import type { LandingCopy } from './primitives';

const TO_CONFIRM: Array<{ name: keyof LandingCopy; wilaya: WilayaId; amount: number }> = [
  { name: 'nm2', wilaya: 'ora', amount: 4100 },
  { name: 'nm4', wilaya: 'ann', amount: 6300 },
  { name: 'nm5', wilaya: 'bej', amount: 2900 },
];

const TABS = [
  { key: 'tbHome', Icon: HomeIcon },
  { key: 'tbOrders', Icon: BagIcon },
  { key: 'tbProducts', Icon: GridIcon },
  { key: 'tbStock', Icon: BoxIcon },
] as const;

const TILE = 'rounded-xl border border-line bg-white p-2.5';

/** The MARSA admin on a phone: today's numbers, an assistant suggestion and orders to confirm. */
export function PhoneMockup({ c, lang }: { c: LandingCopy; lang: Lang }) {
  return (
    <div
      role="img"
      aria-label={c.phoneAria}
      className="w-[300px] max-w-full rounded-[46px] bg-ink p-2.5 shadow-[0_40px_80px_-40px_rgb(11_21_51/0.6)]"
    >
      <div className="relative flex h-[600px] flex-col overflow-hidden rounded-[37px] bg-canvas">
        <div className="absolute top-2.5 left-1/2 h-[26px] w-[92px] -translate-x-1/2 rounded-[14px] bg-ink" />
        <div dir="ltr" className="flex h-[46px] flex-none items-center justify-between px-[26px] text-xs font-semibold">
          <span>9:41</span>
          <span className="h-[9px] w-4 rounded-[2px] border-[1.5px] border-ink" />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-3 px-4 pt-1.5">
          <div className="flex items-center justify-between">
            <span>
              <span className="block text-[11.5px] text-muted">{c.phToday}</span>
              <span className="text-lg font-semibold">Atelier Lina</span>
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-mist text-xs font-semibold">AL</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className={TILE}>
              <span className="block text-[11px] text-muted">{c.phOrders}</span>
              <span className="text-xl font-semibold">
                <CountUp value={12} />
              </span>
            </div>
            <div className={TILE}>
              <span className="block text-[11px] text-muted">{c.phCash}</span>
              <span className="text-base leading-[1.9] font-semibold whitespace-nowrap">
                <CountUp value={48600} format={(n) => formatMoney(n, lang)} />
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-[14px] bg-ink p-3 text-white">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-brand-pale">
              <span className="size-[7px] rounded-full bg-brand-soft" />
              {c.nAi}
            </span>
            <span className="text-[13px] leading-[1.45]">{c.phAi}</span>
            <span className="self-start rounded-lg bg-brand-soft px-3.5 py-1.5 text-[12.5px] font-medium text-navy">
              {c.phReview}
            </span>
          </div>
          <span className="mt-0.5 text-[13.5px] font-semibold">{c.phConfirm} · 3</span>
          {TO_CONFIRM.map((o, i) => (
            <Reveal
              key={o.name}
              delay={0.5 + i * 0.15}
              y={14}
              className="flex items-center justify-between gap-2 rounded-xl border border-line bg-white px-2.5 py-[9px]"
            >
              <span className="min-w-0">
                <span className="block text-[12.5px] font-medium">{c[o.name]}</span>
                <span className="block text-[11.5px] whitespace-nowrap text-muted">
                  {tr(WILAYAS[o.wilaya], lang)} · {formatMoney(o.amount, lang)}
                </span>
              </span>
              <span className="flex flex-none gap-1.5">
                <span className="grid size-[30px] place-items-center rounded-full border border-chip text-ink">
                  <PhoneCallIcon size={14} strokeWidth={1.8} />
                </span>
                <span className="grid size-[30px] place-items-center rounded-full bg-ink text-white">
                  <CheckIcon size={14} strokeWidth={2.2} />
                </span>
              </span>
            </Reveal>
          ))}
        </div>

        <div className="mt-2.5 grid flex-none grid-cols-4 border-t border-line bg-white px-3.5 pt-2.5 pb-[18px]">
          {TABS.map(({ key, Icon }, i) => (
            <span
              key={key}
              className={cn(
                'flex flex-col items-center gap-[3px] text-[10.5px]',
                i === 0 ? 'font-semibold text-ink' : 'text-[#8A94B0]',
              )}
            >
              <Icon size={20} />
              {c[key]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
