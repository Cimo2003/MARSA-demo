'use client';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { currentStore, demo, fullName, useDemo, type PlanId } from '@/lib/demo-store';
import { formatMoney, joinList, tr } from '@/lib/i18n';
import { STORE_DOMAIN } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { PLAN_PRICES, planNames } from '@/content/common';
import { PAYMENT_METHODS, planCopy, type PaymentMethod } from '@/content/plan';
import { ChevronNextIcon, WhatsAppIcon } from '@/components/icons';
import { AppShell, SplitLayout } from '@/components/layout/AppShell';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { SelectMenu } from '@/components/ui/SelectMenu';
import { StepProgress } from '@/components/ui/StepProgress';
import { TitleBlock } from '@/components/ui/TitleBlock';
import { BillingDetails } from './BillingDetails';
import { OrderSummary } from './OrderSummary';
import { PaymentSent } from './PaymentSent';
import { PlanOptions } from './PlanOptions';
import { ReceiptUpload } from './ReceiptUpload';
import { TransferDetails } from './TransferDetails';
import { EMPTY_BILLING, REQUIRED_FIELDS, type Billing, type BillingField, type Receipt } from './types';

type Stage = 'plan' | 'pay' | 'done';

const MAX_RECEIPT_BYTES = 5 * 1048576;

/** Step 2 of onboarding: pick a plan, pay by transfer, upload the receipt. */
export function PlanScreen() {
  const slugFromUrl = useSearchParams().get('store');
  const state = useDemo();
  const store = currentStore(state, slugFromUrl);
  const { c, lang } = useCopy(planCopy, { personalized: true, storeName: store.name });

  const [stage, setStage] = useState<Stage>('plan');
  const [plan, setPlan] = useState<PlanId>('Growth');
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  const [billing, setBilling] = useState<Billing>(EMPTY_BILLING);
  const [billingErrors, setBillingErrors] = useState<BillingField[]>([]);
  const [bankNote, setBankNote] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState('');

  // Free the image preview when it is replaced or the page is left.
  useEffect(() => {
    const url = receipt?.previewUrl;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [receipt]);

  const defaultName = fullName(state);
  const billingValue = (f: BillingField) => (f === 'bName' ? (billing.bName ?? defaultName) : billing[f]);
  const missing = REQUIRED_FIELDS[billing.type].filter((f) => !billingValue(f).trim());
  const reference = 'MARSA-' + store.slug.toUpperCase();
  const price = formatMoney(PLAN_PRICES[plan], lang);
  const isCompany = billing.type === 'company';

  function pickMethod(m: PaymentMethod) {
    setMethod(m);
    // Bank transfers are for companies: switch billing over and say so.
    if (m === 'bank') {
      setBankNote(billing.type !== 'company');
      setBilling((b) => ({ ...b, type: 'company' }));
    } else setBankNote(false);
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_RECEIPT_BYTES) return setError(c.errBig);
    setReceipt({
      name: file.name,
      size: file.size,
      previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : '',
    });
    setError('');
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    setBillingErrors(missing);
    if (!receipt) return setError(c.errFile);
    if (missing.length)
      return setError(
        `${c.errBill} ${joinList(
          missing.map((k) => c[k]),
          lang,
        )}.`,
      );
    demo.setPlan(store.slug, plan, 'checking');
    setError('');
    setStage('done');
  }

  const backToPlans = () => {
    setStage('plan');
    setError('');
  };

  const main = (
    <main className="flex justify-center px-[clamp(20px,5vw,80px)] py-[clamp(28px,5vw,64px)]">
      <div className="w-full max-w-[600px]">
        {stage !== 'done' && (
          <div className="pb-7">
            <StepProgress label={c.stepOf} name={c.stepName} step={2} total={2} />
          </div>
        )}

        {stage === 'plan' && (
          <div className="flex flex-col gap-[26px]">
            <TitleBlock as="h1" size="lg" title={c.h1Plan} lede={c.ledePlan} />
            <PlanOptions value={plan} onChange={setPlan} c={c} lang={lang} />
            <p className="-mt-2.5 flex items-start gap-2 text-sm text-muted">
              <WhatsAppIcon size={16} className="mt-0.5" />
              <span>{c.waNote}</span>
            </p>
            <div>
              <Button size="lg" className="px-7" onClick={() => setStage('pay')}>
                {c.toPay}
                <ChevronNextIcon size={16} />
              </Button>
            </div>
          </div>
        )}

        {stage === 'pay' && (
          <form onSubmit={submit} noValidate className="flex flex-col gap-[26px]">
            <TitleBlock as="h1" size="lg" title={c.h1Pay} lede={c.ledePay} />
            <div className="flex flex-col gap-2">
              <span id="pm-label" className="text-[14.5px] font-medium">
                {c.howPay}
              </span>
              <SelectMenu
                labelledBy="pm-label"
                value={method}
                onChange={pickMethod}
                placeholder={c.pickMethod}
                options={PAYMENT_METHODS.map((m) => ({ value: m.id, label: c[m.name] }))}
              />
            </div>

            {method ? (
              <>
                <TransferDetails method={method} amount={price} reference={reference} c={c} />
                <ReceiptUpload receipt={receipt} onFile={onFile} c={c} />
                <BillingDetails
                  billing={billing}
                  defaultName={defaultName}
                  errors={billingErrors}
                  showBankNote={bankNote}
                  c={c}
                  onType={(type) => {
                    setBilling((b) => ({ ...b, type }));
                    setBankNote(false);
                    setBillingErrors([]);
                  }}
                  onField={(field, value) => {
                    setBilling((b) => ({ ...b, [field]: value }));
                    setBillingErrors((errs) => errs.filter((x) => x !== field));
                  }}
                />
                {error && <Alert>{error}</Alert>}
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit" size="lg" className="px-7">
                    {c.sendReceipt}
                  </Button>
                  <Button variant="ghost" size="lg" className="px-5 font-normal" onClick={backToPlans}>
                    {c.back}
                  </Button>
                  <span className="text-sm text-muted">{c.noCash}</span>
                </div>
              </>
            ) : (
              <div>
                <Button variant="ghost" size="lg" className="px-5 font-normal" onClick={backToPlans}>
                  {c.back}
                </Button>
              </div>
            )}
          </form>
        )}

        {stage === 'done' && (
          <PaymentSent
            c={c}
            onSendAnother={() => {
              setStage('pay');
              setReceipt(null);
              setError('');
            }}
          />
        )}
      </div>
    </main>
  );

  const invoiceTo = (isCompany ? billing.bCo : billingValue('bName')).trim() || '—';
  const invoiceSub = isCompany && billing.bNif.trim() ? 'NIF ' + billing.bNif.trim() : billing.bWil;

  return (
    <AppShell>
      <SplitLayout
        ratio="wideMain"
        main={main}
        aside={
          <OrderSummary
            storeName={store.name}
            storeAddress={store.slug + STORE_DOMAIN}
            planName={tr(planNames[plan], lang)}
            total={price}
            invoiceTo={invoiceTo}
            invoiceSub={invoiceSub}
            c={c}
          />
        }
      />
    </AppShell>
  );
}
