'use client';
// The assistant beside every screen. It knows which screen is open and what is
// selected, answers with numbers and links, and prepares changes as approval cards.
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { tr, type Lang } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { shellCopy } from '@/content/desk/shell';
import { STORE_TRADES } from '@/components/landing/data/store-demo';
import { analyticsCopy } from '@/content/desk/more';
import { describeCopy } from '@/content/desk/products';
import { costOf, customerById, productById, subtotalOf } from '@/lib/desk/data';
import { courierOf, customersOf, desk, limitsOf, landingPagesOf, ordersOf, productsOf, runningOut, soldBy, trafficOf, usageOf, useDesk, type ChatMessage, type DeskState } from '@/lib/desk/store';
import { SmartLink } from '@/components/ui/SmartLink';
import { ApprovalCard } from './ApprovalCard';
import { useDeskUi, type ScreenId } from './DeskProvider';
import { IcArrowNext, IcClose, IcMic, IcSend, IcSparkle } from './icons-extra';
import { btn, fill, money, num, pct } from './ui';

export const screenOf = (pathname: string): ScreenId => {
  const seg = pathname.replace(/^\/(en|fr|ar)/, '').split('/')[2] as ScreenId | undefined;
  return seg ?? 'home';
};

/** What to suggest: a store without products starts with building it, one without orders with its pages. */
export function chipsFor(screen: ScreenId, s: DeskState, lang: Lang): string[] {
  const t = (k: keyof typeof aiCopy) => tr(aiCopy[k], lang);
  if (s.sample) return CHIPS[screen].map(t);
  const p = productsOf(s)[0];
  if (!p) return [t('sBuild')];
  const landing = fill(t('sLandingP'), { p: p.name[lang] });
  return ordersOf(s).length ? [t('sConfirm'), t('sSales'), landing] : [landing, t('sCoupon')];
}

const CHIPS: Record<ScreenId, ReadonlyArray<keyof typeof aiCopy>> = {
  home: ['sShip', 'sSales', 'sStock'],
  orders: ['sConfirm', 'sShip', 'sRisky'],
  products: ['sPhotos', 'sStock', 'sLanding'],
  store: ['sBuild', 'sLanding', 'sPhotos'],
  customers: ['sBestCustomer', 'sRisky', 'sCoupon'],
  delivery: ['sShip', 'sConfirm'],
  marketing: ['sCoupon', 'sLanding'],
  analytics: ['sSales', 'sStock'],
  assistant: ['sShip', 'sLanding', 'sCoupon'],
  settings: ['sSales'],
  billing: ['sSales'],
};

/** Last 7 days against the 7 before, for the scripted "how were sales" answer. */
function week(s: DeskState) {
  const orders = ordersOf(s).filter((o) => o.status !== 'cancelled');
  const cur = orders.filter((o) => o.daysAgo < 7);
  const prev = orders.filter((o) => o.daysAgo >= 7 && o.daysAgo < 14);
  return {
    o: cur.length,
    s: cur.reduce((a, o) => a + subtotalOf(o), 0),
    p: cur.reduce((a, o) => a + subtotalOf(o) - costOf(o), 0),
    d: prev.length ? cur.length - prev.length : 0,
  };
}

