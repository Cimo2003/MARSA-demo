'use client';
// Delivery: parcels on the way, what customers pay per zone and wilaya, the merchant's
// own courier accounts, and cash the couriers owe.
import { useState } from 'react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { deliveryCopy } from '@/content/desk/more';
import { COURIERS, customerById, PAYOUTS, totalOf } from '@/lib/desk/data';
import { desk, ordersOf, useDesk, type DeliveryPrice } from '@/lib/desk/store';
import { WILAYAS, ZONE_PRICES, wilayaName, type Zone } from '@/lib/desk/wilayas';
import { SmartLink } from '@/components/ui/SmartLink';
import { BASE } from '../nav';
import { IcCheck } from '../icons-extra';
import { btn, Empty, fill, money, num, PageHead, pct, Screen, Sheet, useTab, useToast, when } from '../ui';

const TABS = ['parcels', 'prices', 'couriers', 'payouts'] as const;
const ZONES: Zone[] = ['capital', 'north', 'highlands', 'south', 'far'];

export function DeliveryScreen() {
  const { c } = useCopy(deliveryCopy);
  const [tab, setTab] = useTab(TABS, 'parcels');
  const [toast, toastNode] = useToast();
  return (
    <Screen>
      <PageHead
        title={c.title}
        tabs={[
          { id: 'parcels', label: c.tShip },
          { id: 'prices', label: c.tPrices },
          { id: 'couriers', label: c.tCouriers },
          { id: 'payouts', label: c.tPayouts },
        ]}
        tab={tab}
        onTab={(t) => setTab(t as (typeof TABS)[number])}
      />
      {tab === 'parcels' && <Parcels />}
      {tab === 'prices' && <Prices onSaved={() => toast(c.saved)} />}
      {tab === 'couriers' && <Couriers onSaved={(m) => toast(m)} />}
      {tab === 'payouts' && <Payouts />}
      {toastNode}
    </Screen>
  );
}

