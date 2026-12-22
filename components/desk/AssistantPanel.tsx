'use client';
// The assistant beside every screen. It knows which screen is open and what is
// selected, answers with numbers and links, and prepares changes as approval cards.
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { tr, type Lang } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { PLAN_LIMITS } from '@/content/common';
import { aiCopy } from '@/content/desk/assistant';
import { shellCopy } from '@/content/desk/shell';
import { costOf, customerById, productById, PRODUCTS, subtotalOf } from '@/lib/desk/data';
import { desk, ordersOf, usageOf, useDesk, type ChatMessage, type DeskState } from '@/lib/desk/store';
import { SmartLink } from '@/components/ui/SmartLink';
import { ApprovalCard } from './ApprovalCard';
import { useDeskUi, type ScreenId } from './DeskProvider';
import { IcArrowNext, IcClose, IcMic, IcSend, IcSparkle } from './icons-extra';
import { btn, fill, money } from './ui';

export const screenOf = (pathname: string): ScreenId => {
  const seg = pathname.replace(/^\/(en|fr|ar)/, '').split('/')[2] as ScreenId | undefined;
  return seg ?? 'home';
};

const CHIPS: Record<ScreenId, ReadonlyArray<keyof typeof aiCopy>> = {
  home: ['sShip', 'sSales', 'sStock'],
  orders: ['sConfirm', 'sShip', 'sRisky'],
  products: ['sPhotos', 'sStock', 'sLanding'],
  store: ['sLanding', 'sPhotos'],
  customers: ['sRisky', 'sCoupon'],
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
    d: Math.max(0, cur.length - prev.length),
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
      text = approval ? fill(t('rShip'), { n: approval.target.length }) : t('rShipNone');
      break;
    case 'confirm': {
      const q = orders.filter((o) => o.status === 'toConfirm');
      text = fill(t('rConfirm'), { n: q.length, r: q.filter((o) => o.wa === 'read').length });
      extra = link('/dashboard/orders/confirm', t('openFocus'));
      break;
    }
    case 'landing': {
      const pid = approval?.target[0];
      text = !pid ? t('rLandingNone') : pid === 'p5' ? t('rLanding') : fill(t('rLandingAny'), { p: productById(pid).name[lang] });
      break;
    }
    case 'coupon':
      text = t('rCoupon');
      break;
    case 'sales': {
      const w = week(s);
      text = fill(t('rSales'), { o: w.o, s: money(w.s, lang), p: money(w.p, lang), d: w.d });
      extra = link('/dashboard/analytics', t('openAnalytics'));
      break;
    }
    case 'stock':
      text = t('rStock');
      extra = link('/dashboard/products?tab=stock', t('openStock'));
      break;
    case 'reply': {
      const o = approval ? orders.find((x) => x.id === approval.target[0]) : undefined;
      text = fill(t('rReply'), { name: o ? customerById(o.customer).name : '' });
      break;
    }
    case 'photos':
      text = fill(t('rPhotos'), { n: PRODUCTS.filter((p) => p.missing.includes('photo')).length });
      extra = link('/dashboard/products?add=photo', t('openPhoto'));
      break;
    case 'capped':
      text = t('rCapped');
      extra = link('/dashboard/billing', t('seePlans'));
      break;
    default:
      text = t('rHelp');
      extra = (
        <div className="mt-3 flex flex-wrap gap-2">
          {(['sShip', 'sLanding', 'sSales'] as const).map((k) => (
            <button key={k} type="button" onClick={() => onChip(t(k))} className="rounded-full border border-line px-3 py-1.5 text-[13px] hover:border-ink/30">
              {t(k)}
            </button>
          ))}
        </div>
      );
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[14.5px] leading-relaxed">{text}</p>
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
  const left = (PLAN_LIMITS.Growth.assistant ?? 0) - usageOf(s).assistant;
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
      setDraft(ai.sShip);
    }, 1400);
  };

  if (!panelOpen) return null;
  const screenName = tr(shellCopy[screen], lang);

  return (
    <>
      <div className="fixed inset-0 z-40 bg-navy/20 xl:hidden" onClick={() => setPanelOpen(false)} />
      <aside
        aria-label={c.panelTitle}
        className="fixed inset-y-0 end-0 z-50 flex w-full flex-col border-s border-line bg-white sm:w-[400px] max-xl:shadow-float animate-[fade-in_.2s_ease-out_both]"
      >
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
            {CHIPS[screen].map((k) => (
              <button key={k} type="button" onClick={() => send(tr(aiCopy[k], lang))} className="rounded-full border border-line px-3 py-1.5 text-start text-[13px] hover:border-ink/30">
                {tr(aiCopy[k], lang)}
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
          <button type="button" onClick={listen} aria-label={c.voice} className={cn('grid size-9 place-items-center rounded-lg', listening ? 'bg-danger-bg text-danger-strong' : 'text-muted hover:bg-mist hover:text-ink')}>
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
