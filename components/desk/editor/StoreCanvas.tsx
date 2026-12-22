'use client';
// The merchant's storefront, drawn from the builder's sections, theme and the real
// catalogue. In the builder, click a section to select it. With `shop`, it is the store
// shoppers use: links work and the order form places orders. Uses container queries so
// the phone and tablet frames show the real small-screen layout.
import Link from 'next/link';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { dirOf, tr, type Lang } from '@/lib/i18n';
import { editorCopy } from '@/content/desk/editor';
import { describeCopy } from '@/content/desk/products';
import { STORE_LOOKS } from '@/components/landing/data/store-demo';
import { shopCopy } from '@/content/desk/shop';
import { priceFor, productById, type Product } from '@/lib/desk/data';
import { FAQ, REVIEWS, type Section, type Site } from '@/lib/desk/site';
import { checkoutPrice, couponFor, couponsOf, feesOf, offersOf, useDesk } from '@/lib/desk/store';
import { WILAYAS } from '@/lib/desk/wilayas';
import { IcCheck, IcMinus, IcPlus, IcWhatsApp } from '../icons-extra';
import { fill, money } from '../ui';

const LANGS = ['en', 'ar', 'fr'] as const;
const RADIUS = { sharp: '3px', soft: '10px', round: '22px' } as const;

export interface OrderForm {
  name: string;
  phone: string;
  wilaya: number;
  commune: string;
  product: string;
  qty: number;
  size?: string;
  delivery: 'home' | 'desk';
  coupon?: string;
}
/** What makes the storefront real: where links go, and what happens to an order. */
export interface Shop {
  href: (to: { product?: string; lang?: Lang; here?: boolean }) => string;
  /** False when the store refuses the order. */
  order: (o: OrderForm) => boolean;
}

