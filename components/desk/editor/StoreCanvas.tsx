'use client';
// The merchant's storefront, drawn from the builder's sections, theme and the real
// catalogue. Click a section to select it. Uses container queries so the phone and
// tablet frames show the real small-screen layout.
import { useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { dirOf, tr, type Lang } from '@/lib/i18n';
import { editorCopy } from '@/content/desk/editor';
import { describeCopy } from '@/content/desk/products';
import { STORE_LOOKS } from '@/components/landing/data/store-demo';
import type { Product } from '@/lib/desk/data';
import { FAQ, REVIEWS, type PageId, type Section, type Site } from '@/lib/desk/site';
import { WILAYAS, ZONE_PRICES } from '@/lib/desk/wilayas';
import { IcBag, IcSearch, IcWhatsApp } from '../icons-extra';
import { fill, money } from '../ui';

const RADIUS = { sharp: '3px', soft: '10px', round: '22px' } as const;

export function StoreCanvas({
  site,
  page,
  lang,
  products,
  selected,
  flash,
  onSelect,
}: {
  site: Site;
  page: PageId;
  lang: Lang;
  products: Product[];
  selected: string | null;
  flash: readonly string[];
  onSelect: (id: string) => void;
}) {
  const look = STORE_LOOKS[site.theme] ?? STORE_LOOKS[0]!;
  const t = (k: keyof typeof editorCopy) => tr(editorCopy[k], lang);
  const withPhoto = products.filter((p) => p.image && p.status === 'active');
  const byId = (id?: string) => products.find((p) => p.id === id) ?? withPhoto[0]!;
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

  const render = (s: Section): ReactNode => {
    const x = (k: keyof Section['text']) => (s.text[k] ? s.text[k]![lang] : '');
    switch (s.type) {
      case 'announce':
        return (
          <div className="px-4 py-2 text-center text-[12.5px]" style={{ background: look.announce, color: look.announceInk }}>
            {x('title')}
          </div>
        );
      case 'hero': {
        const p = byId(s.product);
        return (
          <div className="px-[clamp(12px,3cqi,32px)] pt-2 pb-6">
            <div className="grid overflow-hidden rounded-[var(--r)] bg-[var(--soft)] @2xl:grid-cols-[1.1fr_1fr]">
              <div className="flex flex-col justify-center gap-3 p-[clamp(20px,4cqi,48px)] max-@2xl:order-2">
                {x('kicker') && <span className="text-[13px] opacity-70">{x('kicker')}</span>}
                <h2 className="text-[clamp(22px,3.6cqi,40px)] leading-[1.12] font-semibold tracking-[-0.01em]">{x('title')}</h2>
                {x('button') && <span className={cn(button, 'mt-2 self-start')}>{x('button')}</span>}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="aspect-[4/3] size-full object-cover @2xl:aspect-auto @2xl:min-h-[340px]" style={{ objectPosition: p.position }} />
            </div>
          </div>
        );
      }
      case 'products':
      case 'related': {
        const list = (s.type === 'related' ? withPhoto.filter((p) => p.id !== 'p2') : withPhoto).slice(0, 4);
        return (
          <div className="px-[clamp(12px,3cqi,32px)] py-6">
            <div className="mb-4 flex items-baseline justify-between">
              <h3 className="text-[clamp(18px,2.2cqi,24px)] font-semibold">{x('title')}</h3>
              <span className="text-[13px] underline underline-offset-4 opacity-70">{t('shop')}</span>
            </div>
            <div className="grid grid-cols-2 gap-[clamp(10px,1.6cqi,20px)] @3xl:grid-cols-4">
              {list.map((p) => (
                <div key={p.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" className="aspect-[4/5] w-full rounded-[var(--r)] object-cover" style={{ objectPosition: p.position }} />
                  <p className="mt-2 text-[14px] leading-snug">{p.name[lang]}</p>
                  <p className="text-[13.5px] opacity-70">{money(p.price, lang)}</p>
                </div>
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="h-[clamp(180px,28cqi,300px)] w-full object-cover" style={{ objectPosition: p.position }} />
              <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 bg-gradient-to-t from-black/60 to-transparent p-[clamp(18px,3cqi,36px)] text-white">
                <h3 className="max-w-[24ch] text-[clamp(20px,2.8cqi,30px)] leading-tight font-semibold">{x('title')}</h3>
                {x('button') && <span className="rounded-[var(--r)] bg-white px-4 py-2 text-[13.5px] font-medium text-[#0B1533]">{x('button')}</span>}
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
        return <BuyBox p={p} lang={lang} button={x('button')} buttonClass={button} />;
      }
      case 'details': {
        const p = byId(s.product);
        return (
          <div className="mx-auto max-w-[760px] px-[clamp(12px,3cqi,32px)] py-6">
            <h3 className="mb-2 text-[18px] font-semibold">{tr(editorCopy.s_details, lang)}</h3>
            <p className="text-[15px] leading-relaxed opacity-80">{fill(tr(describeCopy[p.category], lang), { p: p.name[lang] })}</p>
          </div>
        );
      }
    }
  };

  const sections = site.pages[page].filter((s) => !s.hidden);
  return (
    <div dir={dirOf(lang)} lang={lang} className="@container min-h-full transition-colors duration-300" style={vars}>
      {sections.slice(0, 1).map((s) => s.type === 'announce' && <Wrap key={s.id} s={s} selected={selected} flash={flash} onSelect={onSelect}>{render(s)}</Wrap>)}
      <header className="flex items-center justify-between gap-3 px-[clamp(12px,3cqi,32px)] py-4">
        <nav className="hidden gap-5 text-[13.5px] opacity-80 @2xl:flex">
          <span>{t('shop')}</span>
          <span>{t('newIn')}</span>
          <span>{t('contact')}</span>
        </nav>
        <span className="text-[19px] font-semibold tracking-[0.02em]">Atelier Lina</span>
        <span className="flex gap-3.5" aria-hidden="true">
          <IcSearch size={19} />
          <IcBag size={19} />
        </span>
      </header>
      {sections.map((s, i) =>
        i === 0 && s.type === 'announce' ? null : (
          <Wrap key={s.id} s={s} selected={selected} flash={flash} onSelect={onSelect}>
            {render(s)}
          </Wrap>
        ),
      )}
      <footer className="mt-6 border-t border-current/10 px-[clamp(12px,3cqi,32px)] py-6 text-[13px] opacity-70">
        <div className="flex flex-wrap justify-between gap-3">
          <span>© Atelier Lina</span>
          <span>{t('footerNote')}</span>
        </div>
      </footer>
    </div>
  );
}

function Wrap({ s, selected, flash, onSelect, children }: { s: Section; selected: string | null; flash: readonly string[]; onSelect: (id: string) => void; children: ReactNode }) {
  const on = selected === s.id;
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

/** Product, sizes and the order form on the page, with delivery priced by wilaya. */
function BuyBox({ p, lang, button, buttonClass }: { p: Product; lang: Lang; button: string; buttonClass: string }) {
  const t = (k: keyof typeof editorCopy) => tr(editorCopy[k], lang);
  const [w, setW] = useState(16);
  const [mode, setMode] = useState<0 | 1>(0);
  const [size, setSize] = useState(p.sizes?.[1]);
  const zone = WILAYAS[w - 1]!.zone;
  const fee = ZONE_PRICES[zone][mode];
  const field = 'h-10 w-full rounded-[var(--r)] border border-current/15 bg-transparent px-3 text-[14px]';
  return (
    <div className="grid gap-[clamp(16px,3cqi,40px)] px-[clamp(12px,3cqi,32px)] py-6 @3xl:grid-cols-[1.05fr_1fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} alt="" className="aspect-[4/5] w-full rounded-[var(--r)] object-cover" style={{ objectPosition: p.position }} />
      <div className="flex flex-col gap-4" onClick={(e) => e.stopPropagation()}>
        <div>
          <h2 className="text-[clamp(22px,3cqi,32px)] leading-tight font-semibold">{p.name[lang]}</h2>
          <p className="mt-1 text-[18px]">{money(p.price, lang)}</p>
        </div>
        {p.sizes && (
          <div>
            <p className="mb-1.5 text-[13px] opacity-70">{t('size')}</p>
            <div className="flex gap-2">
              {p.sizes.map((z) => (
                <button key={z} type="button" onClick={() => setSize(z)} className={cn('h-9 min-w-10 rounded-[var(--r)] border px-3 text-[14px]', size === z ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]' : 'border-current/20')}>
                  {z}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="grid gap-2.5 rounded-[var(--r)] bg-[var(--soft)] p-4">
          <input className={field} placeholder={t('fullName')} readOnly />
          <input className={field} placeholder={t('phone')} readOnly dir="ltr" />
          <div className="grid grid-cols-2 gap-2.5">
            <select className={field} value={w} onChange={(e) => setW(Number(e.target.value))} aria-label={t('wilaya')}>
              {WILAYAS.map((x) => (
                <option key={x.code} value={x.code}>
                  {x.code}. {lang === 'ar' ? x.ar : x.fr}
                </option>
              ))}
            </select>
            <input className={field} placeholder={t('commune')} readOnly />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {([t('home'), t('deskD')] as const).map((label, i) => (
              <button key={label} type="button" onClick={() => setMode(i as 0 | 1)} className={cn('h-10 rounded-[var(--r)] border text-[13.5px]', mode === i ? 'border-[var(--ink)] font-medium' : 'border-current/15 opacity-75')}>
                {label} · {money(ZONE_PRICES[zone][i as 0 | 1], lang)}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-1 text-[14px]">
            <span className="opacity-70">{t('delivery')}</span>
            <span>{money(fee, lang)}</span>
          </div>
          <div className="flex justify-between text-[15.5px] font-semibold">
            <span>{t('total')}</span>
            <span>{money(p.price + fee, lang)}</span>
          </div>
          <span className={cn(buttonClass, 'mt-1 w-full py-3')}>{button}</span>
        </div>
      </div>
    </div>
  );
}
