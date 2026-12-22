'use client';
// Marketing: coupons, quantity offers and ad pixels. The assistant can suggest a coupon
// for slow products; it waits for approval like everything else.
import { useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { marketingCopy } from '@/content/desk/more';
import { PIXELS, productById } from '@/lib/desk/data';
import { couponsOf, desk, offersOf, pixelOn, useDesk, visitsOf } from '@/lib/desk/store';
import { useDeskUi } from '../DeskProvider';
import { IcCheck, IcPlus, IcSparkle } from '../icons-extra';
import { btn, Empty, fill, money, num, PageHead, Screen, Sheet, Thumb, useTab, useToast } from '../ui';

const TABS = ['coupons', 'offers', 'pixels'] as const;

export function MarketingScreen() {
  const { c, lang } = useCopy(marketingCopy);
  const { ask } = useDeskUi();
  const s = useDesk();
  const [tab, setTab] = useTab(TABS, 'coupons');
  const [toast, toastNode] = useToast();
  const [form, setForm] = useState(false);
  const [code, setCode] = useState('');
  const [off, setOff] = useState('10');
  const [pixelForm, setPixelForm] = useState<string | null>(null);

  return (
    <Screen>
      <PageHead
        title={c.title}
        tabs={[
          { id: 'coupons', label: c.tCoupons, count: couponsOf(s).length },
          { id: 'offers', label: c.tOffers },
          { id: 'pixels', label: c.tPixels },
        ]}
        tab={tab}
        onTab={(t) => setTab(t as (typeof TABS)[number])}
      />

      {tab === 'coupons' && (
        <div className="mt-6 max-w-[860px]">
          <div className="flex justify-end gap-2">
            <button type="button" className={btn('quiet')} onClick={() => ask(tr(aiCopy.sCoupon, lang))}>
              <IcSparkle size={16} className="text-brand" />
              {c.suggest}
            </button>
            <button type="button" className={btn('ghost')} onClick={() => (setCode(''), setOff('10'), setForm(true))}>
              <IcPlus size={16} />
              {c.newCoupon}
            </button>
          </div>
          {!couponsOf(s).length && <Empty title={c.noCoupons} />}
          <div className={cn('mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]', !couponsOf(s).length && 'hidden')}>
            <table className="w-full text-[14.5px]">
              <thead>
                <tr className="border-b border-line text-[13px] text-muted">
                  <th className="px-4 py-2.5 text-start font-normal">{c.colCode}</th>
                  <th className="px-4 py-2.5 text-start font-normal">{c.colOff}</th>
                  <th className="px-4 py-2.5 text-end font-normal">{c.colUses}</th>
                  <th className="px-4 py-2.5 text-end font-normal" />
                </tr>
              </thead>
              <tbody>
                {couponsOf(s).map((k) => (
                  <tr key={k.code} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-mono text-[15px] font-semibold tracking-wide">{k.code}</td>
                    <td className="px-4 py-3">{k.kind === 'percent' ? `${k.off}%` : money(k.off, lang)}</td>
                    <td className="px-4 py-3 text-end tabular-nums">{fill(c.times, { n: k.uses })}</td>
                    <td className={cn('px-4 py-3 text-end', k.status === 'active' ? 'text-success' : 'text-muted')}>{k.status === 'active' ? c.active : c.ended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'offers' && (
        <div className="mt-6 max-w-[860px]">
          <p className="text-[14.5px] text-muted">{c.offersLede}</p>
          {!offersOf(s).length && <Empty title={c.noOffers} />}
          <ul className={cn('mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]', !offersOf(s).length && 'hidden')}>
            {offersOf(s).map((o) => {
              const p = productById(o.product);
              const isOn = o.status === 'active';
              return (
                <li key={o.product} className="flex flex-wrap items-center gap-4 border-b border-line px-4 py-3.5 last:border-0">
                  <Thumb product={p} size={44} className="rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-medium">{p.name[lang]}</span>
                    <span className="block text-[13.5px] text-muted">{o.tiers.map(([q, pr]) => fill(c.tier, { q, p: money(pr, lang) })).join(' · ')}</span>
                  </span>
                  <label className="flex cursor-pointer items-center gap-2.5 text-[14px]">
                    <input type="checkbox" role="switch" checked={isOn} onChange={() => desk.setOffer(o.product, !isOn)} className="peer sr-only" />
                    <span className="relative h-5 w-9 rounded-full bg-track transition-colors peer-checked:bg-success peer-focus-visible:outline-2 peer-focus-visible:outline-brand after:absolute after:start-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4" />
                    {isOn ? c.active : c.paused}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {tab === 'pixels' && (
        <div className="mt-6 max-w-[860px]">
          <p className="text-[14.5px] text-muted">{c.pixelsLede}</p>
          <ul className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
            {PIXELS.map((p) => {
              const on = pixelOn(s, p.id);
              return (
                <li key={p.id} className="border-b border-line px-4 py-3.5 last:border-0">
                  <div className="flex items-center justify-between gap-3">
                    <span>
                      <span className="block text-[15.5px] font-medium">{p.name}</span>
                      <span className="block text-[13.5px] text-muted">
                        {on
                          ? fill(c.events, {
                              n: num(
                                s.sample
                                  ? p.events
                                  : visitsOf(s)
                                      .slice(-7)
                                      .reduce((a, b) => a + b, 0),
                                lang,
                              ),
                            })
                          : c.notConnected}
                      </span>
                    </span>
                    {on ? (
                      <span className="flex items-center gap-3">
                        <IcCheck size={16} className="text-success" />
                        <button type="button" className="text-[14px] text-muted hover:text-ink" onClick={() => desk.setPixel(p.id, false)}>
                          {c.disconnect}
                        </button>
                      </span>
                    ) : pixelForm === p.id ? null : (
                      <button type="button" className={btn('ghost', 'sm')} onClick={() => setPixelForm(p.id)}>
                        {c.connect}
                      </button>
                    )}
                  </div>
                  {pixelForm === p.id && !on && (
                    <form
                      className="mt-3 flex gap-2"
                      onSubmit={(e) => {
                        e.preventDefault();
                        desk.setPixel(p.id, true);
                        setPixelForm(null);
                      }}
                    >
                      <input
                        autoFocus
                        dir="ltr"
                        required
                        placeholder={c.pixelId}
                        className="h-10 min-w-0 flex-1 rounded-lg border border-edge px-3 font-mono text-[14px] outline-none focus:border-brand"
                      />
                      <button type="submit" className={btn('primary', 'sm')}>
                        {c.connect}
                      </button>
                    </form>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <Sheet
        open={form}
        onClose={() => setForm(false)}
        title={c.newCoupon}
        footer={
          <button
            type="button"
            disabled={code.length < 3 || !(Number(off) > 0 && Number(off) < 100)}
            className={cn(btn('primary'), 'ms-auto disabled:opacity-40')}
            onClick={() => {
              desk.addCoupon(code, Number(off));
              setForm(false);
              toast(c.created);
            }}
          >
            {c.create}
          </button>
        }
      >
        <div className="grid grid-cols-[1fr_120px] gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13.5px] text-slate">{c.code}</span>
            <input
              dir="ltr"
              value={code}
              onChange={(e) =>
                setCode(
                  e.target.value
                    .toUpperCase()
                    .replace(/[^A-Z0-9]/g, '')
                    .slice(0, 16),
                )
              }
              placeholder="SUMMER15"
              className="h-11 rounded-lg border border-edge px-3 font-mono text-[15px] tracking-wide outline-none focus:border-brand"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13.5px] text-slate">{c.percent}</span>
            <input type="number" value={off} onChange={(e) => setOff(e.target.value)} className="h-11 rounded-lg border border-edge px-3 text-[15px] tabular-nums outline-none focus:border-brand" />
          </label>
        </div>
      </Sheet>
      {toastNode}
    </Screen>
  );
}
