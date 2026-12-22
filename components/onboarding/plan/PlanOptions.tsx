import { formatNumber, currencyOf, tr, type Lang } from '@/lib/i18n';
import { PLAN_IDS, PLAN_LIMITS, PLAN_PRICES, planNames } from '@/content/common';
import type { PlanId } from '@/lib/demo-store';
import { RadioCard } from '@/components/ui/RadioCard';
import type { PlanCopy } from './types';

const DESCRIPTIONS: Record<PlanId, 'pl1d' | 'pl2d' | 'pl3d'> = { Starter: 'pl1d', Growth: 'pl2d', Pro: 'pl3d' };

/** The three plans as radio cards, with the monthly price per store and what each includes. */
export function PlanOptions({
  value,
  onChange,
  c,
  lang,
}: {
  value: PlanId;
  onChange: (p: PlanId) => void;
  c: PlanCopy;
  lang: Lang;
}) {
  const n = (v: number) => formatNumber(v, lang);
  const limits = (id: PlanId) => {
    const l = PLAN_LIMITS[id];
    return [
      l.orders === null ? c.unlOrders : `${n(l.orders)} ${c.limOrders}`,
      `${n(l.team)} ${c.limTeam}`,
      `${n(l.assistant)} ${c.limAi}`,
      `${n(l.aiImages)} ${c.limImg}`,
      `${n(l.whatsapp)} ${c.limWa}`,
    ];
  };
  return (
    <div role="radiogroup" aria-label={c.sumPlan} className="flex flex-col gap-3">
      {PLAN_IDS.map((id) => (
        <RadioCard key={id} name="plan" checked={id === value} onChange={() => onChange(id)} className="items-start">
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[19px] font-semibold">{tr(planNames[id], lang)}</span>
            <span className="text-[14.5px] text-muted">{c[DESCRIPTIONS[id]]}</span>
            <span className="mt-2 flex flex-wrap gap-1.5">
              {limits(id).map((line) => (
                <span key={line} className="rounded-md bg-mist px-2 py-[3px] text-[12.5px] whitespace-nowrap">
                  {line}
                </span>
              ))}
            </span>
          </span>
          <span className="flex flex-col items-end text-end">
            <span dir="auto" className="text-2xl font-semibold tracking-[-0.02em] whitespace-nowrap">
              {formatNumber(PLAN_PRICES[id], lang)}
              <span className="text-[15px] font-medium"> {currencyOf(lang)}</span>
            </span>
            <span className="text-[13px] whitespace-nowrap text-muted">{c.perStore}</span>
          </span>
        </RadioCard>
      ))}
    </div>
  );
}
