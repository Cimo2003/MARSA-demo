import type { ReactNode } from 'react';
import { ShopfrontIcon } from '@/components/icons';
import type { PlanCopy } from './types';

function Row({
  label,
  children,
  align = 'center',
}: {
  label: string;
  children: ReactNode;
  align?: 'center' | 'start';
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-mist py-3 text-[15.5px]">
      <span className="text-muted">{label}</span>
      <span className={align === 'start' ? 'flex flex-col items-end text-end' : undefined}>{children}</span>
    </div>
  );
}

interface OrderSummaryProps {
  storeName: string;
  storeAddress: string;
  planName: string;
  total: string;
  invoiceTo: string;
  invoiceSub: string;
  c: PlanCopy;
}

/** Side panel: store, plan, period, who the invoice is for, and the amount to pay. */
export function OrderSummary({
  storeName,
  storeAddress,
  planName,
  total,
  invoiceTo,
  invoiceSub,
  c,
}: OrderSummaryProps) {
  return (
    <div className="sticky top-6 flex w-full max-w-[420px] flex-col gap-4">
      <div className="rounded-[14px] border border-line bg-white px-6 py-[22px] shadow-[0_30px_60px_-36px_rgb(11_21_51/0.35)]">
        <h2 className="mb-1.5 text-lg font-semibold">{c.sumTitle}</h2>
        <Row label={c.sumStore} align="start">
          <b className="font-medium">{storeName}</b>
          <span dir="ltr" className="text-[13.5px] text-muted">
            {storeAddress}
          </span>
        </Row>
        <Row label={c.sumPlan}>
          <b className="font-medium">{planName}</b>
        </Row>
        <Row label={c.sumPeriod}>{c.oneMonth}</Row>
        <Row label={c.sumInv} align="start">
          <b dir="auto" className="font-medium">
            {invoiceTo}
          </b>
          <span dir="ltr" className="text-[13.5px] text-muted">
            {invoiceSub}
          </span>
        </Row>
        <div className="flex items-baseline justify-between gap-4 pt-4 pb-1">
          <span className="font-medium">{c.sumTotal}</span>
          <span className="text-[26px] font-semibold tracking-[-0.02em] whitespace-nowrap">{total}</span>
        </div>
        <p className="mt-1.5 text-sm text-muted">{c.renew}</p>
      </div>
      <div className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-[14.5px] text-slate">
        <ShopfrontIcon className="mt-[3px] text-brand" />
        <span>{c.multi}</span>
      </div>
      <p className="px-4 text-sm text-muted">{c.help}</p>
    </div>
  );
}