function Parcels() {
  const { c, lang } = useCopy(deliveryCopy);
  const s = useDesk();
  const list = ordersOf(s)
    .filter((o) => o.status === 'shipped' || o.status === 'delivered' || o.status === 'returned')
    .slice(0, 24);
  const onWay = list.filter((o) => o.status === 'shipped');
  if (!list.length) return <Empty title={c.noParcels} text={c.noParcelsP} />;
  return (
    <div className="mt-6">
      <p className="text-[15px] text-slate">
        {fill(c.inTransit, {
          n: onWay.length,
          m: money(
            onWay.reduce((a, o) => a + totalOf(o), 0),
            lang,
          ),
        })}
      </p>
      <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
        <table className="w-full text-[14.5px]">
          <thead>
            <tr className="border-b border-line text-[13px] text-muted">
              <th className="px-4 py-2.5 text-start font-normal">{c.colParcel}</th>
              <th className="px-4 py-2.5 text-start font-normal">{c.colTo}</th>
              <th className="px-4 py-2.5 text-start font-normal">{c.colState}</th>
              <th className="px-4 py-2.5 text-end font-normal max-sm:hidden">{c.colCod}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((o) => {
              const cu = customerById(o.customer);
              const state = o.status === 'delivered' ? c.deliveredS : o.status === 'returned' ? c.returnedS : o.daysAgo >= 2 ? c.out : c.onWay;
              return (
                <tr key={o.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-2.5">
                    <SmartLink href={`${BASE}/orders?order=${o.id}`} className="font-medium text-ink no-underline hover:underline">
                      {o.id}
                    </SmartLink>
                    <span className="block font-mono text-[12.5px] text-muted">{o.tracking}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    {cu.name}
                    <span className="block text-[13px] text-muted">{wilayaName(cu.wilaya, lang)}</span>
                  </td>
                  <td className={cn('px-4 py-2.5', o.status === 'returned' ? 'text-danger-strong' : o.status === 'delivered' ? 'text-success' : 'text-ink')}>
                    {state}
                    <span className="block text-[13px] text-muted">{when(o.daysAgo, o.time, lang)}</span>
                  </td>
                  <td className="px-4 py-2.5 text-end tabular-nums max-sm:hidden">{money(totalOf(o), lang)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Prices({ onSaved }: { onSaved: () => void }) {
  const { c, lang } = useCopy(deliveryCopy);
  const s = useDesk();
  const [zone, setZone] = useState(() => Object.fromEntries(ZONES.map((z) => [z, s.zoneFees[z] ?? [...ZONE_PRICES[z]]])) as Record<Zone, DeliveryPrice>);
  const [one, setOne] = useState<Record<number, DeliveryPrice>>(s.wilayaFees);
  const [dirty, setDirty] = useState(false);
  const price = (w: number) => one[w] ?? zone[WILAYAS[w - 1]!.zone];
  const cell = 'h-9 w-24 rounded-md border border-edge bg-white px-2 text-end tabular-nums outline-none focus:border-brand';
  return (
    <div className="mt-6 max-w-[760px] pb-20">
      <p className="text-[14.5px] text-muted">{c.pricesLede}</p>
      <table className="mt-4 w-full text-[14.5px]">
        <thead>
          <tr className="border-b border-line text-[13px] text-muted">
            <th className="py-2 text-start font-normal">{c.zone}</th>
            <th className="py-2 text-end font-normal">{c.home}</th>
            <th className="py-2 text-end font-normal">{c.deskD}</th>
          </tr>
        </thead>
        <tbody>
          {ZONES.map((z) => (
            <tr key={z} className="border-b border-line">
              <td className="py-2">
                {c[`z_${z}` as keyof typeof c]}
                <span className="block text-[12.5px] text-muted">{fill(c.nWilayas, { n: WILAYAS.filter((w) => w.zone === z).length })}</span>
              </td>
              {[0, 1].map((i) => (
                <td key={i} className="py-2 text-end">
                  <input
                    type="number"
                    aria-label={`${c[`z_${z}` as keyof typeof c]} ${i ? c.deskD : c.home}`}
                    value={zone[z][i]}
                    onChange={(e) => {
                      const v = Number(e.target.value) || 0;
                      setZone((p) => ({ ...p, [z]: i ? [p[z][0], v] : [v, p[z][1]] }));
                      setDirty(true);
                    }}
                    className={cell}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <details className="group mt-6">
        <summary className="cursor-pointer text-[15px] font-medium text-brand">{c.allWilayas}</summary>
        <p className="mt-2 text-[13.5px] text-muted">{c.newNote}</p>
        <table className="mt-3 w-full text-[14px]">
          <tbody>
            {WILAYAS.map((w) => (
              <tr key={w.code} className="border-b border-line">
                <td className="py-1.5 text-muted tabular-nums">{w.code}</td>
                <td className="py-1.5">{wilayaName(w.code, lang)}</td>
                {[0, 1].map((i) => (
                  <td key={i} className="py-1.5 text-end">
                    <input
                      type="number"
                      aria-label={`${wilayaName(w.code, lang)} ${i ? c.deskD : c.home}`}
                      value={price(w.code)[i]}
                      onChange={(e) => {
                        const v = Number(e.target.value) || 0;
                        const cur = price(w.code);
                        setOne((p) => ({ ...p, [w.code]: i ? [cur[0], v] : [v, cur[1]] }));
                        setDirty(true);
                      }}
                      className={cn(cell, 'h-8', one[w.code] && 'border-brand')}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      {dirty && (
        <div className="fixed inset-x-0 bottom-[76px] z-30 mx-auto flex w-[min(420px,calc(100%-32px))] justify-end rounded-xl bg-ink p-2 shadow-float md:bottom-6">
          <button
            type="button"
            className="h-9 rounded-lg bg-white px-4 text-[14px] font-medium text-ink"
            onClick={() => {
              setDirty(false);
              desk.saveFees(zone, one);
              onSaved();
            }}
          >
            {c.save}
          </button>
        </div>
      )}
    </div>
  );
}

function Couriers({ onSaved }: { onSaved: (m: string) => void }) {
  const { c, lang } = useCopy(deliveryCopy);
  const s = useDesk();
  const on = (id: string) => s.couriers.includes(id);
  const [open, setOpen] = useState<string | null>(null);
  const cur = COURIERS.find((x) => x.id === open);
  return (
    <div className="mt-6 max-w-[760px]">
      <ul className="overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
        {COURIERS.map((x) => (
          <li key={x.id} className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 last:border-0">
            <span>
              <span className="block text-[15.5px] font-medium">{x.name}</span>
              <span className="block text-[13.5px] text-muted">
                {s.sample && on(x.id) && x.success ? fill(c.success, { p: pct(x.success, lang), d: num(x.avgDays, lang) }) : x.id === 'ecotrack' ? c.ecoNote : ''}
              </span>
            </span>
            {on(x.id) ? (
              <span className="flex items-center gap-1.5 text-[14px] text-success">
                <IcCheck size={15} />
                {c.connected}
              </span>
            ) : (
              <button type="button" className={btn('ghost', 'sm')} onClick={() => setOpen(x.id)}>
                {c.connect}
              </button>
            )}
          </li>
        ))}
      </ul>
      {cur && (
        <Sheet
          open
          onClose={() => setOpen(null)}
          title={cur.name}
          footer={
            <button
              type="button"
              className={cn(btn('primary'), 'ms-auto')}
              onClick={() => {
                desk.connectCourier(cur.id, cur.name);
                setOpen(null);
                onSaved(`${cur.name}: ${c.connected}`);
              }}
            >
              {c.connect}
            </button>
          }
        >
          <div className="flex flex-col gap-4">
            <p className="text-[15px] text-slate">{c.courierP}</p>
            {[c.apiId, c.apiKey].map((l) => (
              <label key={l} className="flex flex-col gap-1.5">
                <span className="text-[13.5px] text-slate">{l}</span>
                <input dir="ltr" className="h-11 rounded-lg border border-edge px-3 font-mono text-[14px] outline-none focus:border-brand" />
              </label>
            ))}
          </div>
        </Sheet>
      )}
    </div>
  );
}

function Payouts() {
  const { c, lang } = useCopy(deliveryCopy);
  const s = useDesk();
  if (!s.sample) return <Empty title={c.noPayouts} text={c.payLede} />;
  const isIn = (id: string, base: boolean) => base || s.payouts.includes(id);
  const waiting = PAYOUTS.filter((p) => !isIn(p.id, p.received));
  return (
    <div className="mt-6 max-w-[760px]">
      <p className="text-[14.5px] text-muted">{c.payLede}</p>
      {waiting.length > 0 && (
        <p className="mt-4 text-[16px] font-medium">
          {fill(c.waitingTotal, {
            m: money(
              waiting.reduce((a, p) => a + p.expected, 0),
              lang,
            ),
          })}
        </p>
      )}
      <ul className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
        {PAYOUTS.map((p) => {
          const got = isIn(p.id, p.received);
          return (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 last:border-0">
              <span>
                <span className="block text-[15px] font-medium">
                  Yalidine · <span className="font-mono text-[14px]">{p.id}</span>
                </span>
                <span className="block text-[13.5px] text-muted">
                  {when(p.daysAgo, '', lang).trim()} · {fill(c.parcels, { n: p.parcels })}
                </span>
              </span>
              <span className="flex items-center gap-4">
                <span className="text-[15.5px] font-medium tabular-nums">{money(p.expected, lang)}</span>
                {got ? (
                  <span className="w-[120px] text-end text-[14px] text-success">{c.received}</span>
                ) : (
                  <button type="button" className={cn(btn('ghost', 'sm'), 'w-[120px] justify-center')} onClick={() => desk.payoutReceived(p.id)}>
                    {c.markReceived}
                  </button>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
