'use client';
// A change the assistant prepared: what will happen, what it costs from the plan,
// and Approve / Edit / Reject. After approval it offers Undo.
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { PLAN_LIMITS } from '@/content/common';
import { approvalCopy } from '@/content/desk/shell';
import { customerById, productById, subtotalOf, totalOf } from '@/lib/desk/data';
import { desk, ordersOf, usageOf, useDesk, type Approval } from '@/lib/desk/store';
import { wilayaName } from '@/lib/desk/wilayas';
import { IcCheck, IcSparkle, IcWhatsApp } from './icons-extra';
import { btn, fill, money, Thumb } from './ui';

export function ApprovalCard({ approval, compact }: { approval: Approval; compact?: boolean }) {
  const { c, lang } = useCopy(approvalCopy, { personalized: true });
  const s = useDesk();
  const usage = usageOf(s);
  const limits = PLAN_LIMITS.Growth;
  const orders = ordersOf(s);
  const { kind, target, state } = approval;

  let title = '';
  let body: React.ReactNode = null;
  let cost = c.noCost;
  let done = '';

  if (kind === 'ship') {
    const list = orders.filter((o) => target.includes(o.id));
    title = fill(c.shipT, { n: list.length });
    done = fill(c.shipDone, { n: list.length });
    body = (
      <>
        <p className="text-[14px] text-muted">{c.shipP}</p>
        <ul className="mt-3 divide-y divide-line rounded-lg border border-line">
          {list.map((o) => {
            const cu = customerById(o.customer);
            return (
              <li key={o.id} className="flex items-center gap-3 px-3 py-2 text-[13.5px]">
                <Thumb product={productById(o.items[0]!.product)} size={28} />
                <span className="min-w-0 flex-1 truncate">
                  {cu.name} <span className="text-muted">· {wilayaName(cu.wilaya, lang)}</span>
                </span>
                <span className="tabular-nums">{money(totalOf(o), lang)}</span>
              </li>
            );
          })}
        </ul>
      </>
    );
  } else if (kind === 'landing') {
    const p = productById(target[0]!);
    title = fill(c.pageT, { p: p.name[lang] });
    done = c.pageDone;
    cost = fill(c.costPage, { n: (limits.landingPages ?? 0) - usage.landingPages });
    body = (
      <>
        <p className="text-[14px] text-muted">{c.pageP}</p>
        <div className="mt-3 overflow-hidden rounded-lg border border-line">
          <div className="flex gap-3 bg-[#FBF7F1] p-3">
            <Thumb product={p} size={compact ? 64 : 84} className="rounded-md" />
            <div className="min-w-0">
              <p className="text-[15px] leading-snug font-semibold text-[#3B2A1E]">{target[0] === 'p5' ? c.pageHead : p.name[lang]}</p>
              <p className="mt-1 text-[13px] text-[#6B5546]">{money(p.price, lang)}</p>
              <span className="mt-2 inline-block rounded-md bg-[#8A5530] px-3 py-1 text-[12px] text-white">
                {lang === 'ar' ? 'اطلبي الآن' : lang === 'fr' ? 'Commander' : 'Order now'}
              </span>
            </div>
          </div>
        </div>
      </>
    );
  } else if (kind === 'coupon') {
    title = c.couponT;
    done = c.couponDone;
    body = (
      <>
        <p className="text-[14px] text-muted">{c.couponP}</p>
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-dashed border-dash px-3 py-2.5">
          <Thumb product={productById('p6')} size={32} />
          <span className="font-mono text-[15px] font-semibold tracking-wide">KARAKOU15</span>
          <span className="ms-auto text-[13.5px] text-muted tabular-nums">
            {money(productById('p6').price, lang)} → {money(Math.round(productById('p6').price * 0.85), lang)}
          </span>
        </div>
      </>
    );
  } else {
    const o = orders.find((x) => x.id === target[0]);
    const cu = o ? customerById(o.customer) : null;
    title = fill(c.replyT, { name: cu?.name ?? '' });
    done = c.replyDone;
    cost = fill(c.costWa, { n: (limits.whatsapp ?? 0) - usage.whatsapp });
    body = (
      <div className="mt-1 rounded-lg bg-[#EFEAE2] p-3">
        <p className="ms-auto max-w-[92%] rounded-lg rounded-se-sm bg-[#D9FDD3] px-3 py-2 text-[13.5px] leading-relaxed text-[#111B21]">
          {c.replyMsg}
        </p>
        {o && (
          <p className="mt-2 text-[12px] text-[#54656F]">
            {o.id} · {money(subtotalOf(o), lang)}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'rounded-xl border bg-white',
        state === 'waiting' ? 'border-brand/30 shadow-[0_0_0_3px_rgb(47_91_255/0.06)]' : 'border-line',
        compact ? 'p-3.5' : 'p-4',
      )}
    >
      <div className="flex items-start gap-2">
        {kind === 'reply' ? (
          <IcWhatsApp size={16} className="mt-0.5 text-success" />
        ) : (
          <IcSparkle size={16} className="mt-0.5 text-brand" />
        )}
        <p className="min-w-0 flex-1 text-[15px] leading-snug font-semibold">{title}</p>
        {state === 'waiting' && <span className="text-[12px] whitespace-nowrap text-brand">{c.waiting}</span>}
      </div>
      <div className="mt-2">{body}</div>
      {state === 'waiting' ? (
        <>
          <p className="mt-3 text-[12.5px] text-muted">{cost}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btn('primary', 'sm')} onClick={() => desk.approve(approval.id)}>
              {c.approve}
            </button>
            <button type="button" className={btn('ghost', 'sm')}>
              {c.edit}
            </button>
            <button type="button" className={btn('quiet', 'sm')} onClick={() => desk.reject(approval.id)}>
              {c.reject}
            </button>
          </div>
        </>
      ) : (
        <div className="mt-3 flex items-center gap-2 text-[13.5px]">
          {state === 'approved' ? (
            <>
              <IcCheck size={15} className="text-success" />
              <span className="text-success">{done}</span>
              <button type="button" className="ms-auto text-brand hover:underline" onClick={() => desk.undo(approval.id)}>
                {c.undo}
              </button>
            </>
          ) : (
            <span className="text-muted">{state === 'rejected' ? c.rejected : c.undone}</span>
          )}
        </div>
      )}
    </div>
  );
}

