'use client';
// A change the assistant prepared: what will happen, what it costs from the plan,
// and Approve or Reject. After approval it offers Undo, and a link to what was made.
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { tr } from '@/lib/i18n';
import { STORE_LOOKS, STORE_TRADES } from '@/components/landing/data/store-demo';
import { SmartLink } from '@/components/ui/SmartLink';
import { deskStore } from '@/lib/demo-store';
import { buildSite } from '@/lib/desk/site';
import { approvalCopy } from '@/content/desk/shell';
import { customerById, productById, subtotalOf, totalOf } from '@/lib/desk/data';
import { couponIn, courierOf, desk, limitsOf, ordersOf, usageOf, useDesk, waLimit, type Approval } from '@/lib/desk/store';
import { wilayaName } from '@/lib/desk/wilayas';
import { IcCheck, IcSparkle, IcWhatsApp } from './icons-extra';
import { btn, fill, money, Thumb } from './ui';

export function ApprovalCard({ approval, compact }: { approval: Approval; compact?: boolean }) {
  const { c, lang, demo: state0 } = useCopy(approvalCopy);
  const storeName = deskStore(state0).name;
  const s = useDesk();
  const usage = usageOf(s);
  const limits = limitsOf(s);
  const co = courierOf(s)?.name ?? 'Yalidine';
  const orders = ordersOf(s);
  const { kind, target, state } = approval;

  let title = '';
  let body: React.ReactNode = null;
  let cost = c.noCost;
  let done = '';
  let open: { href: string; label: string } | null = null;

  if (kind === 'ship') {
    const list = orders.filter((o) => target.includes(o.id));
    title = fill(c.shipT, { n: list.length, co });
    done = fill(c.shipDone, { n: list.length, co });
    body = (
      <>
        <p className="text-[14px] text-muted">{fill(c.shipP, { co })}</p>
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
    if (limits.landingPages !== null) cost = fill(c.costPage, { n: limits.landingPages - usage.landingPages });
    open = { href: `/editor?page=ai-${p.id}`, label: c.pageOpen };
    body = (
      <>
        <p className="text-[14px] text-muted">{c.pageP}</p>
        <div className="mt-3 overflow-hidden rounded-lg border border-line">
          <div className="flex gap-3 bg-[#FBF7F1] p-3">
            <Thumb product={p} size={compact ? 64 : 84} className="rounded-md" />
            <div className="min-w-0">
              <p className="text-[15px] leading-snug font-semibold text-[#3B2A1E]">{target[0] === 'p5' ? c.pageHead : p.name[lang]}</p>
              <p className="mt-1 text-[13px] text-[#6B5546]">{money(p.price, lang)}</p>
              <span className="mt-2 inline-block rounded-md bg-[#8A5530] px-3 py-1 text-[12px] text-white">{lang === 'ar' ? 'اطلب الآن' : lang === 'fr' ? 'Commander' : 'Order now'}</span>
            </div>
          </div>
        </div>
      </>
    );
  } else if (kind === 'price') {
    const p = productById(target[0]!);
    const next = Number(target[1]);
    const before = approval.before ? approval.before.old : p.price;
    title = fill(c.priceT, { p: p.name[lang] });
    done = c.priceDone;
    const gain = next - p.cost;
    body = (
      <div className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5">
        <Thumb product={p} size={40} />
        <span className="min-w-0">
          <span className="block text-[15px] tabular-nums">
            {before !== undefined && before !== next && <span className="me-2 text-muted line-through">{money(before, lang)}</span>}
            <span className="font-semibold">{money(next, lang)}</span>
          </span>
          <span className={cn('block text-[13px]', gain < 0 ? 'text-danger-strong' : 'text-muted')}>{fill(gain < 0 ? c.priceLoss : c.priceP, { m: money(Math.abs(gain), lang) })}</span>
        </span>
      </div>
    );
  } else if (kind === 'store') {
    const trade = Number(target[0]);
    const site = buildSite(trade, Number(target[1]) || undefined);
    const t = STORE_TRADES[trade]!;
    const look = STORE_LOOKS[site.theme]!;
    title = fill(c.storeT, { t: tr(t.label, lang) });
    done = c.storeDone;
    open = { href: '/editor', label: c.storeOpen };
    body = (
      <div className="mt-1 overflow-hidden rounded-lg border border-line" style={{ background: look.bg, color: look.ink }} aria-hidden="true">
        <p className="px-3 py-1 text-center text-[10.5px]" style={{ background: look.announce, color: look.announceInk }}>
          {site.pages.home[0]!.text.title![lang]}
        </p>
        <p className="py-2 text-center text-[13.5px] font-semibold">{storeName}</p>
        <div className="mx-3 grid grid-cols-[1.1fr_1fr] overflow-hidden rounded-md" style={{ background: look.hero }}>
          <p className="self-center p-3 text-[14px] leading-snug font-semibold">{t.title[lang]}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.hero} alt="" className="h-28 w-full object-cover" style={{ objectPosition: t.heroPosition }} />
        </div>
        <div className="grid grid-cols-4 gap-2 p-3">
          {t.products.map((p) => (
            <span key={p.image}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="aspect-square w-full rounded object-cover" style={{ objectPosition: p.position }} />
              <span className="mt-1 block truncate text-[10.5px]">{p.name[lang]}</span>
            </span>
          ))}
        </div>
      </div>
    );
  } else if (kind === 'coupon' && target.length > 1) {
    const [code, off] = couponIn(approval);
    title = fill(c.couponNewT, { x: code, n: off });
    done = fill(c.couponNewDone, { x: code });
    body = <p className="text-[14px] text-muted">{c.couponNewP}</p>;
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
    cost = fill(c.costWa, { n: Math.max(0, waLimit(s, limits.whatsapp) - usage.whatsapp) });
    body = (
      <div className="mt-1 rounded-lg bg-[#EFEAE2] p-3">
        <p className="ms-auto max-w-[92%] rounded-lg rounded-se-sm bg-[#D9FDD3] px-3 py-2 text-[13.5px] leading-relaxed text-[#111B21]">{c.replyMsg.replace(/Atelier Lina|أتولييه لينا/, storeName)}</p>
        {o && (
          <p className="mt-2 text-[12px] text-[#54656F]">
            {o.id} · {money(subtotalOf(o), lang)}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={cn('rounded-xl border bg-white', state === 'waiting' ? 'border-brand/30 shadow-[0_0_0_3px_rgb(47_91_255/0.06)]' : 'border-line', compact ? 'p-3.5' : 'p-4')}>
      <div className="flex items-start gap-2">
        {kind === 'reply' ? <IcWhatsApp size={16} className="mt-0.5 text-success" /> : <IcSparkle size={16} className="mt-0.5 text-brand" />}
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
              <button type="button" className="ms-auto text-muted hover:text-ink hover:underline" onClick={() => desk.undo(approval.id)}>
                {c.undo}
              </button>
            </>
          ) : (
            <span className="text-muted">{state === 'rejected' ? c.rejected : c.undone}</span>
          )}
        </div>
      )}
      {state === 'approved' && open && (
        <SmartLink href={open.href} className={cn(btn('dark', 'sm'), 'mt-3')}>
          {open.label}
        </SmartLink>
      )}
    </div>
  );
}
