'use client';
// Confirm orders one at a time, most likely to confirm first, with one key per result.
import { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { ordersCopy } from '@/content/desk/orders';
import { customerById, productById, subtotalOf, totalOf } from '@/lib/desk/data';
import { confirmQueue, desk, ordersOf, useDesk } from '@/lib/desk/store';
import { SmartLink } from '@/components/ui/SmartLink';
import { useDeskUi } from '../DeskProvider';
import { BASE } from '../nav';
import { IcCheck, IcChevronBack, IcClose, IcPhone, IcSparkle, IcWarning, IcWhatsApp } from '../icons-extra';
import { btn, fill, money, Thumb, WaState, when, placeOf } from '../ui';

export function ConfirmScreen() {
  const { c, lang } = useCopy(ordersCopy, { personalized: true });
  const { ask } = useDeskUi();
  const s = useDesk();
  // The queue is fixed when the screen opens, so the order doesn't jump while you work.
  const initial = useRef<string[] | null>(null);
  const live = confirmQueue(ordersOf(s));
  if (initial.current === null && live.length) initial.current = live.map((o) => o.id);
  const ids = initial.current ?? [];
  const [i, setI] = useState(0);
  const [tally, setTally] = useState({ c: 0, n: 0, x: 0 });
  const [flash, setFlash] = useState<'c' | 'n' | 'x' | null>(null);
  const all = ordersOf(s);
  const o = useMemo(() => all.find((x) => x.id === ids[i]), [all, ids, i]);

  const act = (k: 'c' | 'n' | 'x' | 'skip') => {
    if (!o) return;
    if (k === 'c') desk.confirm(o.id);
    if (k === 'n') desk.noAnswer(o.id);
    if (k === 'x') desk.cancel(o.id);
    if (k !== 'skip') {
      setTally((t) => ({ ...t, [k]: t[k] + 1 }));
      setFlash(k);
    }
    setTimeout(
      () => {
        setFlash(null);
        setI((v) => v + 1);
      },
      k === 'skip' ? 0 : 260,
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.metaKey || e.ctrlKey) return;
      const k = e.key.toLowerCase();
      if (k === 'c') act('c');
      else if (k === 'n') act('n');
      else if (k === 'x') act('x');
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') act('skip');
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const total = ids.length;
  const done = i >= total;
  const ready = all.filter((x) => x.status === 'ready').length;

  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-6 px-[clamp(16px,3vw,40px)] pt-6 pb-28">
      <SmartLink href={`${BASE}/orders`} className="flex items-center gap-1 self-start text-[14px] text-muted no-underline hover:text-ink">
        <IcChevronBack size={16} />
        {c.title}
      </SmartLink>
      <div>
        <h1 className="text-[clamp(1.45rem,1.1rem+0.9vw,1.9rem)] leading-tight font-semibold tracking-[-0.02em]">{c.focusTitle}</h1>
        <p className="mt-1.5 text-[15px] text-muted">{c.focusLede}</p>
      </div>

      {total > 0 && (
        <div className="flex items-center gap-3">
          <span className="flex flex-1 gap-1">
            {ids.map((id, k) => (
              <span key={id} className={cn('h-1.5 flex-1 rounded-full transition-colors', k < i ? 'bg-ink' : k === i ? 'bg-brand' : 'bg-track')} />
            ))}
          </span>
          <span className="text-[13.5px] text-muted tabular-nums">{fill(c.nOfM, { n: Math.min(i + 1, total), m: total })}</span>
        </div>
      )}

      {!done && o ? (
        (() => {
          const cu = customerById(o.customer);
          const level = o.likely >= 0.75 ? 'high' : o.likely >= 0.5 ? 'mid' : 'low';
          const why = o.duplicateOf ? c.whyLow : o.wa === 'noReply' ? c.whyNoReply : o.wa === 'toCall' ? c.whyCall : o.wa === 'read' ? (o.source === 'landing' ? c.whyGood : c.whyRead) : c.whyNew;
          return (
            <article
              key={o.id}
              className={cn(
                'rounded-2xl bg-white p-[clamp(18px,3vw,28px)] shadow-[0_0_0_1px_var(--color-line),0_24px_48px_-32px_rgb(11_21_51/0.35)] animate-rise [--rise-y:12px]',
                flash === 'c' && 'shadow-[0_0_0_2px_var(--color-success)]',
                flash === 'x' && 'opacity-60',
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[13px] text-muted">
                    {o.id} · {when(o.daysAgo, o.time, lang)}
                  </p>
                  <h2 className="mt-1 text-[24px] leading-tight font-semibold">{cu.name}</h2>
                  <p className="mt-1 text-[15px] text-slate">
                    {placeOf(cu, lang)} · {o.delivery === 'home' ? c.home : c.desk}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-[22px] font-semibold tabular-nums">{money(totalOf(o), lang)}</p>
                  <p className="text-[12.5px] text-muted">{c.total}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a href={`tel:${cu.phone.replace(/\s/g, '')}`} className={cn(btn('ghost'), 'text-[15px]')}>
                  <IcPhone size={16} />
                  <span dir="ltr">{cu.phone}</span>
                </a>
                <button type="button" onClick={() => desk.resendWhatsApp(o.id)} className={btn('quiet')}>
                  <IcWhatsApp size={16} />
                  {c.resend}
                </button>
              </div>

              <ul className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
                {o.items.map((it, k) => {
                  const p = productById(it.product);
                  return (
                    <li key={k} className="flex items-center gap-3">
                      <Thumb product={p} size={52} className="rounded-lg" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15.5px]">{p.name[lang]}</span>
                        <span className="block text-[13px] text-muted">
                          {it.size ? `${fill(c.size, { s: it.size })} · ` : ''}× {it.qty}
                        </span>
                      </span>
                      <span className="text-[14.5px] text-muted tabular-nums">{money(subtotalOf({ items: [it] }), lang)}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-col gap-2 rounded-xl bg-paper p-3.5 shadow-[0_0_0_1px_var(--color-line)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <WaState wa={o.wa} />
                  <span className="text-[13px] text-muted">
                    {c.attempts}: {o.attempts}
                  </span>
                </div>
                <p className="flex items-start gap-2 text-[13.5px] text-slate">
                  {o.duplicateOf ? <IcWarning size={15} className="mt-0.5 text-[#B45309]" /> : <IcSparkle size={15} className="mt-0.5 text-brand" />}
                  <span>
                    <span className="font-medium text-ink">
                      {c.likely}: {c[level]}.
                    </span>{' '}
                    {why}
                    {o.duplicateOf && (
                      <button type="button" onClick={() => ask(tr(aiCopy.sRisky, lang), [o.id])} className="ms-1.5 font-medium text-brand hover:underline">
                        {c.draftReply}
                      </button>
                    )}
                  </span>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                <button type="button" onClick={() => act('c')} className="flex h-14 flex-col items-center justify-center rounded-xl bg-success text-white hover:bg-[#1A7A43]">
                  <span className="flex items-center gap-1.5 text-[15px] font-medium">
                    <IcCheck size={17} />
                    {c.rConfirmed}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => act('n')}
                  className="flex h-14 items-center justify-center gap-1.5 rounded-xl bg-white text-[15px] font-medium shadow-[inset_0_0_0_1px_var(--color-edge)] hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
                >
                  <IcPhone size={16} />
                  {c.rNoAnswer}
                </button>
                <button
                  type="button"
                  onClick={() => act('x')}
                  className="flex h-14 items-center justify-center gap-1.5 rounded-xl bg-white text-[15px] font-medium text-danger-strong shadow-[inset_0_0_0_1px_var(--color-edge)] hover:shadow-[inset_0_0_0_1.5px_var(--color-danger-edge)]"
                >
                  <IcClose size={16} />
                  {c.rCancel}
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="hidden items-center gap-1.5 text-[12.5px] text-muted sm:flex">{c.keys}</p>
                <button type="button" onClick={() => act('skip')} className="ms-auto text-[14px] text-muted hover:text-ink">
                  {c.skip}
                </button>
              </div>
            </article>
          );
        })()
      ) : (
        <div className="rounded-2xl bg-white p-8 text-center shadow-[0_0_0_1px_var(--color-line)] animate-pop">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-success-bg text-success">
            <IcCheck size={22} />
          </span>
          <h2 className="mt-4 text-[20px] font-semibold">{c.doneH}</h2>
          <p className="mt-1.5 text-[15px] text-muted">{fill(c.doneP, { c: tally.c, n: tally.n, x: tally.x })}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {ready > 0 && (
              <button type="button" className={btn('primary')} onClick={() => ask(tr(aiCopy.sShip, lang))}>
                <IcSparkle size={16} />
                {c.sendReady}
              </button>
            )}
            <SmartLink href={`${BASE}/orders`} className={btn('ghost')}>
              {c.backToOrders}
            </SmartLink>
          </div>
        </div>
      )}
    </div>
  );
}
