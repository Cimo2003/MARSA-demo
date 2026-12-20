import type { ChangeEvent } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Field, Input } from '@/components/ui/Field';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import type { Billing, BillingField, BillingType, PlanCopy } from './types';

interface BillingDetailsProps {
  billing: Billing;
  /** The name shown while the person hasn't edited it. */
  defaultName: string;
  errors: BillingField[];
  /** Shown after picking a bank transfer, which switches billing to Company. */
  showBankNote: boolean;
  onType: (type: BillingType) => void;
  onField: (field: BillingField, value: string) => void;
  c: PlanCopy;
}

/** Who the invoices are made out to: an individual or a company (NIF, RC). */
export function BillingDetails({
  billing,
  defaultName,
  errors,
  showBankNote,
  onType,
  onField,
  c,
}: BillingDetailsProps) {
  const isCompany = billing.type === 'company';
  const bind = (field: BillingField) => ({
    value: field === 'bName' ? (billing.bName ?? defaultName) : billing[field],
    invalid: errors.includes(field),
    onChange: (e: ChangeEvent<HTMLInputElement>) => onField(field, e.target.value),
  });

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line bg-white px-5 py-[22px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-lg font-semibold">{c.billH}</span>
          <span className="text-sm text-muted">{c.billP}</span>
        </div>
        <SegmentedControl
          label={c.billH}
          value={billing.type}
          onChange={onType}
          options={[
            { value: 'person', label: c.tPerson },
            { value: 'company', label: c.tCompany },
          ]}
          className="[&>button]:px-3.5"
        />
      </div>

      {showBankNote && isCompany && (
        <Alert tone="info" className="rounded-[9px] px-3 py-2.5 text-sm">
          {c.bankCo}
        </Alert>
      )}

      {isCompany ? (
        <>
          <Field label={c.bCo}>
            <Input autoComplete="organization" {...bind('bCo')} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={c.bNif} hint={c.bNifHint}>
              <Input
                dir="ltr"
                inputMode="numeric"
                placeholder="000000000000000"
                {...bind('bNif')}
                onChange={(e) => onField('bNif', e.target.value.replace(/[^\d ]/g, '').slice(0, 24))}
              />
            </Field>
            <Field label={c.bRc}>
              <Input dir="ltr" {...bind('bRc')} />
            </Field>
          </div>
        </>
      ) : (
        <Field label={c.bName}>
          <Input autoComplete="name" {...bind('bName')} />
        </Field>
      )}

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <Field label={c.bWil}>
          <Input placeholder={c.bWilPh} {...bind('bWil')} />
        </Field>
        <Field label={c.bAddr}>
          <Input autoComplete="street-address" placeholder={c.bAddrPh} {...bind('bAddr')} />
        </Field>
      </div>
    </div>
  );
}
