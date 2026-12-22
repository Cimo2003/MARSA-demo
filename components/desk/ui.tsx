'use client';
// Building blocks shared by the dashboard screens.
import { wilayaName } from '@/lib/desk/wilayas';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';
import { formatMoney, formatNumber, tr, type Lang } from '@/lib/i18n';
import { useLang } from '@/lib/lang-context';
import { productById, type OrderStatus, type Product, type WaStatus } from '@/lib/desk/data';
import { orderStatusCopy, waCopy } from '@/content/desk/orders';
import { shellCopy } from '@/content/desk/shell';
import { IcClose, IcWhatsApp } from './icons-extra';

// ---------- text ----------

/** "{n} orders" + { n: 3 } -> "3 orders". */
export const fill = (t: string, p: Record<string, string | number>) =>
  t.replace(/\{(\w+)\}/g, (_, k: string) => String(p[k] ?? ''));

export const money = (n: number, lang: Lang) => formatMoney(n, lang);
export const num = (n: number, lang: Lang) => formatNumber(n, lang);
export const pct = (x: number, lang: Lang, digits = 0) => {
  const v = (x * 100).toFixed(digits);
  return lang === 'fr' ? `${v.replace('.', ',')}\u202f%` : `${v}%`;
};

/** When a product runs out at last week's pace. */
export function runsOutText(stock: number, per7: number, c: { soldOut: string; notSelling: string; runsOut: string; runsOut1: string }) {
  if (stock <= 0) return c.soldOut;
  if (per7 <= 0) return c.notSelling;
  const d = Math.round(stock / (per7 / 7));
  return d <= 2 ? c.runsOut1 : fill(c.runsOut, { n: d });
}

/** Commune and wilaya; communes are only known in Latin script, so Arabic shows the wilaya alone. */
export function placeOf(cu: { commune: string; wilaya: number }, lang: Lang) {
  const w = wilayaName(cu.wilaya, lang);
  if (lang === 'ar' || cu.commune === wilayaName(cu.wilaya, 'fr')) return w;
  return `${cu.commune}, ${w}`;
}

/** "Today 09:31", "Yesterday 21:47", "3 days ago". */
export function when(daysAgo: number, time: string, lang: Lang) {
  if (daysAgo === 0) return `${tr(shellCopy.today, lang)} ${time}`;
  if (daysAgo === 1) return `${tr(shellCopy.yesterday, lang)} ${time}`;
  return fill(tr(shellCopy.daysAgo, lang), { n: daysAgo });
}

/** Minutes before now (negative sample offsets) or a timestamp, as "14 min ago". */
export function ago(at: number, lang: Lang, now: number | null) {
  const mins = at < 0 ? -at : now ? Math.max(0, Math.round((now - at) / 60000)) : 0;
  if (mins < 1) return tr(shellCopy.justNow, lang);
  if (mins < 60) return fill(tr(shellCopy.minAgo, lang), { n: mins });
  if (mins < 60 * 24) return fill(tr(shellCopy.hAgo, lang), { n: Math.round(mins / 60) });
  if (mins < 60 * 48) return tr(shellCopy.yesterday, lang);
  return fill(tr(shellCopy.daysAgo, lang), { n: Math.round(mins / 1440) });
}

/** The current time, once the page runs in the browser (null during the server render). */
export function useNow(every = 30000) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), every);
    return () => clearInterval(t);
  }, [every]);
  return now;
}

// ---------- page frame ----------

/**
 * The top of every screen: the title on one side, scope and actions on the other,
 * then the views of the screen as tabs right above the work.
 */
