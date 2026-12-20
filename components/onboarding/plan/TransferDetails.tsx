'use client';
import { useState } from 'react';
import { PAYMENT_ACCOUNTS, type PaymentMethod } from '@/content/plan';
import { Button } from '@/components/ui/Button';
import type { PlanCopy } from './types';

/** "Send exactly 3,500 DZD to this account", the account details and the reference to write. */
export function TransferDetails({
  method,
  amount,
  reference,
  c,
}: {
  method: PaymentMethod;
  amount: string;
  reference: string;
  c: PlanCopy;
}) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(reference).catch(() => {});
    setCopied(true);
  };
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 bg-ink px-5 py-4 text-white">
        <span className="text-[15px] text-[#B9C3DE]">{c.sendTo}</span>
        <span className="text-[26px] font-semibold tracking-[-0.02em]">{amount}</span>
        <span className="text-[15px] text-[#B9C3DE]">{c.toAcc}</span>
      </div>
      <dl className="px-5 py-1.5">
        {PAYMENT_ACCOUNTS[method].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-mist py-[11px] text-[15.5px]">
            <dt className="text-muted">{c[label]}</dt>
            <dd dir="ltr" className="font-medium tabular-nums">
              {value}
            </dd>
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-[11px]">
          <dt className="text-[15.5px] text-muted">{c.ref}</dt>
          <dd className="flex items-center gap-2.5">
            <b dir="ltr" className="rounded-[7px] bg-mist px-2.5 py-1 text-[15.5px] font-semibold whitespace-nowrap">
              {reference}
            </b>
            <Button variant="ghost" onClick={copy} className="min-h-[34px] rounded-lg px-3 text-sm">
              {copied ? c.copied : c.copy}
            </Button>
          </dd>
        </div>
      </dl>
      <div className="flex flex-col gap-1 px-5 pb-4 text-[13.5px] text-muted">
        <span>{c.refHint}</span>
        <span className="text-warning">{c.sample}</span>
      </div>
    </div>
  );
}
