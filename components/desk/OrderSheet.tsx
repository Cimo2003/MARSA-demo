'use client';
// One order in a side sheet: customer, items, money, WhatsApp, timeline and actions.
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { ordersCopy } from '@/content/desk/orders';
import { costOf, customerById, productById, subtotalOf, totalOf } from '@/lib/desk/data';
import { desk, ordersOf, useDesk, type LiveOrder } from '@/lib/desk/store';
import { useDeskUi } from './DeskProvider';
import { IcBlock, IcCheck, IcPhone, IcSparkle, IcWarning, IcWhatsApp } from './icons-extra';
import { btn, fill, money, Sheet, StatusTag, Thumb, WaState, when, placeOf } from './ui';

const STEPS = ['toConfirm', 'confirmed', 'ready', 'shipped', 'delivered'] as const;

export function OrderSheet({ order, onClose }: { order: LiveOrder | null; onClose: () => void }) {
  const { c, lang } = useCopy(ordersCopy);
  const { ask } = useDeskUi();
  const s = useDesk();
  const [note, setNote] = useState('');
  useEffect(() => setNote(order?.note ?? ''), [order?.id, order?.note]);
  if (!order)
    return (
      <Sheet open={false} onClose={onClose} title="">
        {null}
      </Sheet>
    );

  const o = ordersOf(s).find((x) => x.id === order.id) ?? order;
  const cu = customerById(o.customer);
  const blocked = s.blocked.includes(cu.id);
  const history = ordersOf(s).filter((x) => x.customer === cu.id);
  const delivered = history.filter((x) => x.status === 'delivered').length;
  const src = tr(ordersCopy[`src_${o.source}` as keyof typeof ordersCopy], lang);

  // Timeline: every step reached so far.
  const reached = o.status === 'cancelled' || o.status === 'returned' ? 2 : STEPS.indexOf(o.status as (typeof STEPS)[number]);
  const byWa = o.wa !== 'toCall' && o.wa !== 'manual';
  const tl: string[] = [fill(c.tlPlaced, { src })];
  if (byWa) tl.push(c.tlWa);
  if (byWa && (o.wa === 'read' || o.wa === 'noReply' || reached >= 1)) tl.push(c.tlRead);
  if (reached >= 1) tl.push(c.tlConfirmed);
  if (reached >= 2 && o.status !== 'cancelled') tl.push(c.tlReady);
  if (reached >= 3 || o.status === 'returned') tl.push(fill(c.tlShipped, { t: o.tracking ?? '' }));
  if (reached >= 4) tl.push(c.tlDelivered);
  if (o.status === 'returned') tl.push(c.tlReturned);
  if (o.status === 'cancelled') tl.push(c.tlCancelled);

  return (
    <Sheet
      open
      onClose={onClose}
      title={
        <span className="flex items-center gap-3">
          {o.id}
          <StatusTag status={o.status} />
        </span>
      }
      footer={
        o.status === 'toConfirm' ? (
          <>
            <button type="button" className={btn('primary')} onClick={() => desk.confirm(o.id)}>
              <IcCheck size={16} />
              {c.rConfirmed}
            </button>
            <button type="button" className={btn('ghost')} onClick={() => desk.noAnswer(o.id)}>
              {c.rNoAnswer}
            </button>
            <button type="button" className={cn(btn('quiet'), 'ms-auto text-danger-strong')} onClick={() => desk.cancel(o.id)}>
              {c.rCancel}
            </button>
          </>
        ) : o.status === 'confirmed' ? (
          <button type="button" className={btn('dark')} onClick={() => desk.setStatus([o.id], 'ready')}>
            {c.bReady}
          </button>
        ) : o.status === 'ready' ? (
          <button type="button" className={btn('dark')} onClick={() => ask(tr(aiCopy.sShip, lang), [o.id])}>
            <IcSparkle size={16} />
            {c.bShip}
          </button>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-7">
        <p className="text-[13.5px] text-muted">{when(o.daysAgo, o.time, lang)}</p>

        {(o.duplicateOf || blocked) && (
          <div className="flex gap-2.5 rounded-lg bg-warning-bg px-3.5 py-3 text-[14px] text-[#7A4B00]">
            <IcWarning size={17} className="mt-0.5 flex-none" />
            <div className="flex-1">
              <p>{blocked ? c.blockedMark : `${c.dup} · ${o.duplicateOf}`}</p>
              {o.duplicateOf && (
                <button type="button" onClick={() => ask(tr(aiCopy.sRisky, lang), [o.id])} className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-brand hover:underline">
                  <IcSparkle size={14} />
                  {c.draftReply}
                </button>
              )}
            </div>
          </div>
        )}

        {/* customer */}
        <section className="flex flex-col gap-2">
          <p className="text-[17px] font-semibold">{cu.name}</p>
          <p className="text-[14.5px] text-slate">
            <span dir="ltr">{cu.phone}</span> · {placeOf(cu, lang)} · {o.delivery === 'home' ? c.home : c.desk}
          </p>
          <p className="text-[13.5px] text-muted">{history.length > 1 ? fill(c.customerHistory, { n: history.length, d: delivered }) : c.firstOrder}</p>
          <div className="mt-1 flex flex-wrap gap-2">
            <a href={`tel:${cu.phone.replace(/\s/g, '')}`} className={btn('ghost', 'sm')}>
              <IcPhone size={15} />
              {c.call}
            </a>
            <button type="button" className={btn('ghost', 'sm')} onClick={() => desk.resendWhatsApp(o.id)}>
              <IcWhatsApp size={15} />
              {c.resend}
            </button>
            <button type="button" className={cn(btn('quiet', 'sm'), 'text-muted')} onClick={() => desk.block(cu.id, !blocked)}>
              <IcBlock size={15} />
              {blocked ? c.unblock : c.block}
            </button>
          </div>
        </section>

        {/* items and money */}
        <section>
          <h3 className="text-[13px] text-muted">{c.items}</h3>
          <ul className="mt-2 flex flex-col gap-3">
            {o.items.map((it, i) => {
              const p = productById(it.product);
              return (
                <li key={i} className="flex items-center gap-3">
                  <Thumb product={p} size={44} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px]">{p.name[lang]}</span>
                    <span className="block text-[13px] text-muted">
                      {it.size ? `${fill(c.size, { s: it.size })} · ` : ''}× {it.qty}
                    </span>
                  </span>
                  <span className="text-[15px] tabular-nums">{money(subtotalOf({ items: [it] }), lang)}</span>
                </li>
              );
            })}
          </ul>
          <dl className="mt-4 flex flex-col gap-1.5 border-t border-line pt-3 text-[14.5px]">
            <div className="flex justify-between">
              <dt className="text-muted">{c.subtotal}</dt>
              <dd className="tabular-nums">{money(subtotalOf(o), lang)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">{c.fee}</dt>
              <dd className="tabular-nums">{money(o.fee, lang)}</dd>
            </div>
            <div className="flex justify-between pt-1 text-[16px] font-semibold">
              <dt>{c.total}</dt>
              <dd className="tabular-nums">{money(totalOf(o), lang)}</dd>
            </div>
            <div className="flex justify-between text-[13.5px]">
              <dt className="text-muted">{c.profit}</dt>
              <dd className="text-success tabular-nums">{money(subtotalOf(o) - costOf(o), lang)}</dd>
            </div>
          </dl>
        </section>

        {/* WhatsApp */}
        <section className="flex items-center justify-between gap-3">
          <WaState wa={o.wa} />
          <span className="text-[13px] text-muted">
            {c.attempts}: {o.attempts}
          </span>
        </section>

        {/* timeline */}
        <section>
          <h3 className="text-[13px] text-muted">{c.timeline}</h3>
          <ol className="mt-3 flex flex-col">
            {tl.map((t, i) => (
              <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
                {i < tl.length - 1 && <span className="absolute start-[5px] top-3 bottom-0 w-px bg-line" />}
                <span className={cn('mt-1.5 size-[11px] flex-none rounded-full border-2', i === tl.length - 1 ? 'border-brand bg-white' : 'border-line bg-line')} />
                <span className="text-[14px]">{t}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={() => note !== (o.note ?? '') && desk.note(o.id, note)}
            placeholder={c.notePh}
            rows={2}
            className="w-full resize-none rounded-lg border border-line px-3 py-2 text-[14.5px] outline-none focus:border-brand"
          />
        </section>
      </div>
    </Sheet>
  );
}