function Reply({ m, lang, s, onChip }: { m: ChatMessage; lang: Lang; s: DeskState; onChip: (t: string) => void }) {
  const t = (k: keyof typeof aiCopy) => tr(aiCopy[k], lang);
  const approval = m.approval ? s.approvals.find((a) => a.id === m.approval) : undefined;
  const orders = ordersOf(s);
  const link = (href: string, label: string) => (
    <SmartLink href={href} className={cn(btn('ghost', 'sm'), 'mt-3')}>
      {label}
      <IcArrowNext size={15} />
    </SmartLink>
  );
  let text = '';
  let extra: React.ReactNode = null;
  switch (m.intent) {
    case 'ship':
      text = approval ? fill(t('rShip'), { n: approval.target.length, co: courierOf(s)?.name ?? 'Yalidine' }) : t('rShipNone');
      break;
    case 'confirm': {
      const q = orders.filter((o) => o.status === 'toConfirm');
      const read = q.filter((o) => o.wa === 'read').length;
      text = !q.length ? t('rConfirmNone') : fill(t(read ? 'rConfirmRead' : 'rConfirm'), { n: q.length, r: read });
      if (q.length) extra = link('/dashboard/orders/confirm', t('openFocus'));
      break;
    }
    case 'landing': {
      const pid = approval?.target[0];
      const has = m.about?.[0];
      const page = has ? landingPagesOf(s).find((lp) => lp.id === has) : undefined;
      if (pid) text = pid === 'p5' ? t('rLanding') : fill(t('rLandingAny'), { p: productById(pid).name[lang] });
      else if (has === 'empty') {
        text = t('rNoProducts');
        extra = link('/dashboard/products?add=photo', t('openPhoto'));
      } else if (page) {
        text = fill(t('rLandingHas'), { p: productById(page.product).name[lang] });
        extra = link(`/editor?page=${page.id}`, t('openPage'));
      } else text = t('rLandingNone');
      break;
    }
    case 'pagesCapped':
      text = fill(t('rPagesCapped'), { n: limitsOf(s).landingPages ?? '' });
      extra = link('/dashboard/billing', t('seePlans'));
      break;
    case 'coupon':
      text = !approval ? fill(t('rCouponHas'), { x: m.about?.[0] ?? 'KARAKOU15' }) : approval.target.length > 1 ? t('rCouponNew') : t('rCoupon');
      break;
    case 'noCourier':
      text = t('rNoCourier');
      extra = link('/dashboard/delivery?tab=couriers', t('openCouriers'));
      break;
    case 'store':
      text = t('rStore');
      break;
    case 'askTrade':
      text = t('rAskTrade');
      extra = (
        <div className="flex flex-wrap gap-2">
          {STORE_TRADES.map((x) => (
            <button key={x.domain} type="button" onClick={() => onChip(tr(x.label, lang))} className="rounded-full border border-line px-3 py-1.5 text-[13px] hover:border-ink/30">
              {tr(x.label, lang)}
            </button>
          ))}
        </div>
      );
      break;
    case 'look':
      text = t('rLook');
      extra = link('/editor', t('openEditor'));
      break;
    case 'price': {
      const pid = m.about?.[0];
      if (approval) text = t('rPrice');
      else if (pid === 'delivery') {
        text = t('rPriceDelivery');
        extra = link('/dashboard/delivery?tab=prices', t('openPrices'));
      } else if (pid) {
        const p = productById(pid);
        text = fill(t('rPriceNow'), {
          p: p.name[lang],
          m: money(p.price, lang),
          x: num(p.price + 500, lang),
        });
      } else text = t('rPriceWhich');
      break;
    }
    case 'returns': {
      const ended = orders.filter((o) => o.daysAgo < 14 && (o.status === 'delivered' || o.status === 'returned'));
      const back = ended.filter((o) => o.status === 'returned').length;
      text = back ? fill(t('rReturns'), { r: back, n: ended.length, p: pct(back / ended.length, lang) }) : t('rReturnsNone');
      if (back) extra = link('/dashboard/orders?tab=returned', t('openOrders'));
      break;
    }
    case 'bestCustomer': {
      const paid = orders.filter((o) => o.status !== 'cancelled' && o.status !== 'returned' && o.status !== 'toConfirm');
      const top = customersOf(s)
        .map((cu) => {
          const list = paid.filter((o) => o.customer === cu.id);
          return { cu, n: list.length, m: list.reduce((a, o) => a + subtotalOf(o), 0) };
        })
        .sort((a, b) => b.m - a.m)[0];
      if (top?.n) {
        text = fill(t('rBestCustomer'), { name: top.cu.name, n: top.n, m: money(top.m, lang) });
        extra = link(`/dashboard/customers?customer=${top.cu.id}`, t('openCustomer'));
      } else text = t('rNoOrders');
      break;
    }
    case 'bestProduct': {
      const top = Object.entries(soldBy(orders, 14))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);
      text = top.length ? [t('rBestProduct'), ...top.map(([id, n]) => fill(t('rBestLine'), { p: productById(id).name[lang], n }))].join('\n') : t('rNoOrders');
      if (top.length) extra = link('/dashboard/analytics', t('openAnalytics'));
      break;
    }
    case 'describe': {
      const pid = m.about?.[0] ?? 'empty';
      if (pid === 'empty') {
        text = t('rNoProducts');
        break;
      }
      const p = productById(pid);
      text = fill(t('rDescribe'), { p: p.name[lang] });
      extra = (
        <>
          <p className="rounded-lg bg-paper px-3 py-2.5 text-[14px] leading-relaxed shadow-[inset_0_0_0_1px_var(--color-line)]">{fill(tr(describeCopy[p.category], lang), { p: p.name[lang] })}</p>
          {link(`/dashboard/products?product=${p.id}`, t('openProduct'))}
        </>
      );
      break;
    }
    case 'sales': {
      const w = week(s);
      if (!orders.length) {
        text = t('rNoOrders');
        extra = link('/dashboard/store', t('openStore'));
        break;
      }
      text = fill(t('rSales'), { o: w.o, s: money(w.s, lang), p: money(w.p, lang) });
      if (w.d) text += fill(t(w.d > 0 ? 'rSalesMore' : 'rSalesLess'), { d: Math.abs(w.d) });
      const top = trafficOf(s)[0];
      if (s.sample && top) text += fill(t('rSalesFrom'), { x: tr(analyticsCopy[`src_${top.id}`], lang) });
      extra = link('/dashboard/analytics', t('openAnalytics'));
      break;
    }
    case 'stock': {
      const list = productsOf(s);
      if (!list.length) {
        text = t('rNoProducts');
        break;
      }
      const soon = runningOut(s).map((x) =>
        fill(t('rStockSoon'), {
          p: x.p.name[lang],
          n: x.p.stock,
          d: Math.max(1, Math.round(x.days)),
        }),
      );
      const out = list.filter((p) => p.stock <= 0).map((p) => p.name[lang]);
      text = [...(soon.length ? soon : [t('rStockOk')]), ...(out.length ? [fill(t('rStockOut'), { p: out.join(lang === 'ar' ? '، ' : ', ') })] : [])].join('\n');
      extra = link('/dashboard/products?tab=stock', t('openStock'));
      break;
    }
    case 'reply': {
      const o = approval ? orders.find((x) => x.id === approval.target[0]) : undefined;
      text = o ? fill(t('rReply'), { name: customerById(o.customer).name }) : t('rReplyNone');
      break;
    }
    case 'photos': {
      const list = productsOf(s);
      const n = list.filter((p) => p.missing.includes('photo')).length;
      text = !list.length ? t('rNoProducts') : n ? fill(t('rPhotos'), { n }) : t('rPhotosNone');
      if (n || !list.length) extra = link(n ? '/dashboard/products' : '/dashboard/products?add=photo', t(n ? 'openProducts' : 'openPhoto'));
      break;
    }
    case 'capped':
      text = fill(t('rCapped'), { n: num(limitsOf(s).assistant, lang) });
      extra = link('/dashboard/billing', t('seePlans'));
      break;
    default:
      text = t('rHelp');
      extra = (
        <div className="mt-3 flex flex-wrap gap-2">
          {chipsFor('home', s, lang).map((x) => (
            <button key={x} type="button" onClick={() => onChip(x)} className="rounded-full border border-line px-3 py-1.5 text-start text-[13px] hover:border-ink/30">
              {x}
            </button>
          ))}
        </div>
      );
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[14.5px] leading-relaxed whitespace-pre-line">{text}</p>
      {extra}
      {approval && <ApprovalCard approval={approval} compact />}
    </div>
  );
}

