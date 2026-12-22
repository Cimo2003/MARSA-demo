'use client';
// Home: the morning brief, what needs the merchant now, today's numbers, setup guide.
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { deskStore } from '@/lib/demo-store';
import { STORE_DOMAIN } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { productsCopy } from '@/content/desk/products';
import { aiCopy } from '@/content/desk/assistant';
import { homeCopy } from '@/content/desk/home';
import { customerById, PRODUCTS, productById, VISITS } from '@/lib/desk/data';
import { confirmQueue, dayTotals, ordersOf, pixelOn, soldBy, stockOf, useDesk } from '@/lib/desk/store';
import { SmartLink } from '@/components/ui/SmartLink';
import { ActivityList } from '../ActivityList';
import { useDeskUi } from '../DeskProvider';
import { BASE } from '../nav';
import { IcArrowNext, IcBag, IcBox, IcCheck, IcCopy, IcSparkle, IcTruck, IcWarning } from '../icons-extra';
import { btn, fill, money, num, pct, Screen, Spark, Thumb, useNow, useToast, runsOutText } from '../ui';

function Need({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  action: ReactNode;
}) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3.5">
      <span className="grid size-10 flex-none place-items-center rounded-xl bg-white text-slate shadow-[0_0_0_1px_var(--color-line)]">{icon}</span>
      <span className="min-w-0 flex-1 basis-[200px]">
        <span className="block text-[15.5px] leading-snug font-medium">{title}</span>
        <span className="block text-[13.5px] text-muted">{text}</span>
      </span>
      <span className="flex-none max-sm:ms-14">{action}</span>
    </li>
  );
}

function Kpi({ label, value, delta, data }: { label: string; value: string; delta?: string; data?: readonly number[] }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 py-1">
      <span className="text-[13px] text-muted">{label}</span>
      <span className="text-[22px] leading-tight font-semibold tracking-[-0.01em] tabular-nums">{value}</span>
      {delta && (
        <span dir="ltr" className={cn('self-start text-[12.5px] tabular-nums', delta.startsWith('-') ? 'text-danger-strong' : 'text-success')}>
          {delta}
        </span>
      )}
      {data && <Spark data={data} className="mt-1 h-8" />}
    </div>
  );
}

