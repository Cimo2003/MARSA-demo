'use client';
// Orders: status tabs, search, a table you can select from, bulk actions, and the
// order sheet. The selection is shared with the assistant ("these 3 orders").
import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { orderStatusCopy, ordersCopy } from '@/content/desk/orders';
import { customerById, productById, totalOf, type OrderStatus } from '@/lib/desk/data';
import { countByStatus, desk, ordersOf, useDesk, type LiveOrder } from '@/lib/desk/store';
import { wilayaName } from '@/lib/desk/wilayas';
import { SmartLink } from '@/components/ui/SmartLink';
import { useDeskUi } from '../DeskProvider';
import { BASE } from '../nav';
import { OrderSheet } from '../OrderSheet';
import { IcCheck, IcDownload, IcPlus, IcPrinter, IcSearch, IcSparkle, IcWarning } from '../icons-extra';
import { btn, Empty, fill, money, PageHead, Screen, StatusTag, Thumb, useTab, useToast, WaState, when } from '../ui';

const TABS = ['all', 'toConfirm', 'confirmed', 'ready', 'shipped', 'delivered', 'returned', 'cancelled'] as const;
type Tab = (typeof TABS)[number];

export function OrdersScreen() {
  const { c, lang } = useCopy(ordersCopy, { personalized: true });
  const { setSelection, ask } = useDeskUi();
  const s = useDesk();
  const [tab, setTab] = useTab(TABS, 'all');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState<string[]>([]);
  const [open, setOpen] = useState<LiveOrder | null>(null);
  const [toast, toastNode] = useToast();
  const orders = ordersOf(s);
  const counts = countByStatus(orders);

  // ?order=MR-1061 opens that order (links from search and the assistant).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('order');
    if (id) setOpen(orders.find((o) => o.id === id) ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase().replace(/\s/g, '');
    return orders.filter((o) => {
      if (tab !== 'all' && o.status !== tab) return false;
      if (!term) return true;
      const cu = customerById(o.customer);
      return `${o.id}${cu.name}${cu.phone}${wilayaName(cu.wilaya, 'fr')}${wilayaName(cu.wilaya, 'ar')}${cu.commune}`.toLowerCase().replace(/\s/g, '').includes(term);
    });
  }, [orders, tab, q]);

  useEffect(() => setSel([]), [tab, q]);
  useEffect(() => setSelection(sel.length), [sel.length, setSelection]);
  useEffect(() => () => setSelection(0), [setSelection]);

  const sum = list.reduce((a, o) => a + totalOf(o), 0);
  const selOrders = orders.filter((o) => sel.includes(o.id));
  const selSum = selOrders.reduce((a, o) => a + totalOf(o), 0);
  const allOn = list.length > 0 && list.every((o) => sel.includes(o.id));
  const toggle = (id: string) => setSel((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  const statuses = new Set(selOrders.map((o) => o.status));
  const only = (st: OrderStatus) => statuses.size === 1 && statuses.has(st);

  return (
    <Screen>
      <PageHead
        title={c.title}
        actions={
          <>
            {counts.toConfirm > 0 && (
              <SmartLink href={`${BASE}/orders/confirm`} className={btn('dark')}>
                {c.startConfirming}
                <span className="rounded bg-white/15 px-1.5 text-[13px] tabular-nums">{counts.toConfirm}</span>
              </SmartLink>
            )}
            <button type="button" className={btn('ghost')}>
              <IcPlus size={16} />
              {c.newOrder}
            </button>
          </>
        }
        tabs={TABS.map((t) => ({ id: t, label: tr(orderStatusCopy[t], lang), count: counts[t] }))}
        tab={tab}
        onTab={(t) => setTab(t as Tab)}
      />

      <div className="-mt-2 flex flex-wrap items-center gap-3">
        <label className="flex h-10 min-w-0 flex-1 items-center max-sm:basis-full gap-2 rounded-lg bg-white px-3 shadow-[0_0_0_1px_var(--color-line)] focus-within:shadow-[0_0_0_1.5px_var(--color-brand)] sm:max-w-[380px]">
          <IcSearch size={16} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.searchPh} className="min-w-0 flex-1 bg-transparent text-[14.5px] outline-none" />
        </label>
        <span className="text-[13.5px] text-muted">{c.last14}</span>
        <span className="ms-auto text-[13.5px] text-muted tabular-nums">{fill(c.filtered, { n: list.length, sum: money(sum, lang) })}</span>
        <button type="button" className={cn(btn('quiet', 'sm'), 'text-muted')}>
          <IcDownload size={15} />
          {lang === 'ar' ? 'تصدير' : lang === 'fr' ? 'Exporter' : 'Export'}
        </button>
      </div>

      {list.length === 0 ? (
        orders.length ? (
          <Empty title={c.emptyH} text={c.emptyP} />
        ) : (
          <Empty title={c.noneYet} text={c.noneYetP} />
        )
      ) : (
        <div className="-mt-3 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
          {/* wide screens: a table */}
          <table className="hidden w-full text-start text-[14.5px] md:table">
            <thead>
              <tr className="border-b border-line text-start text-[12.5px] text-muted">
                <th className="w-11 py-2.5 ps-4">
                  <input type="checkbox" aria-label={c.selectAll} checked={allOn} onChange={() => setSel(allOn ? [] : list.map((o) => o.id))} className="size-4 accent-brand" />
                </th>
                <th className="py-2.5 pe-3 text-start font-normal">{c.colOrder}</th>
                <th className="py-2.5 pe-3 text-start font-normal">{c.colCustomer}</th>
                <th className="py-2.5 pe-3 text-start font-normal">{c.colItems}</th>
                <th className="py-2.5 pe-3 text-end font-normal">{c.colTotal}</th>
                <th className="py-2.5 pe-4 text-start font-normal">{c.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {list.map((o) => {
                const cu = customerById(o.customer);
                const p = productById(o.items[0]!.product);
                const on = sel.includes(o.id);
                return (
                  <tr key={o.id} onClick={() => setOpen(o)} className={cn('cursor-pointer border-b border-line last:border-0 hover:bg-paper', on && 'bg-brand-wash/60 hover:bg-brand-wash')}>
                    <td className="py-3 ps-4" onClick={(e) => e.stopPropagation()}>
                      <input type="checkbox" aria-label={fill(c.selectRow, { id: o.id })} checked={on} onChange={() => toggle(o.id)} className="size-4 accent-brand" />
                    </td>
                    <td className="py-3 pe-3 align-top">
                      <span className="block font-medium tabular-nums">{o.id}</span>
                      <span className="block text-[12.5px] text-muted">{when(o.daysAgo, o.time, lang)}</span>
                    </td>
                    <td className="py-3 pe-3 align-top">
                      <span className="flex items-center gap-1.5">
                        {cu.name}
                        {(o.duplicateOf || cu.blocked || s.blocked.includes(cu.id)) && <IcWarning size={14} className="text-[#B45309]" aria-label={o.duplicateOf ? c.dup : c.blockedMark} />}
                      </span>
                      <span className="block text-[12.5px] text-muted">
                        {wilayaName(cu.wilaya, lang)} · {o.delivery === 'home' ? c.home : c.desk}
                      </span>
                    </td>
                    <td className="py-3 pe-3">
                      <span className="flex items-center gap-2.5">
                        <Thumb product={p} size={32} />
                        <span className="min-w-0 truncate">
                          {p.name[lang]}
                          {o.items[0]!.qty > 1 && <span className="text-muted"> × {o.items[0]!.qty}</span>}
                        </span>
                      </span>
                    </td>
                    <td className="py-3 pe-3 text-end align-top tabular-nums">{money(totalOf(o), lang)}</td>
                    <td className="py-3 pe-4 align-top">
                      <StatusTag status={o.status} />
                      {o.status === 'toConfirm' && <WaState wa={o.wa} className="mt-1 flex text-[12px]" />}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* phones: one line per order */}
          <ul className="divide-y divide-line md:hidden">
            {list.map((o) => {
              const cu = customerById(o.customer);
              const p = productById(o.items[0]!.product);
              return (
                <li key={o.id}>
                  <button type="button" onClick={() => setOpen(o)} className="flex w-full items-center gap-3 px-4 py-3 text-start">
                    <Thumb product={p} size={44} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 text-[15px] font-medium">
                        <span className="truncate">{cu.name}</span>
                        {o.duplicateOf && <IcWarning size={14} className="text-[#B45309]" />}
                      </span>
                      <span className="block truncate text-[13px] text-muted">
                        {wilayaName(cu.wilaya, lang)} · {when(o.daysAgo, o.time, lang)}
                      </span>
                    </span>
                    <span className="flex flex-col items-end gap-1">
                      <span className="text-[14.5px] tabular-nums">{money(totalOf(o), lang)}</span>
                      <StatusTag status={o.status} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* bulk actions */}
      {sel.length > 0 && (
        <div className="fixed inset-x-0 bottom-[72px] z-30 flex justify-center px-3 md:bottom-6">
          <div className="flex max-w-full flex-wrap items-center gap-2 rounded-xl bg-navy p-2 ps-4 text-white shadow-float animate-pop">
            <span className="text-[14px] whitespace-nowrap">
              {fill(c.nSelected, { n: sel.length })} <span className="text-night-muted">· {money(selSum, lang)}</span>
            </span>
            <span className="mx-1 h-5 w-px bg-night-edge" />
            {only('toConfirm') && (
              <button
                type="button"
                className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13.5px] hover:bg-night-raised"
                onClick={() => {
                  sel.forEach((id) => desk.confirm(id));
                  setSel([]);
                }}
              >
                <IcCheck size={15} />
                {c.bConfirm}
              </button>
            )}
            {only('confirmed') && (
              <button
                type="button"
                className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13.5px] hover:bg-night-raised"
                onClick={() => {
                  desk.setStatus(sel, 'ready');
                  setSel([]);
                }}
              >
                {c.bReady}
              </button>
            )}
            {[...statuses].every((st) => st === 'ready' || st === 'confirmed') && (
              <button
                type="button"
                className="flex h-8 items-center gap-1.5 rounded-lg bg-brand px-3 text-[13.5px] hover:bg-brand-hover"
                onClick={() => {
                  ask(tr(aiCopy.sShip, lang), sel);
                  setSel([]);
                }}
              >
                <IcSparkle size={15} />
                {c.bShip}
              </button>
            )}
            <button type="button" className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13.5px] hover:bg-night-raised" onClick={() => toast(c.printed)}>
              <IcPrinter size={15} />
              {c.bLabels}
            </button>
            <button type="button" className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13.5px] hover:bg-night-raised" onClick={() => ask(tr(aiCopy.sConfirm, lang), sel)}>
              <IcSparkle size={15} />
              {c.bAsk}
            </button>
            <button type="button" className="h-8 rounded-lg px-3 text-[13.5px] text-night-muted hover:bg-night-raised hover:text-white" onClick={() => setSel([])}>
              {c.clear}
            </button>
          </div>
        </div>
      )}

      <OrderSheet order={open} onClose={() => setOpen(null)} />
      {toastNode}
    </Screen>
  );
}