export function StoreCanvas({
  site,
  sections: all,
  kind = 'home',
  lang,
  storeName,
  products,
  product,
  selected = null,
  flash = [],
  onSelect,
  shop,
}: {
  site: Site;
  sections: readonly Section[];
  kind?: 'home' | 'product' | 'landing';
  lang: Lang;
  storeName: string;
  products: Product[];
  /** The product a product page is about. */
  product?: string;
  selected?: string | null;
  flash?: readonly string[];
  onSelect?: (id: string) => void;
  shop?: Shop;
}) {
  const { descriptions } = useDesk();
  const look = STORE_LOOKS[site.theme] ?? STORE_LOOKS[0]!;
  const t = (k: keyof typeof editorCopy) => tr(editorCopy[k], lang);
  // Products with a photo come first; the others show a plain tile with their name.
  const onSale = products.filter((p) => p.status === 'active').sort((a, b) => Number(!!b.image) - Number(!!a.image));
  const byId = (id?: string) => products.find((p) => p.id === (product ?? id)) ?? onSale[0] ?? productById('');
  const vars = {
    '--r': RADIUS[site.radius],
    '--bg': look.bg,
    '--ink': look.ink,
    '--btn': look.button,
    '--btn-ink': look.buttonInk,
    '--soft': look.hero,
    '--accent': look.accent,
    background: look.bg,
    color: look.ink,
  } as CSSProperties;
  const button = 'inline-flex items-center justify-center rounded-[var(--r)] bg-[var(--btn)] px-5 py-2.5 text-[14px] font-medium text-[var(--btn-ink)]';

  /** A link in the store; in the builder it is only drawn. */
  const Go = ({ to, className, children }: { to?: string; className?: string; children: ReactNode }) =>
    !shop ? (
      <span className={className}>{children}</span>
    ) : kind === 'landing' ? (
      <a href="#order" className={cn(className, 'text-inherit no-underline')}>
        {children}
      </a>
    ) : (
      <Link href={shop.href({ product: to })} className={cn(className, 'text-inherit no-underline')}>
        {children}
      </Link>
    );

  const render = (s: Section): ReactNode => {
    const x = (k: keyof Section['text']) => (s.text[k]?.[lang] ?? '').replaceAll('{store}', storeName);
    switch (s.type) {
      case 'announce':
        return (
          <div className="px-4 py-2 text-center text-[12.5px]" style={{ background: look.announce, color: look.announceInk }}>
            {x('title')}
          </div>
        );
      case 'hero': {
        const p = products.find((y) => y.id === s.product);
        const photo = s.image ? { image: s.image, position: s.position } : p;
        return (
          <div className="px-[clamp(12px,3cqi,32px)] pt-2 pb-6">
            <div className={cn('grid overflow-hidden rounded-[var(--r)] bg-[var(--soft)]', photo?.image && '@2xl:grid-cols-[1.1fr_1fr]')}>
              <div className="flex flex-col justify-center gap-3 p-[clamp(20px,4cqi,48px)] max-@2xl:order-2">
                {x('kicker') && <span className="text-[13px] opacity-70">{x('kicker')}</span>}
                <h2 className="text-[clamp(22px,3.6cqi,40px)] leading-[1.12] font-semibold tracking-[-0.01em]">{x('title')}</h2>
                {x('button') &&
                  (shop && kind !== 'landing' && !s.product ? (
                    <a href="#products" className={cn(button, 'mt-2 self-start no-underline')}>
                      {x('button')}
                    </a>
                  ) : (
                    <Go to={s.product} className={cn(button, 'mt-2 self-start text-[var(--btn-ink)]!')}>
                      {x('button')}
                    </Go>
                  ))}
              </div>
              {photo?.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo.image} alt="" className="aspect-[4/3] size-full object-cover @2xl:aspect-auto @2xl:min-h-[340px]" style={{ objectPosition: photo.position }} />
              )}
            </div>
          </div>
        );
      }
      case 'products':
      case 'related': {
        const list = (s.type === 'related' ? onSale.filter((p) => p.id !== byId().id) : onSale).slice(0, shop && s.type === 'products' ? undefined : 4);
        if (!list.length && s.type === 'related') return null;
        return (
          <div id={s.type} className="scroll-mt-4 px-[clamp(12px,3cqi,32px)] py-6">
            <h3 className="mb-4 text-[clamp(18px,2.2cqi,24px)] font-semibold">{x('title')}</h3>
            {!list.length && <p className="rounded-[var(--r)] bg-[var(--soft)] px-4 py-10 text-center text-[14.5px] opacity-75">{tr(shopCopy.noProducts, lang)}</p>}
            <div className="grid grid-cols-2 gap-[clamp(10px,1.6cqi,20px)] @3xl:grid-cols-4">
              {list.map((p) => (
                <Go key={p.id} to={p.id} className="block">
                  <Pic p={p} className="aspect-[4/5]" />
                  <span className="mt-2 block text-[14px] leading-snug">{p.name[lang]}</span>
                  <span className="block text-[13.5px] opacity-70">{p.stock > 0 ? money(p.price, lang) : tr(shopCopy.soldOut, lang)}</span>
                </Go>
              ))}
            </div>
          </div>
        );
      }
      case 'trust':
        return (
          <div className="px-[clamp(12px,3cqi,32px)] py-6">
            <div className="grid gap-3 rounded-[var(--r)] border border-current/10 p-5 @xl:grid-cols-3">
              {(['t1', 't2', 't3'] as const).map((k) => (
                <div key={k} className="flex items-center gap-3">
                  <span className="grid size-9 flex-none place-items-center rounded-full bg-[var(--soft)] text-[var(--accent)]">●</span>
                  <span>
                    <span className="block text-[14.5px] font-medium">{t(k)}</span>
                    <span className="block text-[13px] opacity-65">{t(`${k}p` as keyof typeof editorCopy)}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'banner': {
        const p = byId(s.product);
        return (
          <div className="px-[clamp(12px,3cqi,32px)] py-6">
            <div className="relative overflow-hidden rounded-[var(--r)]">
              <Pic p={p} className="h-[clamp(180px,28cqi,300px)] rounded-none" />
              <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 bg-gradient-to-t from-black/60 to-transparent p-[clamp(18px,3cqi,36px)] text-white">
                <h3 className="max-w-[24ch] text-[clamp(20px,2.8cqi,30px)] leading-tight font-semibold">{x('title')}</h3>
                {x('button') && (
                  <Go to={p.id} className="rounded-[var(--r)] bg-white px-4 py-2 text-[13.5px] font-medium text-[#0B1533]!">
                    {x('button')}
                  </Go>
                )}
              </div>
            </div>
          </div>
        );
      }
      case 'faq':
        return (
          <div className="mx-auto max-w-[760px] px-[clamp(12px,3cqi,32px)] py-6">
            <h3 className="mb-3 text-[clamp(18px,2.2cqi,24px)] font-semibold">{x('title')}</h3>
            {FAQ.map((f, i) => (
              <div key={i} className="border-b border-current/10 py-3">
                <p className="text-[15px] font-medium">{f.q[lang]}</p>
                <p className="mt-1 text-[14px] opacity-70">{f.a[lang]}</p>
              </div>
            ))}
          </div>
        );
      case 'reviews':
        return (
          <div className="px-[clamp(12px,3cqi,32px)] py-6">
            <h3 className="mb-4 text-[clamp(18px,2.2cqi,24px)] font-semibold">{x('title')}</h3>
            <div className="grid gap-3 @2xl:grid-cols-3">
              {REVIEWS.map((r) => (
                <figure key={r.name} className="rounded-[var(--r)] bg-[var(--soft)] p-4">
                  <p className="text-[13px] tracking-[0.15em] text-[var(--accent)]">★★★★★</p>
                  <blockquote className="mt-2 text-[14.5px] leading-relaxed">{r.text[lang]}</blockquote>
                  <figcaption className="mt-2 text-[13px] opacity-65">
                    {r.name}, {r.wilaya[lang]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        );
      case 'whatsapp':
        return (
          <div className="px-[clamp(12px,3cqi,32px)] py-8 text-center">
            <h3 className="text-[clamp(18px,2.2cqi,24px)] font-semibold">{x('title')}</h3>
            <span className="mt-3 inline-flex items-center gap-2 rounded-[var(--r)] bg-[#1FA855] px-5 py-2.5 text-[14px] font-medium text-white">
              <IcWhatsApp size={17} />
              {t('waBtn')}
            </span>
          </div>
        );
      case 'buy': {
        const p = byId(s.product);
        return <BuyBox key={p.id} p={p} lang={lang} button={x('button')} buttonClass={button} bare={kind === 'landing'} shop={shop} />;
      }
      case 'details': {
        const p = byId(s.product);
        return (
          <div className="mx-auto max-w-[760px] px-[clamp(12px,3cqi,32px)] py-6">
            <h3 className="mb-2 text-[18px] font-semibold">{tr(editorCopy.s_details, lang)}</h3>
            <p className="text-[15px] leading-relaxed opacity-80">{descriptions[p.id]?.[lang] ?? fill(tr(describeCopy[p.category], lang), { p: p.name[lang] })}</p>
          </div>
        );
      }
      case 'reasons':
        return (
          <ul className="mx-auto grid max-w-[760px] gap-3 px-[clamp(12px,3cqi,32px)] py-6">
            {(['r1', 'r2', 'r3'] as const).map(
              (k) =>
                x(k) && (
                  <li key={k} className="flex items-start gap-3 text-[16px]">
                    <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-[var(--soft)] text-[var(--accent)]">
                      <IcCheck size={14} />
                    </span>
                    {x(k)}
                  </li>
                ),
            )}
          </ul>
        );
    }
  };

  const sections = all.filter((s) => !s.hidden);
  return (
    <div dir={dirOf(lang)} lang={lang} className="@container min-h-full transition-colors duration-300" style={vars}>
      {sections.slice(0, 1).map(
        (s) =>
          s.type === 'announce' && (
            <Wrap key={s.id} s={s} selected={selected} flash={flash} onSelect={onSelect}>
              {render(s)}
            </Wrap>
          ),
      )}
      <header className="flex items-center justify-between gap-3 px-[clamp(12px,3cqi,32px)] py-4">
        {kind !== 'landing' && (
          <nav className="hidden gap-5 text-[13.5px] opacity-80 @2xl:flex">
            {shop ? (
              <>
                <Link href={`${shop.href({})}#products`} className="text-inherit no-underline hover:underline">
                  {t('shop')}
                </Link>
                <a href="#contact" className="text-inherit no-underline hover:underline">
                  {t('contact')}
                </a>
              </>
            ) : (
              <>
                <span>{t('shop')}</span>
                <span>{t('contact')}</span>
              </>
            )}
          </nav>
        )}
        {shop ? (
          <Link href={shop.href({})} className="text-[19px] font-semibold tracking-[0.02em] text-inherit no-underline">
            {storeName}
          </Link>
        ) : (
          <span className="text-[19px] font-semibold tracking-[0.02em]">{storeName}</span>
        )}
        <span className="flex gap-1 text-[13px]">
          {LANGS.map((l) => {
            const label = l === 'ar' ? 'ع' : l.toUpperCase();
            const cls = cn('grid h-8 min-w-8 place-items-center rounded-[var(--r)] px-1.5', l === lang ? 'bg-[var(--soft)] font-medium' : 'opacity-65');
            return shop ? (
              <Link key={l} href={shop.href({ lang: l, here: true })} hrefLang={l} className={cn(cls, 'text-inherit no-underline hover:opacity-100')}>
                {label}
              </Link>
            ) : (
              <span key={l} className={cls}>
                {label}
              </span>
            );
          })}
        </span>
      </header>
      {sections.map((s, i) =>
        i === 0 && s.type === 'announce' ? null : (
          <Wrap key={s.id} s={s} selected={selected} flash={flash} onSelect={onSelect}>
            {render(s)}
          </Wrap>
        ),
      )}
      <footer id="contact" className="mt-6 border-t border-current/10 px-[clamp(12px,3cqi,32px)] py-6 text-[13px] opacity-70">
        <div className="flex flex-wrap justify-between gap-3">
          <span>© {storeName}</span>
          <span>{t('footerNote')}</span>
        </div>
      </footer>
    </div>
  );
}

function Wrap({ s, selected, flash, onSelect, children }: { s: Section; selected: string | null; flash: readonly string[]; onSelect?: (id: string) => void; children: ReactNode }) {
  const on = selected === s.id;
  if (!onSelect) return <div className="scroll-mt-4">{children}</div>;
  return (
    <div
      data-sec={s.id}
      onClick={() => onSelect(s.id)}
      className={cn(
        'relative cursor-pointer scroll-mt-16 outline-offset-[-2px] hover:outline hover:outline-2 hover:outline-dashed hover:outline-[#2F5BFF]/50',
        on && 'outline outline-2 outline-[#2F5BFF] hover:outline-solid hover:outline-[#2F5BFF]',
        flash.includes(s.id) && 'animate-[flash-sec_1.6s_ease-out_both]',
      )}
    >
      {children}
    </div>
  );
}

/** A product photo, or a plain tile with the product's name when there is none. */
function Pic({ p, className }: { p: Product; className?: string }) {
  return p.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.image} alt="" className={cn('w-full rounded-[var(--r)] object-cover', className)} style={{ objectPosition: p.position }} />
  ) : (
    <span className={cn('block w-full rounded-[var(--r)] bg-[var(--soft)]', className)} aria-hidden="true" />
  );
}

/** "+213 551 23 45 67" -> "0551234567", or "" when it isn't an Algerian mobile number. */
function mobile(v: string): string {
  const d = v
    .replace(/\D/g, '')
    .replace(/^(00)?213/, '0')
    .replace(/^00/, '0');
  return /^0[567]\d{8}$/.test(d) ? d : '';
}

/** Product, sizes and the order form on the page, with delivery priced by wilaya. */
function BuyBox({ p, lang, button, buttonClass, bare, shop }: { p: Product; lang: Lang; button: string; buttonClass: string; bare: boolean; shop?: Shop }) {
  const t = (k: keyof typeof editorCopy) => tr(editorCopy[k], lang);
  const c = (k: keyof typeof shopCopy) => tr(shopCopy[k], lang);
  const s = useDesk();
  const [w, setW] = useState(shop ? 0 : 16);
  const [mode, setMode] = useState<0 | 1>(0);
  const [size, setSize] = useState(p.sizes?.[1]);
  const [qty, setQty] = useState(1);
  const [v, setV] = useState({ name: '', phone: '', commune: '' });
  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const [refused, setRefused] = useState(false);

  const fees = w ? feesOf(s, w) : null;
  const fee = fees?.[mode];
  const tiers = offersOf(s).find((o) => o.product === p.id && o.status === 'active')?.tiers ?? [];
  const applied = coupon ? couponFor(s, coupon) : undefined;
  const items = checkoutPrice(s, p, qty, applied?.code);
  const full = priceFor(p, qty, offersOf(s));
  const out = p.stock <= 0;
  const errors = {
    name: v.name.trim().length < 3 ? c('eName') : '',
    phone: mobile(v.phone) ? '' : c('ePhone'),
    wilaya: w ? '' : c('eWilaya'),
    commune: v.commune.trim().length < 2 ? c('eCommune') : '',
  };
  const err = (k: keyof typeof errors) => (shop && tried ? errors[k] : '');

  const submit = () => {
    if (!shop || out) return;
    setTried(true);
    setRefused(false);
    const bad = (Object.keys(errors) as (keyof typeof errors)[]).find((k) => errors[k]);
    if (bad) return document.getElementById(`order-${bad}`)?.focus();
    const ok = shop.order({
      ...v,
      phone: mobile(v.phone),
      wilaya: w,
      product: p.id,
      qty,
      size,
      delivery: mode ? 'desk' : 'home',
      coupon: applied?.code,
    });
    if (!ok) setRefused(true);
  };

  const field = 'h-11 w-full rounded-[var(--r)] border bg-[var(--bg)] px-3 text-[15px] outline-none focus:border-[var(--ink)]';
  const edge = (k: keyof typeof errors) => (err(k) ? 'border-[#C0262D]' : 'border-current/15');
  const text = (k: 'name' | 'phone' | 'commune', label: string, more: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <input
        id={`order-${k}`}
        className={cn(field, edge(k))}
        placeholder={label}
        aria-label={label}
        aria-invalid={!!err(k)}
        aria-describedby={err(k) ? `order-${k}-e` : undefined}
        readOnly={!shop}
        value={v[k]}
        onChange={(e) => setV((x) => ({ ...x, [k]: e.target.value }))}
        {...more}
      />
      {err(k) && (
        <p id={`order-${k}-e`} className="mt-1 text-[13px] text-[#C0262D]">
          {err(k)}
        </p>
      )}
    </div>
  );
  const chip = (on: boolean) => cn('h-10 min-w-11 rounded-[var(--r)] border px-3 text-[14px]', on ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]' : 'border-current/20');

  return (
    <div id="order" className={cn('scroll-mt-4 px-[clamp(12px,3cqi,32px)] py-6', bare ? 'mx-auto max-w-[624px]' : 'grid gap-[clamp(16px,3cqi,40px)] @3xl:grid-cols-[1.05fr_1fr]')}>
      {!bare && <Pic p={p} className="aspect-[4/5]" />}
      <form
        noValidate
        className="flex flex-col gap-4"
        onClick={(e) => !shop && e.target instanceof HTMLElement && e.target.closest('button,select,input') && e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div>
          <h2 className="text-[clamp(22px,3cqi,32px)] leading-tight font-semibold">{p.name[lang]}</h2>
          <p className="mt-1 flex items-baseline gap-3 text-[18px]">
            {money(p.price, lang)}
            {p.stock > 0 && p.stock <= 5 && <span className="text-[13.5px] text-[#B45309]">{fill(c('left'), { n: p.stock })}</span>}
          </p>
        </div>
        {p.sizes && (
          <div>
            <p className="mb-1.5 text-[13px] opacity-70">{t('size')}</p>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((z) => (
                <button key={z} type="button" aria-pressed={size === z} onClick={() => setSize(z)} className={chip(size === z)}>
                  {z}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[13px] opacity-70">{c('qty')}</span>
          <span className="flex items-center rounded-[var(--r)] border border-current/20">
            <button type="button" aria-label="-" disabled={qty <= 1} onClick={() => setQty((q) => q - 1)} className="grid size-10 place-items-center disabled:opacity-35">
              <IcMinus size={15} />
            </button>
            <span className="min-w-6 text-center text-[15px] tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button type="button" aria-label="+" disabled={qty >= Math.min(9, p.stock)} onClick={() => setQty((q) => q + 1)} className="grid size-10 place-items-center disabled:opacity-35">
              <IcPlus size={15} />
            </button>
          </span>
          {tiers
            .filter(([q]) => q <= p.stock)
            .map(([q, price]) => (
              <button key={q} type="button" aria-pressed={qty === q} onClick={() => setQty(q)} className={chip(qty === q)}>
                {fill(c('save'), { q, p: money(price, lang) })}
              </button>
            ))}
        </div>
        <div className="grid gap-2.5 rounded-[var(--r)] bg-[var(--soft)] p-4">
          {text('name', t('fullName'), { autoComplete: 'name' })}
          {text('phone', t('phone'), {
            type: 'tel',
            inputMode: 'tel',
            autoComplete: 'tel',
            dir: lang === 'ar' && !v.phone ? 'rtl' : 'ltr',
          })}
          <div className="grid grid-cols-2 items-start gap-2.5">
            <div>
              <select id="order-wilaya" className={cn(field, edge('wilaya'))} value={w} onChange={(e) => setW(Number(e.target.value))} aria-label={t('wilaya')} aria-invalid={!!err('wilaya')}>
                {!w && <option value={0}>{t('wilaya')}</option>}
                {WILAYAS.map((x) => (
                  <option key={x.code} value={x.code}>
                    {x.code}. {lang === 'ar' ? x.ar : x.fr}
                  </option>
                ))}
              </select>
              {err('wilaya') && <p className="mt-1 text-[13px] text-[#C0262D]">{err('wilaya')}</p>}
            </div>
            {text('commune', t('commune'))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {([t('home'), t('deskD')] as const).map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={mode === i}
                onClick={() => setMode(i as 0 | 1)}
                className={cn('min-h-11 rounded-[var(--r)] border bg-[var(--bg)] px-2 text-[13.5px]', mode === i ? 'border-[var(--ink)] font-medium' : 'border-current/15 opacity-75')}
              >
                {label}
                {fees && ` · ${money(fees[i as 0 | 1], lang)}`}
              </button>
            ))}
          </div>
          {shop && couponsOf(s).some((k) => k.status === 'active') && (
            <div>
              <div className="flex gap-2">
                <input
                  dir="ltr"
                  value={code}
                  onChange={(e) => (setCode(e.target.value.toUpperCase()), setCoupon(null))}
                  placeholder={c('coupon')}
                  aria-label={c('coupon')}
                  className={cn(field, 'border-current/15')}
                />
                <button
                  type="button"
                  disabled={!code.trim()}
                  onClick={() => setCoupon(code)}
                  className="h-11 flex-none rounded-[var(--r)] border border-current/25 px-4 text-[14px] disabled:opacity-45"
                >
                  {c('apply')}
                </button>
              </div>
              {coupon !== null && <p className={cn('mt-1 text-[13px]', applied ? 'text-[#1F7A4D]' : 'text-[#C0262D]')}>{applied ? fill(c('couponOk'), { x: applied.code }) : c('couponNo')}</p>}
            </div>
          )}
          <div className="flex justify-between pt-1 text-[14px]">
            <span className="opacity-70">
              {p.name[lang]} × {qty}
            </span>
            <span className="tabular-nums">
              {items < full && <span className="me-2 line-through opacity-50">{money(full, lang)}</span>}
              {money(items, lang)}
            </span>
          </div>
          <div className="flex justify-between text-[14px]">
            <span className="opacity-70">{t('delivery')}</span>
            <span className="tabular-nums">{fee === undefined ? c('pickWilaya') : money(fee, lang)}</span>
          </div>
          <div className="flex justify-between text-[15.5px] font-semibold">
            <span>{t('total')}</span>
            <span className="tabular-nums">{money(items + (fee ?? 0), lang)}</span>
          </div>
          {refused && (
            <p role="alert" className="text-[14px] text-[#C0262D]">
              {c('refused')}
            </p>
          )}
          {shop ? (
            <button type="submit" disabled={out} className={cn(buttonClass, 'mt-1 min-h-12 w-full text-[15.5px] disabled:opacity-50')}>
              {out ? c('soldOut') : button}
            </button>
          ) : (
            <span className={cn(buttonClass, 'mt-1 w-full py-3')}>{button}</span>
          )}
        </div>
      </form>
    </div>
  );
}
