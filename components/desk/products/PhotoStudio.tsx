'use client';
// "Add from a photo": pick a phone picture, watch MARSA work on it, compare before and
// after, check the filled-in fields, put it on sale. Uses one AI image.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import { productsCopy } from '@/content/desk/products';
import { useCopy } from '@/lib/use-copy';
import { PHOTO_DRAFT } from '@/lib/desk/data';
import { shrinkPhoto } from '@/lib/desk/photo';
import { desk, limitsOf, usageOf, useDesk } from '@/lib/desk/store';
import { IcCamera, IcCheck, IcSparkle } from '../icons-extra';
import { btn, fill, money, Sheet } from '../ui';

type Step = 'pick' | 'work' | 'done';

const PHONE_LOOK: CSSProperties = {
  filter: 'brightness(.72) contrast(.84) saturate(.68) sepia(.28)',
  transform: 'scale(1.14) rotate(-3deg)',
};

export function PhotoStudio({ open, onClose, onAdded }: { open: boolean; onClose: () => void; onAdded: (id: string) => void }) {
  const { c, lang } = useCopy(productsCopy);
  const s = useDesk();
  const left = limitsOf(s).aiImages - usageOf(s).aiImages;
  const [step, setStep] = useState<Step>('pick');
  const [own, setOwn] = useState<{ raw: string; clean: string } | null>(null);
  const [done, setDone] = useState(0);
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(PHOTO_DRAFT.price);
  const [stock, setStock] = useState(8);
  const [text, setText] = useState('');
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setStep('pick');
    setOwn(null);
    setDone(0);
    setName(PHOTO_DRAFT.name[lang]);
    setPrice(PHOTO_DRAFT.price);
    setStock(8);
    setText(PHOTO_DRAFT.description[lang]);
  }, [open, lang]);

  // Four short steps, then the result.
  useEffect(() => {
    if (step !== 'work') return;
    if (done >= 4) {
      const t = setTimeout(() => setStep('done'), 250);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDone((d) => d + 1), 420);
    return () => clearTimeout(t);
  }, [step, done]);

  const start = () => {
    setDone(0);
    setStep('work');
  };
  const pickFile = async (f: File | undefined) => {
    if (!f || !f.type.startsWith('image/')) return;
    const raw = URL.createObjectURL(f);
    try {
      setOwn({ raw, clean: await shrinkPhoto(f) });
      start();
    } catch {
      URL.revokeObjectURL(raw);
    }
  };
  const putOnSale = () => {
    const typed = name.trim() || PHOTO_DRAFT.name[lang];
    const same = typed === PHOTO_DRAFT.name[lang];
    const id = desk.addProductFromPhoto({
      name: same ? PHOTO_DRAFT.name : { en: typed, fr: typed, ar: typed },
      price: Math.max(0, Math.round(price)),
      stock: Math.max(0, Math.round(stock)),
      description: text === PHOTO_DRAFT.description[lang] ? PHOTO_DRAFT.description : { en: text, fr: text, ar: text },
      photo: own?.clean,
    });
    onAdded(id);
  };

  const steps = [c.w1, c.w2, c.w3, c.w4];
  const before = own?.raw ?? PHOTO_DRAFT.image;
  const after = own?.clean ?? PHOTO_DRAFT.image;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      wide
      title={c.studioT}
      footer={
        step === 'done' ? (
          <div className="flex w-full flex-wrap items-center gap-2">
            <p className="me-auto text-[13px] text-muted">{fill(c.usesImage, { n: Math.max(0, left - 1) })}</p>
            <button type="button" className={btn('ghost')} onClick={() => setStep('pick')}>
              {c.again}
            </button>
            <button type="button" className={btn('primary')} onClick={putOnSale}>
              {c.putOnSale}
            </button>
          </div>
        ) : undefined
      }
    >
      {step === 'pick' && (
        <div className="flex flex-col gap-5">
          <p className="text-[15px] text-slate">{c.studioP}</p>
          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              pickFile(e.dataTransfer.files[0]);
            }}
            className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border border-dashed border-edge bg-paper px-6 py-12 text-center hover:border-ink/40"
          >
            <span className="grid size-12 place-items-center rounded-full bg-white shadow-[0_0_0_1px_var(--color-line)]">
              <IcCamera size={22} />
            </span>
            <span className="text-[15.5px] font-medium">{c.drop}</span>
            <span className={btn('ghost', 'sm')}>{c.choose}</span>
            <input ref={file} type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={start} disabled={left <= 0} className={cn(btn('quiet'), 'text-brand')}>
              <IcSparkle size={16} />
              {c.sample}
            </button>
            <span className="text-[13px] text-muted">{left > 0 ? fill(c.usesImage, { n: left }) : c.noImages}</span>
          </div>
        </div>
      )}

      {step === 'work' && (
        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-[#2B241E]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={before}
              alt=""
              className="absolute inset-0 size-full object-cover transition-[filter,transform] duration-[1600ms]"
              style={own ? { filter: done >= 2 ? 'brightness(1.07) contrast(1.08)' : undefined } : done >= 2 ? { filter: 'none', transform: 'none' } : PHONE_LOOK}
            />
            <span className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-white/25 to-transparent animate-[scan_1.1s_ease-in-out_infinite]" aria-hidden="true" />
          </div>
          <ol className="flex flex-col gap-3" aria-live="polite">
            {steps.map((t, i) => (
              <li key={i} className={cn('flex items-center gap-2.5 text-[15px] transition-opacity', i > done && 'opacity-35')}>
                <span className={cn('grid size-5 place-items-center rounded-full', i < done ? 'bg-success text-white' : 'shadow-[inset_0_0_0_1.5px_var(--color-edge)]')}>
                  {i < done && <IcCheck size={12} />}
                </span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      )}

      {step === 'done' && (
        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div>
            <Compare before={before} after={after} beforeStyle={own ? undefined : PHONE_LOOK} labels={[c.before, c.after]} hint={c.dragHint} />
            <p className="mt-2 text-[12.5px] text-muted">{c.demoNote}</p>
          </div>
          <div className="flex flex-col gap-4">
            <Field label={c.name}>
              <input value={name} onChange={(e) => setName(e.target.value)} className="h-11 w-full rounded-lg border border-edge bg-white px-3 text-[15px] outline-none focus:border-brand" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={`${c.price} (DZD)`}>
                <input
                  type="number"
                  inputMode="numeric"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="h-11 w-full rounded-lg border border-edge bg-white px-3 text-[15px] tabular-nums outline-none focus:border-brand"
                />
              </Field>
              <Field label={c.startStock}>
                <input
                  type="number"
                  inputMode="numeric"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                  className="h-11 w-full rounded-lg border border-edge bg-white px-3 text-[15px] tabular-nums outline-none focus:border-brand"
                />
              </Field>
            </div>
            {s.sample && (
              <p className="-mt-2 text-[13px] text-muted">
                {fill(c.priceHint, {
                  a: money(PHOTO_DRAFT.range[0], lang),
                  b: money(PHOTO_DRAFT.range[1], lang),
                })}
              </p>
            )}
            <Field label={c.description}>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                className="w-full resize-none rounded-lg border border-edge bg-white px-3 py-2.5 text-[15px] leading-relaxed outline-none focus:border-brand"
              />
            </Field>
          </div>
        </div>
      )}
    </Sheet>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13.5px] text-slate">{label}</span>
      {children}
    </label>
  );
}

/** Before and after, with a handle you drag (or move with the arrow keys). Opens with a short sweep. */
function Compare({ before, after, beforeStyle, labels, hint }: { before: string; after: string; beforeStyle?: CSSProperties; labels: [string, string]; hint: string }) {
  const [x, setX] = useState(96);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setX(50);
    const t = setTimeout(() => setX(50), 80);
    return () => clearTimeout(t);
  }, []);
  return (
    <div dir="ltr" className="group relative aspect-square overflow-hidden rounded-xl bg-mist select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 overflow-hidden transition-[clip-path] duration-700 ease-out group-active:duration-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt="" className="absolute inset-0 size-full object-cover" style={beforeStyle} />
        {beforeStyle && <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_35%,rgb(20_14_8/0.5))]" aria-hidden="true" />}
      </div>
      <span
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white transition-[left] duration-700 ease-out group-active:duration-0"
        style={{ left: `${x}%` }}
        aria-hidden="true"
      >
        <span className="absolute top-1/2 left-1/2 grid size-8 -translate-1/2 place-items-center rounded-full bg-white text-ink shadow-md">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M5 3.5 1.5 7 5 10.5M9 3.5 12.5 7 9 10.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-md bg-black/55 px-2 py-0.5 text-[12px] text-white">{labels[0]}</span>
      <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md bg-white/90 px-2 py-0.5 text-[12px] text-ink">{labels[1]}</span>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label={hint} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
    </div>
  );
}
