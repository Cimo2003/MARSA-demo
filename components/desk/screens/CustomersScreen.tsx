'use client';
// Customers: who buys, how much, and who returns parcels. Blocking a number refuses
// its next orders in this store only.
import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { customersCopy } from '@/content/desk/more';
import { subtotalOf, type Customer } from '@/lib/desk/data';
import { customersOf, desk, ordersOf, useDesk, type LiveOrder } from '@/lib/desk/store';
import { wilayaName } from '@/lib/desk/wilayas';
import { SmartLink } from '@/components/ui/SmartLink';
import { BASE } from '../nav';
import { IcBlock, IcPhone, IcSearch, IcWarning, IcWhatsApp } from '../icons-extra';
import { btn, Empty, fill, money, PageHead, placeOf, Screen, Sheet, StatusTag, useTab, when } from '../ui';

const TABS = ['all', 'blocked'] as const;

interface Row {
  cu: Customer;
  orders: LiveOrder[];
  spent: number;
  returned: number;
  delivered: number;
  last?: LiveOrder;
}

export function CustomersScreen() {
  const { c, lang } = useCopy(customersCopy);
  const s = useDesk();
  const [tab, setTab] = useTab(TABS, 'all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const all = ordersOf(s);
  const rows: Row[] = useMemo(
    () =>
      customersOf(s)
        .map((cu) => {
          const orders = all.filter((o) => o.customer === cu.id);
          return {
            cu,
            orders,
            spent: orders.filter((o) => o.status === 'delivered').reduce((a, o) => a + subtotalOf(o), 0),
            returned: orders.filter((o) => o.status === 'returned').length,
            delivered: orders.filter((o) => o.status === 'delivered').length,
            last: orders[0],
          };
        })
        .filter((r) => r.orders.length || s.blocked.includes(r.cu.id))
        .sort((a, b) => (a.last?.daysAgo ?? 99) - (b.last?.daysAgo ?? 99) || (b.last?.time ?? '').localeCompare(a.last?.time ?? '')),
    [all, s],
  );
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('customer');
    if (id) setOpen(id);
  }, []);

  const blocked = rows.filter((r) => s.blocked.includes(r.cu.id));
  const needle = q.trim().toLowerCase();
  const shown = (tab === 'blocked' ? blocked : rows).filter(
    (r) =>
      !needle ||
      `${r.cu.name} ${r.cu.phone.replace(/\s/g, '')} ${wilayaName(r.cu.wilaya, 'fr')} ${wilayaName(r.cu.wilaya, 'ar')}`.toLowerCase().includes(needle.replace(/\s/g, '')) ||
      r.cu.name.toLowerCase().includes(needle),
  );
  const row = rows.find((r) => r.cu.id === open);

  return (
    <Screen>
      <PageHead
        title={c.title}
        tabs={[
          { id: 'all', label: c.tAll, count: rows.length },
          { id: 'blocked', label: c.tBlocked, count: blocked.length },
        ]}
        tab={tab}
        onTab={(t) => setTab(t as (typeof TABS)[number])}
      />
      {tab === 'blocked' && <p className="mt-5 max-w-[70ch] text-[14.5px] text-muted">{c.blockedLede}</p>}
      <label className="mt-5 flex h-10 w-full max-w-[340px] items-center gap-2 rounded-lg border border-edge bg-white px-3">
        <IcSearch size={16} className="text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.searchPh} className="w-full bg-transparent text-[15px] outline-none" />
      </label>

      {shown.length === 0 ? (
        <div className="mt-6">{rows.length ? <Empty title={tab === 'blocked' && !needle ? c.noBlocked : c.empty} /> : <Empty title={c.none} text={c.noneP} />}</div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
          <table className="w-full text-[14.5px]">
            <thead className="max-md:hidden">
              <tr className="border-b border-line text-[13px] text-muted">
                <th className="px-4 py-2.5 text-start font-normal">{c.colName}</th>
                <th className="px-4 py-2.5 text-end font-normal">{c.colOrders}</th>
                <th className="px-4 py-2.5 text-end font-normal">{c.colSpent}</th>
                <th className="px-4 py-2.5 text-start font-normal">{c.colLast}</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const isBlocked = s.blocked.includes(r.cu.id);
                return (
                  <tr key={r.cu.id} onClick={() => setOpen(r.cu.id)} className="cursor-pointer border-b border-line last:border-0 hover:bg-paper">
                    <td className="px-4 py-2.5">
                      <span className="flex items-center gap-2 font-medium">
                        {r.cu.name}
                        {isBlocked && <span className="text-[12.5px] font-normal text-danger-strong">{c.blocked}</span>}
                      </span>
                      <span className="block text-[13px] text-muted">
                        <span dir="ltr">{r.cu.phone}</span> · {wilayaName(r.cu.wilaya, lang)}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-end tabular-nums">
                      {r.orders.length}
                      {r.returned > 0 && <span className="block text-[12.5px] text-[#B45309]">{fill(c.returns, { n: r.returned })}</span>}
                    </td>
                    <td className="px-4 py-2.5 text-end tabular-nums max-md:hidden">{money(r.spent, lang)}</td>
                    <td className="px-4 py-2.5 text-[13.5px] text-muted max-md:hidden">{r.last && when(r.last.daysAgo, r.last.time, lang)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {row && <CustomerSheet row={row} onClose={() => setOpen(null)} />}
    </Screen>
  );
}

function CustomerSheet({ row, onClose }: { row: Row; onClose: () => void }) {
  const { c, lang } = useCopy(customersCopy);
  const s = useDesk();
  const { cu } = row;
  const isBlocked = s.blocked.includes(cu.id);
  const phone = cu.phone.replace(/\s/g, '');
  return (
    <Sheet
      open
      onClose={onClose}
      title={cu.name}
      footer={
        <button type="button" className={cn(btn(isBlocked ? 'ghost' : 'quiet'), 'ms-auto', !isBlocked && 'text-danger-strong')} onClick={() => desk.block(cu.id, !isBlocked)}>
          <IcBlock size={15} />
          {isBlocked ? c.unblock : c.block}
        </button>
      }
    >
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-[15px] text-slate">
            <span dir="ltr">{cu.phone}</span> · {placeOf(cu, lang)}
          </p>
          <div className="mt-3 flex gap-2">
            <a href={`tel:${phone}`} className={btn('ghost', 'sm')}>
              <IcPhone size={15} />
              {c.call}
            </a>
            <a href={`https://wa.me/213${phone.slice(1)}`} target="_blank" rel="noreferrer" className={btn('ghost', 'sm')}>
              <IcWhatsApp size={15} />
              {c.whatsapp}
            </a>
          </div>
        </div>
        {row.returned >= 2 && (
          <p className="flex gap-2 rounded-lg bg-warning-bg px-3 py-2.5 text-[14px]">
            <IcWarning size={16} className="mt-0.5 flex-none text-[#B45309]" />
            {fill(c.risk, { n: row.returned })}
          </p>
        )}
        <dl className="grid grid-cols-3 gap-3">
          {(
            [
              [c.history, row.orders.length],
              [c.delivered, row.delivered],
              [c.returned, row.returned],
            ] as const
          ).map(([l, v]) => (
            <div key={l} className="rounded-lg bg-paper p-3 shadow-[inset_0_0_0_1px_var(--color-line)]">
              <dt className="text-[12.5px] text-muted">{l}</dt>
              <dd className="mt-1 text-[17px] font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <section>
          <h3 className="flex justify-between text-[15px] font-semibold">
            {c.history}
            <span className="font-normal text-muted">
              {c.spent}: {money(row.spent, lang)}
            </span>
          </h3>
          <ul className="mt-2">
            {row.orders.map((o) => (
              <li key={o.id} className="border-b border-line last:border-0">
                <SmartLink href={`${BASE}/orders?order=${o.id}`} className="flex items-center justify-between gap-3 py-2.5 text-ink no-underline hover:bg-paper">
                  <span>
                    <span className="block text-[14.5px] font-medium">{o.id}</span>
                    <span className="block text-[13px] text-muted">{when(o.daysAgo, o.time, lang)}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-[14px] tabular-nums">{money(subtotalOf(o), lang)}</span>
                    <StatusTag status={o.status} />
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Sheet>
  );
}