export function HomeScreen() {
  const { c, lang, demo: state } = useCopy(homeCopy, { personalized: true });
  const { ask } = useDeskUi();
  const s = useDesk();
  const now = useNow(60000);
  const [toast, toastNode] = useToast();
  const [showSteps, setShowSteps] = useState(false);
  const orders = ordersOf(s);
  const today = dayTotals(orders, 0);
  const yest = dayTotals(orders, 1);
  const queue = confirmQueue(orders);
  const ready = orders.filter((o) => o.status === 'ready');
  const dup = orders.find((o) => o.duplicateOf && o.status === 'toConfirm');
  const noPhoto = PRODUCTS.filter((p) => p.missing.includes('photo'));
  const caftan = stockOf(s, 'p2');
  // Same forecast as the Stock tab: last 7 days of sales.
  const caftanSold = soldBy(orders, 7).p2 ?? 0;
  const caftanDays = caftanSold ? caftan / (caftanSold / 7) : Infinity;
  const caftanWhen = runsOutText(caftan, caftanSold, {
    soldOut: tr(productsCopy.soldOut, lang),
    notSelling: tr(productsCopy.notSelling, lang),
    runsOut: tr(productsCopy.runsOut, lang),
    runsOut1: tr(productsCopy.runsOut1, lang),
  });
  const store = deskStore(state);

  // Series for the sparklines, oldest first.
  const days = Array.from({ length: 14 }, (_, i) => dayTotals(orders, 13 - i));
  const last7 = orders.filter((o) => o.daysAgo < 7 && o.status !== 'toConfirm');
  const confirmRate = last7.filter((o) => o.status !== 'cancelled').length / Math.max(1, last7.length);

  const hour = now ? new Date(now).getHours() : null;
  const greet = hour === null ? c.hello : hour < 12 ? c.morning : hour < 18 ? c.afternoon : c.evening;
  const dateLine = now
    ? new Intl.DateTimeFormat(lang === 'ar' ? 'ar-DZ-u-nu-latn' : lang === 'fr' ? 'fr-DZ' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(now)
    : '\u00a0';

  const pixelsDone = pixelOn(s, 'snapchat') || pixelOn(s, 'google');
  const steps = [
    ['st1', true],
    ['st2', true],
    ['st3', true],
    ['st4', true],
    ['st5', pixelsDone],
    ['st6', true],
  ] as const;
  const doneCount = steps.filter(([, d]) => d).length;

  const needs: ReactNode[] = [];
  if (queue.length)
    needs.push(
      <Need
        key="confirm"
        icon={<IcBag size={19} />}
        title={fill(c.nConfirmT, { n: queue.length })}
        text={fill(c.nConfirmP, { k: queue.filter((o) => o.wa === 'noReply').length })}
        action={
          <SmartLink href={`${BASE}/orders/confirm`} className={btn('dark', 'sm')}>
            {c.nConfirmA}
          </SmartLink>
        }
      />,
    );
  if (ready.length)
    needs.push(
      <Need
        key="ship"
        icon={<IcTruck size={19} />}
        title={fill(c.nShipT, { n: ready.length })}
        text={c.nShipP}
        action={
          <button type="button" className={btn('ghost', 'sm')} onClick={() => ask(tr(aiCopy.sShip, lang))}>
            <IcSparkle size={15} className="text-brand" />
            {c.nShipA}
          </button>
        }
      />,
    );
  if (caftan > 0 && caftanDays <= 7)
    needs.push(
      <Need
        key="stock"
        icon={<Thumb product={productById('p2')} size={40} className="rounded-xl" />}
        title={fill(c.nStockT, { n: caftan })}
        text={fill(c.nStockP, { w: caftanSold, when: caftanWhen })}
        action={
          <SmartLink href={`${BASE}/products?product=p2`} className={btn('ghost', 'sm')}>
            {c.nStockA}
          </SmartLink>
        }
      />,
    );
  if (dup)
    needs.push(
      <Need
        key="dup"
        icon={<IcWarning size={19} className="text-[#B45309]" />}
        title={c.nDupT}
        text={fill(c.nDupP, { name: customerById(dup.customer).name })}
        action={
          <button type="button" className={btn('ghost', 'sm')} onClick={() => ask(tr(aiCopy.sRisky, lang))}>
            <IcSparkle size={15} className="text-brand" />
            {c.nDupA}
          </button>
        }
      />,
    );
  needs.push(
    <Need
      key="photo"
      icon={<IcBox size={19} />}
      title={fill(c.nPhotoT, { n: noPhoto.length })}
      text={c.nPhotoP}
      action={
        <SmartLink href={`${BASE}/products?add=photo`} className={btn('ghost', 'sm')}>
          {c.nPhotoA}
        </SmartLink>
      }
    />,
  );

  const deltaPct = (a: number, b: number) => (b ? `${a >= b ? '+' : ''}${pct((a - b) / b, lang)}` : undefined);

  return (
    <Screen>
      <div className="flex flex-col gap-1">
        <p className="text-[14px] text-muted" suppressHydrationWarning>
          {dateLine}
        </p>
        <h1 className="text-[clamp(1.6rem,1.2rem+1.1vw,2.2rem)] leading-tight font-semibold tracking-[-0.02em]" suppressHydrationWarning>
          {greet}
        </h1>
      </div>

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-10">
          {/* morning brief */}
          <section className="flex gap-3.5">
            <span className="mt-0.5 grid size-8 flex-none place-items-center rounded-lg bg-brand-wash text-brand">
              <IcSparkle size={17} />
            </span>
            <div>
              <h2 className="text-[13px] font-medium text-brand">{c.brief}</h2>
              <p className="mt-1 max-w-[62ch] text-[17px] leading-relaxed text-ink">
                {queue.length || ready.length
                  ? fill(c.briefTxt, { y: yest.orders, ys: money(yest.sales, lang), c: queue.length, r: ready.length }) +
                    (caftan > 0 && caftanDays <= 7 ? fill(c.briefStock, { when: caftanWhen }) : '')
                  : fill(c.briefDone, { s: money(today.sales, lang) })}
              </p>
            </div>
          </section>

          {/* needs you */}
          <section aria-labelledby="needs-h">
            <h2 id="needs-h" className="flex items-baseline gap-2 text-[17px] font-semibold">
              {c.needs}
              <span className="text-[14px] font-normal text-muted tabular-nums">{needs.length}</span>
            </h2>
            {needs.length ? <ul className="mt-1 divide-y divide-line">{needs}</ul> : <p className="mt-3 text-muted">{c.allClear}</p>}
          </section>

          {/* today */}
          <section aria-labelledby="today-h">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="today-h" className="text-[17px] font-semibold">
                {c.today}
              </h2>
              <SmartLink href={`${BASE}/analytics`} className="flex items-center gap-1 text-[14px] text-muted no-underline hover:text-ink">
                {c.seeAnalytics}
                <IcArrowNext size={15} />
              </SmartLink>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-5 sm:grid-cols-4">
              <Kpi label={c.kOrders} value={num(today.orders, lang)} delta={deltaPct(today.orders, yest.orders)} data={days.map((d) => d.orders)} />
              <Kpi label={c.kSales} value={money(today.sales, lang)} delta={deltaPct(today.sales, yest.sales)} data={days.map((d) => d.sales)} />
              <Kpi label={c.kProfit} value={money(today.profit, lang)} data={days.map((d) => d.profit)} />
              <Kpi label={c.kVisits} value={num(VISITS[VISITS.length - 1]!, lang)} data={VISITS} />
            </div>
            <p className="mt-4 text-[13px] text-muted">
              {c.kConfirm}: <span className="font-medium text-ink tabular-nums">{pct(confirmRate, lang)}</span>
            </p>
          </section>
        </div>

        <aside className="flex flex-col gap-8">
          {/* setup guide */}
          {doneCount < 6 && (
            <section className="rounded-xl bg-white p-4 shadow-[0_0_0_1px_var(--color-line)]">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-[15px] font-semibold">{c.setup}</h2>
                <span className="text-[13px] text-muted">{fill(c.setupN, { n: doneCount })}</span>
              </div>
              <div className="mt-2.5 flex gap-1">
                {steps.map(([k, d]) => (
                  <span key={k} className={cn('h-1.5 flex-1 rounded-full', d ? 'bg-success' : 'bg-track')} />
                ))}
              </div>
              {steps
                .filter(([, d]) => !d)
                .map(([k]) => (
                  <div key={k} className="mt-4">
                    <p className="text-[14.5px] font-medium">{c[k]}</p>
                    <p className="mt-0.5 text-[13.5px] text-muted">{c.st5P}</p>
                    <SmartLink href={`${BASE}/marketing?tab=pixels`} className={cn(btn('dark', 'sm'), 'mt-3')}>
                      {c.st5A}
                    </SmartLink>
                  </div>
                ))}
              <button type="button" onClick={() => setShowSteps((v) => !v)} className="mt-3 text-[13px] text-muted hover:text-ink">
                {showSteps ? c.hideDone : c.showDone}
              </button>
              {showSteps && (
                <ul className="mt-2 flex flex-col gap-1.5">
                  {steps
                    .filter(([, d]) => d)
                    .map(([k]) => (
                      <li key={k} className="flex items-center gap-2 text-[13.5px] text-muted">
                        <IcCheck size={14} className="text-success" />
                        {c[k]}
                      </li>
                    ))}
                </ul>
              )}
            </section>
          )}

          {/* store link */}
          <section>
            <h2 className="text-[15px] font-semibold">{c.share}</h2>
            <div className="mt-2.5 flex items-center gap-2 rounded-lg bg-white py-1.5 ps-3 pe-1.5 shadow-[0_0_0_1px_var(--color-line)]">
              <span className="size-2 flex-none rounded-full bg-success" title={c.live} />
              <span dir="ltr" className="min-w-0 flex-1 truncate text-[14px]">
                {store.slug + STORE_DOMAIN}
              </span>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(`https://${store.slug}${STORE_DOMAIN}`).catch(() => {});
                  toast(lang === 'ar' ? 'تم النسخ' : lang === 'fr' ? 'Copié' : 'Copied');
                }}
                aria-label="Copy"
                className="grid size-8 place-items-center rounded-md text-muted hover:bg-mist hover:text-ink"
              >
                <IcCopy size={16} />
              </button>
            </div>
            <SmartLink href="/editor" className="mt-2.5 inline-flex items-center gap-1 text-[14px] text-brand no-underline hover:underline">
              {c.edit}
              <IcArrowNext size={15} />
            </SmartLink>
          </section>

          {/* activity */}
          <section>
            <div className="flex items-baseline justify-between">
              <h2 className="text-[15px] font-semibold">{c.activity}</h2>
              <SmartLink href={`${BASE}/assistant?tab=activity`} className="text-[13.5px] text-muted no-underline hover:text-ink">
                {c.allActivity}
              </SmartLink>
            </div>
            <div className="mt-1">
              <ActivityList limit={5} />
            </div>
          </section>
        </aside>
      </div>
      {toastNode}
    </Screen>
  );
}
