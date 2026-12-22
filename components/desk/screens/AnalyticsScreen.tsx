'use client';
// Analytics: the numbers that matter for cash on delivery. Sales and profit by day,
// the money funnel from visit to cash with what each step loses, best sellers,
// wilayas and traffic. Every block can be questioned with the assistant.
import { useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { analyticsCopy } from '@/content/desk/more';
import { costOf, customerById, productById, subtotalOf } from '@/lib/desk/data';
import { ordersOf, trafficOf, useDesk, visitsOf, type LiveOrder } from '@/lib/desk/store';
import { wilayaName } from '@/lib/desk/wilayas';
import { SmartLink } from '@/components/ui/SmartLink';
import { useDeskUi } from '../DeskProvider';
import { BASE } from '../nav';
import { IcSparkle } from '../icons-extra';
import { btn, Empty, fill, money, num, PageHead, pct, Screen, Thumb } from '../ui';

const SOLD = (o: LiveOrder) => o.status !== 'cancelled' && o.status !== 'toConfirm';

export function AnalyticsScreen() {
  const { c, lang } = useCopy(analyticsCopy);
  const { ask } = useDeskUi();
  const s = useDesk();
  const [range, setRange] = useState<7 | 14>(7);
  const all = ordersOf(s);
  const inRange = (o: LiveOrder, from: number, to: number) => o.daysAgo >= from && o.daysAgo < to;
  const cur = all.filter((o) => inRange(o, 0, range));
  const prev = range === 7 ? all.filter((o) => inRange(o, 7, 14)) : null;

  const totals = (list: LiveOrder[], from: number) => {
    const sold = list.filter(SOLD);
    const sales = sold.reduce((a, o) => a + subtotalOf(o), 0);
    const profit = sold.filter((o) => o.status !== 'returned').reduce((a, o) => a + subtotalOf(o) - costOf(o), 0);
    const visits = visitsOf(s)
      .slice(14 - from - range, 14 - from)
      .reduce((a, b) => a + b, 0);
    return { sales, profit, orders: list.length, visits };
  };
  const t = totals(cur, 0);
  const p = prev ? totals(prev, 7) : null;
  const delta = (a: number, b?: number) => (b ? (a - b) / b : null);

  // per day, oldest first
  const days = Array.from({ length: range }, (_, i) => {
    const d = range - 1 - i;
    const list = all.filter((o) => o.daysAgo === d && SOLD(o));
    return {
      d,
      sales: list.reduce((a, o) => a + subtotalOf(o), 0),
      profit: list.filter((o) => o.status !== 'returned').reduce((a, o) => a + subtotalOf(o) - costOf(o), 0),
      orders: all.filter((o) => o.daysAgo === d).length,
    };
  });

  // funnel
  const placed = cur.length;
  const lost = cur.filter((o) => o.status === 'cancelled');
  const waiting = cur.filter((o) => o.status === 'toConfirm');
  const confirmed = cur.filter((o) => o.status !== 'cancelled' && o.status !== 'toConfirm');
  const returned = cur.filter((o) => o.status === 'returned');
  const delivered = cur.filter((o) => o.status === 'delivered');
  const onWay = confirmed.length - returned.length - delivered.length;
  const sum = (l: LiveOrder[]) => l.reduce((a, o) => a + subtotalOf(o), 0);

  // best sellers
  const by: Record<string, { units: number; sales: number }> = {};
  for (const o of cur.filter(SOLD))
    for (const it of o.items) {
      const pr = productById(it.product);
      by[it.product] = {
        units: (by[it.product]?.units ?? 0) + it.qty,
        sales: (by[it.product]?.sales ?? 0) + it.qty * (it.price ?? pr.price),
      };
    }
  const best = Object.entries(by)
    .sort((a, b) => b[1].sales - a[1].sales)
    .slice(0, 5);
  const bestMax = best[0]?.[1].sales ?? 1;

  // wilayas
  const wil: Record<number, { n: number; conf: number; shipped: number; deliv: number }> = {};
  for (const o of cur) {
    const w = customerById(o.customer).wilaya;
    const r = (wil[w] ??= { n: 0, conf: 0, shipped: 0, deliv: 0 });
    r.n++;
    if (o.status !== 'cancelled' && o.status !== 'toConfirm') r.conf++;
    if (o.status === 'delivered' || o.status === 'returned') r.shipped++;
    if (o.status === 'delivered') r.deliv++;
  }
  const wilRows = Object.entries(wil)
    .sort((a, b) => b[1].n - a[1].n)
    .slice(0, 8);
  const traffic = trafficOf(s);
  const trafficTotal = traffic.reduce((a, x) => a + x.visits, 0);

  if (!all.length && !trafficTotal)
    return (
      <Screen>
        <PageHead title={c.title} />
        <Empty title={c.none} text={c.noneP} />
      </Screen>
    );

  return (
    <Screen>
      <PageHead
        title={c.title}
        actions={
          <div role="group" className="flex rounded-lg bg-mist p-0.5">
            {([7, 14] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={range === r}
                onClick={() => setRange(r)}
                className={cn('h-9 rounded-md px-3 text-[14px]', range === r ? 'bg-white font-medium shadow-sm' : 'text-slate hover:text-ink')}
              >
                {r === 7 ? c.d7 : c.d14}
              </button>
            ))}
          </div>
        }
      />

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
        <Kpi label={c.sales} value={money(t.sales, lang)} d={delta(t.sales, p?.sales)} lang={lang} />
        <Kpi label={c.profit} value={money(t.profit, lang)} d={delta(t.profit, p?.profit)} lang={lang} />
        <Kpi label={c.orders} value={num(t.orders, lang)} d={delta(t.orders, p?.orders)} lang={lang} />
        <Kpi label={c.visits} value={num(t.visits, lang)} d={delta(t.visits, p?.visits)} lang={lang} />
      </dl>
      {p && <p className="mt-2 text-[12.5px] text-muted">{c.vsPrev}</p>}

      <section className="mt-6">
        <Chart days={days} lang={lang} labels={[c.sales, c.profit, c.orders]} />
        <p className="mt-2 text-[12.5px] text-muted">{c.profitNote}</p>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <h2 className="text-[17px] font-semibold">{c.leakT}</h2>
          <p className="mt-0.5 text-[14px] text-muted">{c.leakP}</p>
          <ol className="mt-4 flex flex-col">
            <Step label={c.fVisits} value={num(t.visits, lang)} w={1} />
            <Gap text={fill(c.fConv, { p: pct(placed / Math.max(1, t.visits), lang, 1) })} quiet />
            <Step label={c.fOrders} value={`${num(placed, lang)} · ${money(sum(cur), lang)}`} w={0.82} />
            <Gap
              text={fill(c.lostCancel, {
                n: lost.length + waiting.length,
                m: money(sum(lost) + sum(waiting), lang),
              })}
            />
            <Step label={c.fConfirmed} value={`${num(confirmed.length, lang)} · ${money(sum(confirmed), lang)}`} w={0.82 * (confirmed.length / Math.max(1, placed))} />
            <Gap text={fill(c.lostReturn, { n: returned.length, m: money(sum(returned), lang) }) + (onWay > 0 ? ` · ${fill(c.onWay, { n: onWay })}` : '')} />
            <Step label={c.fDelivered} value={`${num(delivered.length, lang)} · ${money(sum(delivered), lang)}`} w={0.82 * (delivered.length / Math.max(1, placed))} strong />
          </ol>
          {waiting.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-wash/60 px-4 py-3">
              <p className="flex gap-2 text-[14.5px]">
                <IcSparkle size={15} className="mt-1 flex-none text-brand" />
                {fill(s.sample ? c.leakAi : c.leakAiShort, {
                  n: waiting.length,
                  r: waiting.filter((o) => o.wa === 'read').length,
                })}
              </p>
              <SmartLink href={`${BASE}/orders/confirm`} className={btn('ghost', 'sm')}>
                {c.leakAiBtn}
              </SmartLink>
            </div>
          )}
        </div>
        <div>
          <h2 className="text-[17px] font-semibold">{c.best}</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {best.map(([id, v]) => {
              const pr = productById(id);
              return (
                <li key={id} className="flex items-center gap-3">
                  <Thumb product={pr} size={40} className="rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="flex justify-between gap-3 text-[14.5px]">
                      <span className="truncate">{pr.name[lang]}</span>
                      <span className="tabular-nums">{money(v.sales, lang)}</span>
                    </span>
                    <span className="mt-1 flex items-center gap-2">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-track">
                        <span className="block h-full rounded-full bg-brand" style={{ width: `${(v.sales / bestMax) * 100}%` }} />
                      </span>
                      <span className="w-16 text-end text-[12.5px] text-muted">{fill(c.units, { n: v.units })}</span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mt-10 grid gap-8 pb-10 lg:grid-cols-2">
        <div>
          <h2 className="text-[17px] font-semibold">{c.wilayas}</h2>
          <table className="mt-3 w-full text-[14.5px]">
            <thead>
              <tr className="border-b border-line text-[13px] text-muted">
                <th className="py-2 text-start font-normal">{c.colWilaya}</th>
                <th className="py-2 text-end font-normal">{c.colOrders}</th>
                <th className="py-2 text-end font-normal">{c.colConfirm}</th>
                <th className="py-2 text-end font-normal">{c.colDeliver}</th>
              </tr>
            </thead>
            <tbody>
              {wilRows.map(([w, r]) => (
                <tr key={w} className="border-b border-line last:border-0">
                  <td className="py-2">{wilayaName(Number(w), lang)}</td>
                  <td className="py-2 text-end tabular-nums">{r.n}</td>
                  <td className="py-2 text-end tabular-nums">{pct(r.conf / r.n, lang)}</td>
                  <td className={cn('py-2 text-end tabular-nums', r.shipped && r.deliv / r.shipped < 0.7 && 'text-[#B45309]')}>{r.shipped ? pct(r.deliv / r.shipped, lang) : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-semibold">{c.traffic}</h2>
            <button type="button" onClick={() => ask(tr(aiCopy.sSales, lang))} className="flex items-center gap-1.5 text-[14px] font-medium text-brand hover:underline">
              <IcSparkle size={14} />
              {c.ask}
            </button>
          </div>
          <ul className="mt-4 flex flex-col gap-3">
            {traffic.map((x) => (
              <li key={x.id}>
                <span className="flex justify-between text-[14.5px]">
                  <span>{c[`src_${x.id}` as keyof typeof c]}</span>
                  <span className="text-muted tabular-nums">
                    {num(x.visits, lang)} · {pct(x.visits / trafficTotal, lang)}
                  </span>
                </span>
                <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-track">
                  <span className="block h-full rounded-full bg-ink/70" style={{ width: `${(x.visits / traffic[0]!.visits) * 100}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Screen>
  );
}

function Kpi({ label, value, d, lang }: { label: string; value: string; d: number | null; lang: 'en' | 'fr' | 'ar' }) {
  return (
    <div>
      <dt className="text-[13.5px] text-muted">{label}</dt>
      <dd className="mt-1 text-[clamp(1.35rem,1.1rem+0.7vw,1.75rem)] font-semibold tracking-[-0.01em] tabular-nums">{value}</dd>
      {d !== null && (
        <dd className={cn('text-[13px] tabular-nums', d >= 0 ? 'text-success' : 'text-danger-strong')}>
          <span dir="ltr">
            {d >= 0 ? '+' : ''}
            {pct(d, lang)}
          </span>
        </dd>
      )}
    </div>
  );
}

function Step({ label, value, w, strong }: { label: string; value: string; w: number; strong?: boolean }) {
  return (
    <li className="flex items-center gap-3">
      <span className="w-[42%] max-w-[260px]">
        <span
          className="block h-9 rounded-md transition-[width] duration-500"
          style={{
            width: `${Math.max(4, w * 100)}%`,
            background: strong ? 'var(--color-ink)' : 'var(--color-brand)',
            opacity: strong ? 1 : 0.35 + w * 0.65,
          }}
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-medium">{label}</span>
        <span className="block text-[13.5px] text-muted tabular-nums">{value}</span>
      </span>
    </li>
  );
}

function Gap({ text, quiet }: { text: string; quiet?: boolean }) {
  return (
    <li className={cn('my-1 ms-[calc(min(42%,260px)+12px)] text-[13px]', quiet ? 'text-muted' : 'text-[#B45309]')} aria-label={text}>
      {text}
    </li>
  );
}

function Chart({ days, lang, labels }: { days: { d: number; sales: number; profit: number; orders: number }[]; lang: 'en' | 'fr' | 'ar'; labels: [string, string, string] }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...days.map((x) => x.sales), 1);
  const top = Math.ceil(max / 20000) * 20000;
  const H = 200;
  const date = (d: number) => new Date(Date.now() - d * 864e5).toLocaleDateString(lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-GB', { day: 'numeric', month: 'short' });
  const h = hover !== null ? days[hover] : null;
  return (
    <div className="relative">
      <div className="mb-3 flex gap-4 text-[13px] text-slate">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-brand/25" />
          {labels[0]}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-brand" />
          {labels[1]}
        </span>
      </div>
      <div className="relative flex h-[200px] items-end gap-[clamp(4px,1vw,12px)] border-b border-line" onMouseLeave={() => setHover(null)}>
        {[0.5, 1].map((g) => (
          <span key={g} className="pointer-events-none absolute inset-x-0 border-t border-dashed border-line" style={{ bottom: H * g }}>
            <span className="absolute -top-2.5 end-0 bg-canvas ps-1 text-[11.5px] text-muted tabular-nums">{money(top * g, lang)}</span>
          </span>
        ))}
        {days.map((x, i) => (
          <button
            key={x.d}
            type="button"
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            aria-label={`${date(x.d)}: ${money(x.sales, lang)}`}
            className="relative flex h-full flex-1 items-end justify-center"
          >
            <span className={cn('relative w-full max-w-[44px] rounded-t-[4px] bg-brand/25 transition-colors', hover === i && 'bg-brand/40')} style={{ height: (x.sales / top) * H }}>
              <span className="absolute inset-x-0 bottom-0 rounded-t-[4px] bg-brand" style={{ height: (x.profit / top) * H }} />
            </span>
          </button>
        ))}
      </div>
      <div className="mt-1.5 flex gap-[clamp(4px,1vw,12px)]">
        {days.map((x, i) => (
          <span key={x.d} className={cn('flex-1 text-center text-[11.5px] text-muted', days.length > 7 && i % 2 === 1 && 'max-sm:invisible')}>
            {date(x.d)}
          </span>
        ))}
      </div>
      {h && (
        <div
          className="pointer-events-none absolute top-8 z-10 rounded-lg bg-ink px-3 py-2 text-[13px] text-white shadow-lg"
          style={{
            insetInlineStart: `min(calc(${((hover! + 0.5) / days.length) * 100}% + 12px), calc(100% - 170px))`,
          }}
        >
          <p className="font-medium">{date(h.d)}</p>
          <p className="tabular-nums">
            {labels[0]}: {money(h.sales, lang)}
          </p>
          <p className="tabular-nums">
            {labels[1]}: {money(h.profit, lang)}
          </p>
          <p className="tabular-nums">
            {labels[2]}: {h.orders}
          </p>
        </div>
      )}
    </div>
  );
}