export function AssistantPanel() {
  const { c, lang } = useCopy(shellCopy, { personalized: true });
  const { c: ai } = useCopy(aiCopy, { personalized: true });
  const { panelOpen, setPanelOpen, selection, ask } = useDeskUi();
  const s = useDesk();
  const pathname = usePathname();
  const screen = screenOf(pathname);
  const [draft, setDraft] = useState('');
  const [listening, setListening] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const left = limitsOf(s).assistant - usageOf(s).assistant;
  const lastAi = [...s.chat].reverse().find((m) => m.from === 'ai');

  // The newest reply "types" for a moment, then appears.
  const prevLen = useRef(s.chat.length);
  useEffect(() => {
    if (s.chat.length > prevLen.current && lastAi) {
      setPending(lastAi.id);
      const t = setTimeout(() => setPending(null), 850);
      prevLen.current = s.chat.length;
      return () => clearTimeout(t);
    }
    prevLen.current = s.chat.length;
  }, [s.chat.length, lastAi]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [s.chat.length, pending]);

  useEffect(() => {
    if (panelOpen) setTimeout(() => input.current?.focus(), 60);
  }, [panelOpen]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    ask(t);
    setDraft('');
  };

  const listen = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      setDraft(chipsFor('home', s, lang)[0] ?? '');
    }, 1400);
  };

  if (!panelOpen) return null;
  const screenName = tr(shellCopy[screen], lang);

  return (
    <>
      <div className="fixed inset-0 z-40 bg-navy/20 xl:hidden" onClick={() => setPanelOpen(false)} />
      <aside aria-label={c.panelTitle} className="fixed inset-y-0 end-0 z-50 flex w-full flex-col border-s border-line bg-white sm:w-[400px] max-xl:shadow-float animate-[fade-in_.2s_ease-out_both]">
        <div className="flex flex-none items-center gap-2 px-5 pt-4 pb-3">
          <span className="grid size-7 place-items-center rounded-lg bg-brand-wash text-brand">
            <IcSparkle size={16} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold">{c.panelTitle}</p>
            <p className="text-[12px] text-muted">{fill(c.turnsLeft, { n: Math.max(0, left) })}</p>
          </div>
          {s.chat.length > 0 && (
            <button type="button" onClick={() => desk.clearChat()} className="rounded-md px-2 py-1 text-[13px] text-muted hover:bg-mist hover:text-ink">
              {c.newChat}
            </button>
          )}
          <button type="button" onClick={() => setPanelOpen(false)} aria-label={c.closeAssistant} className="grid size-8 place-items-center rounded-lg text-muted hover:bg-mist hover:text-ink">
            <IcClose size={17} />
          </button>
        </div>
        <div className="mx-5 flex flex-none items-center gap-1.5 border-b border-line pb-3 text-[12.5px] text-muted">
          <span className="size-1.5 rounded-full bg-success" />
          {c.onScreen} <span className="text-ink">{screenName}</span>
          {selection > 0 && <span>· {fill(c.selected, { n: selection })}</span>}
        </div>

        <div ref={list} className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
          <div className="flex flex-col gap-5">
            <p className="text-[14.5px] leading-relaxed text-slate">{ai.hello}</p>
            {s.chat.map((m) =>
              m.from === 'you' ? (
                <p key={m.id} className="ms-auto max-w-[85%] rounded-2xl rounded-ee-md bg-mist px-3.5 py-2 text-[14.5px]">
                  {m.text}
                </p>
              ) : pending === m.id ? (
                <span key={m.id} className="flex items-center gap-2 text-[13.5px] text-muted">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="size-1.5 animate-soft-pulse rounded-full bg-brand" style={{ animationDelay: `${i * 0.18}s` }} />
                    ))}
                  </span>
                  {c.thinking}
                </span>
              ) : (
                <Reply key={m.id} m={m} lang={lang} s={s} onChip={send} />
              ),
            )}
          </div>
        </div>

        {s.chat.length === 0 && (
          <div className="flex flex-none flex-wrap gap-2 px-5 pb-3">
            {chipsFor(screen, s, lang).map((x) => (
              <button key={x} type="button" onClick={() => send(x)} className="rounded-full border border-line px-3 py-1.5 text-start text-[13px] hover:border-ink/30">
                {x}
              </button>
            ))}
          </div>
        )}

        <form
          className="m-4 mt-1 flex flex-none items-end gap-1 rounded-xl border border-edge bg-white p-1.5 focus-within:border-brand"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <textarea
            ref={input}
            rows={1}
            value={listening ? '' : draft}
            placeholder={listening ? '…' : c.writePh}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send(draft);
              }
            }}
            className="max-h-32 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-[14.5px] outline-none"
          />
          <button
            type="button"
            onClick={listen}
            aria-label={c.voice}
            className={cn('grid size-9 place-items-center rounded-lg', listening ? 'bg-danger-bg text-danger-strong' : 'text-muted hover:bg-mist hover:text-ink')}
          >
            <IcMic size={18} className={listening ? 'animate-soft-pulse' : undefined} />
          </button>
          <button type="submit" aria-label={c.send} disabled={!draft.trim()} className="grid size-9 place-items-center rounded-lg bg-brand text-white disabled:bg-mist disabled:text-faint">
            <IcSend size={16} />
          </button>
        </form>
      </aside>
    </>
  );
}