export function PageHead({
  title,
  lede,
  actions,
  tabs,
  tab,
  onTab,
  className,
}: {
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  tabs?: ReadonlyArray<{ id: string; label: string; count?: number }>;
  tab?: string;
  onTab?: (id: string) => void;
  className?: string;
}) {
  return (
    <header className={cn('flex flex-col gap-5', className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h1 className="text-[clamp(1.45rem,1.1rem+0.9vw,1.9rem)] leading-tight font-semibold tracking-[-0.02em]">
            {title}
          </h1>
          {lede && <p className="mt-1.5 max-w-[60ch] text-[15px] text-muted">{lede}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {tabs && (
        <div role="tablist" className="-mb-px flex gap-6 overflow-x-auto border-b border-line [scrollbar-width:none]">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={t.id === tab}
              onClick={() => onTab?.(t.id)}
              className={cn(
                'relative flex flex-none items-center gap-1.5 pb-3 text-[15px] whitespace-nowrap',
                t.id === tab ? 'font-medium text-ink' : 'text-muted hover:text-ink',
              )}
            >
              {t.label}
              {t.count !== undefined && (
                <span className={cn('text-[13px] tabular-nums', t.id === tab ? 'text-ink' : 'text-faint')}>
                  {t.count}
                </span>
              )}
              {t.id === tab && <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-ink" />}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

/** Screen body: wide enough for tables, with room for the assistant panel. */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('mx-auto flex w-full max-w-[1240px] flex-col gap-7 px-[clamp(16px,3vw,40px)] pt-7 pb-24', className)}>
      {children}
    </div>
  );
}

/** The current tab, kept in the address (?tab=) so links and the back button work. */
export function useTab<T extends string>(ids: readonly T[], fallback: T): [T, (t: T) => void] {
  const [tab, setTabState] = useState<T>(fallback);
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab') as T | null;
    if (t && ids.includes(t)) setTabState(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const setTab = (t: T) => {
    setTabState(t);
    const url = new URL(window.location.href);
    if (t === fallback) url.searchParams.delete('tab');
    else url.searchParams.set('tab', t);
    window.history.replaceState(null, '', url);
  };
  return [tab, setTab];
}

// ---------- small parts ----------

const BTN = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  dark: 'bg-ink text-white hover:bg-ink-hover',
  ghost: 'bg-white text-ink inset-ring inset-ring-edge hover:inset-ring-ink/40',
  quiet: 'text-ink hover:bg-mist',
  danger: 'bg-white text-danger-strong inset-ring inset-ring-edge hover:inset-ring-danger-edge',
} as const;

export function btn(kind: keyof typeof BTN = 'ghost', size: 'sm' | 'md' = 'md') {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap no-underline transition-[background-color,box-shadow] duration-150 disabled:cursor-not-allowed disabled:opacity-50',
    size === 'sm' ? 'h-8 px-3 text-[13.5px]' : 'h-10 px-4 text-[14.5px]',
    BTN[kind],
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-grid h-5 min-w-5 place-items-center rounded border border-line bg-white px-1 font-sans text-[11px] text-muted">
      {children}
    </kbd>
  );
}

/** Product photo, or a soft tile with its initials when there is no photo yet. */
export function Thumb({ product, size = 40, className }: { product: Product; size?: number; className?: string }) {
  const lang = useLang();
  const name = product.name[lang];
  return product.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={product.image}
      alt=""
      width={size}
      height={size}
      className={cn('flex-none rounded-md object-cover', className)}
      style={{ width: size, height: size, objectPosition: product.position }}
    />
  ) : (
    <span
      aria-hidden="true"
      className={cn('grid flex-none place-items-center rounded-md text-[11px] font-semibold text-muted', className)}
      style={{ width: size, height: size, background: product.tint, fontSize: Math.max(10, size * 0.28) }}
    >
      {name
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()}
    </span>
  );
}

export const thumbOf = (id: string) => productById(id);

const STATUS_STYLE: Record<OrderStatus, string> = {
  toConfirm: 'text-[#8A5A00] bg-[#FFF4DB]',
  confirmed: 'text-brand bg-brand-wash',
  ready: 'text-[#4338CA] bg-[#EEF0FF]',
  shipped: 'text-slate bg-mist',
  delivered: 'text-success bg-success-bg',
  returned: 'text-danger bg-danger-bg',
  cancelled: 'text-muted bg-[#F1F2F6]',
};

export function StatusTag({ status }: { status: OrderStatus }) {
  const lang = useLang();
  return (
    <span className={cn('inline-flex items-center rounded-md px-2 py-0.5 text-[12.5px] font-medium whitespace-nowrap', STATUS_STYLE[status])}>
      {tr(orderStatusCopy[status], lang)}
    </span>
  );
}

const WA_TONE: Record<WaStatus, string> = {
  sent: 'text-muted',
  read: 'text-brand',
  noReply: 'text-[#B45309]',
  confirmed: 'text-success',
  cancelled: 'text-danger',
  manual: 'text-success',
};

export function WaState({ wa, className }: { wa: WaStatus; className?: string }) {
  const lang = useLang();
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap', WA_TONE[wa], className)}>
      <IcWhatsApp size={14} />
      {tr(waCopy[wa], lang)}
    </span>
  );
}

/** A usage bar that turns amber at 80% and red at 100%. */
export function Meter({ value, max, className }: { value: number; max: number | null; className?: string }) {
  const r = max ? Math.min(1, value / max) : 0.12;
  return (
    <span className={cn('block h-1.5 overflow-hidden rounded-full bg-track', className)}>
      <span
        className={cn('block h-full rounded-full', r >= 1 ? 'bg-danger-strong' : r >= 0.8 ? 'bg-[#E59A1A]' : 'bg-brand')}
        style={{ width: `${Math.max(2, r * 100)}%` }}
      />
    </span>
  );
}

/** A small line chart with an optional fill. */
export function Spark({
  data,
  className,
  stroke = 'var(--color-brand)',
  fill: area = true,
  height = 40,
}: {
  data: readonly number[];
  className?: string;
  stroke?: string;
  fill?: boolean;
  height?: number;
}) {
  const id = useId();
  const max = Math.max(...data);
  const min = Math.min(...data) * 0.85;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * 100, height - ((v - min) / (max - min || 1)) * (height - 4) - 2]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]!.toFixed(2)} ${p[1]!.toFixed(2)}`).join(' ');
  return (
    <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className={cn('block w-full', className)} aria-hidden="true">
      {area && (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={stroke} stopOpacity=".16" />
              <stop offset="1" stopColor={stroke} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${d} L100 ${height} L0 ${height} Z`} fill={`url(#${id})`} />
        </>
      )}
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Empty({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <p className="text-[17px] font-medium">{title}</p>
      {text && <p className="max-w-[44ch] text-[15px] text-muted">{text}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

/** A short-lived message at the bottom of the screen ("Copied", "Labels ready"). */
export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2600);
    return () => clearTimeout(t);
  }, [msg]);
  const node = (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center md:bottom-8">
      {msg && (
        <span className="animate-pop rounded-full bg-ink px-4 py-2 text-[14px] text-white shadow-pop">{msg}</span>
      )}
    </div>
  );
  return [setMsg, node] as const;
}

// ---------- side sheet ----------

/** A panel that slides in from the end side, for one record (an order, a product, a customer). */
export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  const lang = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);
  if (!mounted || !open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-navy/25" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className={cn(
          'absolute inset-y-0 end-0 flex w-full flex-col bg-white shadow-float outline-none',
          wide ? 'max-w-[640px]' : 'max-w-[480px]',
          'animate-[sheet-in_.28s_cubic-bezier(.22,1,.36,1)_both] rtl:animate-[sheet-in-rtl_.28s_cubic-bezier(.22,1,.36,1)_both]',
        )}
      >
        <div className="flex flex-none items-center justify-between gap-4 border-b border-line px-6 py-4">
          <div className="min-w-0 text-[17px] font-semibold">{title}</div>
          <button type="button" onClick={onClose} aria-label={tr(shellCopy.close, lang)} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-mist hover:text-ink">
            <IcClose />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="flex flex-none flex-wrap items-center gap-2 border-t border-line px-6 py-4">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
