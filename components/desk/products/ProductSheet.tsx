'use client';
// One product: photo, money per sale, stock, sales, what it still needs before it sells
// well (fixed in place with AI), and its landing page.
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { describeCopy, productsCopy } from '@/content/desk/products';
import { PRODUCTS, type MissingInfo, type Product } from '@/lib/desk/data';
import { shrinkPhoto } from '@/lib/desk/photo';
import { desk, landingPagesOf, ordersOf, productsOf, soldBy, useDesk } from '@/lib/desk/store';
import { SmartLink } from '@/components/ui/SmartLink';
import { useDeskUi } from '../DeskProvider';
import { BASE } from '../nav';
import { IcCamera, IcCheck, IcMinus, IcPlus, IcSparkle } from '../icons-extra';
import { btn, fill, money, num, pct, runsOutText, Sheet, Spark, Thumb } from '../ui';

export function ProductSheet({ id, onClose, onSaved }: { id: string | null; onClose: () => void; onSaved: (msg: string) => void }) {
  const { c, lang } = useCopy(productsCopy);
  const { ask } = useDeskUi();
  const s = useDesk();
  const p = id ? productsOf(s).find((x) => x.id === id) : undefined;
  const [stock, setStock] = useState(0);
  const [draft, setDraft] = useState<{ what: MissingInfo; state: 'busy' | 'ready' } | null>(null);
  const [busyPhoto, setBusyPhoto] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (p) setStock(p.stock);
    setDraft(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  useEffect(() => {
    if (draft?.state !== 'busy') return;
    const t = setTimeout(() => setDraft((d) => (d ? { ...d, state: 'ready' } : d)), 700);
    return () => clearTimeout(t);
  }, [draft]);

  if (!p) return <Sheet open={false} onClose={onClose} title="">{null}</Sheet>;

  const orders = ordersOf(s);
  const days = Array.from({ length: 14 }, (_, i) => soldBy(orders.filter((o) => o.daysAgo === 13 - i), 14)[p.id] ?? 0);
  const sold14 = days.reduce((a, b) => a + b, 0);
  const per7 = soldBy(orders, 7)[p.id] ?? 0;
  const profit = p.price - p.cost;
  const page = landingPagesOf(s).find((lp) => lp.product === p.id);
  const known = PRODUCTS.some((x) => x.id === p.id);
  const desc = s.descriptions[p.id];
  const written = (l: typeof lang) => fill(tr(describeCopy[p.category], l), { p: p.name[l] });

  const keep = () => {
    if (!draft) return;
    if (draft.what === 'description') desk.fix(p.id, 'description', { description: { en: written('en'), fr: written('fr'), ar: written('ar') } });
    else desk.fix(p.id, draft.what);
    setDraft(null);
  };
  const addPhoto = async (f: File | undefined) => {
    if (!f || !f.type.startsWith('image/')) return;
    setBusyPhoto(true);
    try {
      desk.fix(p.id, 'photo', { photo: await shrinkPhoto(f) });
    } finally {
      setBusyPhoto(false);
    }
  };

  const checks: { what: MissingInfo; label: string; action: string }[] = [
    { what: 'photo', label: c.rPhoto, action: c.makePhoto },
    { what: 'description', label: c.rDescription, action: c.write },
    { what: 'translation', label: c.rTranslation, action: c.translate },
  ];

  return (
    <Sheet
      open={!!id}
      onClose={onClose}
      title={p.name[lang]}
      footer={
        <div className="flex w-full items-center gap-2">
          <label className="me-auto flex cursor-pointer items-center gap-2.5 text-[14px]">
            <input
              type="checkbox"
              role="switch"
              checked={p.status === 'active'}
              onChange={(e) => desk.setHidden(p.id, !e.target.checked)}
              className="peer sr-only"
            />
            <span className="relative h-5 w-9 rounded-full bg-track transition-colors peer-checked:bg-success peer-focus-visible:outline-2 peer-focus-visible:outline-brand after:absolute after:start-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4" />
            {p.status === 'active' ? c.active : c.hidden}
          </label>
          <button type="button" className={btn('ghost')} onClick={onClose}>
            {c.close}
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-6">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt="" className="aspect-[16/10] w-full rounded-xl object-cover" style={{ objectPosition: p.position }} />
        ) : (
          <div className="grid aspect-[16/10] w-full place-items-center rounded-xl" style={{ background: p.tint }}>
            <div className="flex flex-col items-center gap-3 text-center">
              <Thumb product={p} size={56} className="rounded-lg bg-white/60" />
              <span className="text-[14px] text-muted">{c.mPhoto}</span>
              <button type="button" className={btn('ghost', 'sm')} onClick={() => file.current?.click()} disabled={busyPhoto}>
                <IcCamera size={15} />
                {c.makePhoto}
              </button>
            </div>
          </div>
        )}
        <input ref={file} type="file" accept="image/*" className="sr-only" onChange={(e) => addPhoto(e.target.files?.[0])} />

        <dl className="grid grid-cols-3 gap-3">
          <Stat label={c.price} value={money(p.price, lang)} />
          <Stat label={c.cost} value={money(p.cost, lang)} />
          <Stat label={c.margin} value={money(profit, lang)} note={pct(profit / p.price, lang)} />
        </dl>

        <section className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
          <div>
            <h3 className="text-[14px] text-slate">{c.stock}</h3>
            <div className="mt-2 flex items-center gap-1">
              <Step label={c.less} onClick={() => setStock((v) => Math.max(0, v - 1))}>
                <IcMinus size={16} />
              </Step>
              <input
                type="number"
                inputMode="numeric"
                aria-label={c.stock}
                value={stock}
                onChange={(e) => setStock(Math.max(0, Number(e.target.value) || 0))}
                className="h-10 w-16 rounded-lg border border-edge text-center text-[16px] font-medium tabular-nums outline-none focus:border-brand"
              />
              <Step label={c.more} onClick={() => setStock((v) => v + 1)}>
                <IcPlus size={16} />
              </Step>
              {stock !== p.stock && (
                <button
                  type="button"
                  className={cn(btn('primary', 'sm'), 'ms-2')}
                  onClick={() => {
                    desk.setStocks({ [p.id]: stock });
                    onSaved(c.stockSaved);
                  }}
                >
                  {c.save}
                </button>
              )}
            </div>
            <p className="mt-2 text-[13px] text-muted">{runsOutText(stock, per7, c)}</p>
          </div>
          <div className="min-w-[150px] flex-1 sm:max-w-[220px]">
            <p className="flex items-baseline justify-between text-[14px] text-slate">
              {c.sold14} <span className="text-[16px] font-medium text-ink tabular-nums">{num(sold14, lang)}</span>
            </p>
            <Spark data={days} height={34} className="mt-1.5" />
          </div>
        </section>

        {p.sizes && (
          <section className="flex items-center gap-3 border-t border-line pt-5">
            <h3 className="text-[14px] text-slate">{c.sizes}</h3>
            <div className="flex flex-wrap gap-1.5">
              {p.sizes.map((z) => (
                <span key={z} className="rounded-md px-2.5 py-1 text-[13.5px] shadow-[inset_0_0_0_1px_var(--color-line)]">
                  {z}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="border-t border-line pt-5">
          <h3 className="text-[15px] font-semibold">{c.ready}</h3>
          <ul className="mt-3 flex flex-col">
            {checks.map((k) => {
              const missing = p.missing.includes(k.what);
              const mine = draft?.what === k.what;
              return (
                <li key={k.what} className="border-b border-line py-2.5 last:border-0">
                  <div className="flex min-h-8 items-center gap-3">
                    <span className={cn('grid size-5 flex-none place-items-center rounded-full', missing ? 'shadow-[inset_0_0_0_1.5px_var(--color-edge)]' : 'bg-success text-white')}>
                      {!missing && <IcCheck size={12} />}
                    </span>
                    <span className={cn('flex-1 text-[15px]', missing && 'text-slate')}>{k.label}</span>
                    {missing && !mine && (
                      <button
                        type="button"
                        className="flex items-center gap-1.5 text-[14px] font-medium text-brand hover:underline"
                        onClick={() => (k.what === 'photo' ? file.current?.click() : setDraft({ what: k.what, state: 'busy' }))}
                      >
                        <IcSparkle size={14} />
                        {k.action}
                      </button>
                    )}
                  </div>
                  {mine && (
                    <div className="ms-8 mt-2 rounded-lg bg-brand-wash/60 p-3 text-[14px] leading-relaxed animate-[fade-in_.2s_ease-out_both]">
                      {draft.state === 'busy' ? (
                        <span className="flex gap-1 py-1" aria-label="…">
                          {[0, 1, 2].map((i) => (
                            <span key={i} className="size-1.5 animate-bounce rounded-full bg-brand/60" style={{ animationDelay: `${i * 120}ms` }} />
                          ))}
                        </span>
                      ) : (
                        <>
                          {k.what === 'description' ? (
                            <p>{written(lang)}</p>
                          ) : (
                            <ul className="flex flex-col gap-1">
                              {(['en', 'ar', 'fr'] as const).map((l) => (
                                <li key={l} dir={l === 'ar' ? 'rtl' : 'ltr'} className="text-start">
                                  {p.name[l]}
                                </li>
                              ))}
                            </ul>
                          )}
                          <div className="mt-2.5 flex gap-2">
                            <button type="button" className={btn('primary', 'sm')} onClick={keep}>
                              {c.save}
                            </button>
                            <button type="button" className={btn('quiet', 'sm')} onClick={() => setDraft(null)}>
                              {c.close}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  {k.what === 'description' && !missing && desc && <p className="ms-8 mt-1 text-[13.5px] text-muted">{desc[lang]}</p>}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div>
            <h3 className="text-[15px] font-semibold">{c.landing}</h3>
            <p className="mt-0.5 text-[14px] text-muted">
              {page ? fill(c.landingLive, { v: num(page.visits, lang), o: num(page.orders, lang) }) : c.landingNone}
            </p>
          </div>
          {page ? (
            <SmartLink href={`${BASE}/store?tab=landing`} className={btn('ghost', 'sm')}>
              {c.landing}
            </SmartLink>
          ) : (
            known && (
              <button type="button" className={btn('ghost', 'sm')} onClick={() => ask(fill(c.aiLanding, { p: p.name[lang] }), [p.id])}>
                <IcSparkle size={15} />
                {c.makeLanding}
              </button>
            )
          )}
        </section>
      </div>
    </Sheet>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-lg bg-paper p-3 shadow-[inset_0_0_0_1px_var(--color-line)]">
      <dt className="text-[12.5px] text-muted">{label}</dt>
      <dd className="mt-1 text-[15.5px] font-medium whitespace-nowrap tabular-nums">{value}</dd>
      {note && <dd className="text-[12.5px] text-success tabular-nums">{note}</dd>}
    </div>
  );
}

function Step({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-10 place-items-center rounded-lg text-slate hover:bg-mist hover:text-ink">
      {children}
    </button>
  );
}

export type { Product };
