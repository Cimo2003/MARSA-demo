'use client';
// Products: the catalogue (grid or list, filters for what needs work), a Stock tab that
// says when each product runs out, the product panel, and three ways to add a product.
import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { productsCopy } from '@/content/desk/products';
import type { Product } from '@/lib/desk/data';
import { desk, ordersOf, productsOf, soldBy, useDesk } from '@/lib/desk/store';
import { useDeskUi } from '../DeskProvider';
import { Popover } from '../Popover';
import { PhotoStudio } from '../products/PhotoStudio';
import { ProductSheet } from '../products/ProductSheet';
import { IcCamera, IcGrid, IcList, IcMinus, IcPlus, IcSearch, IcSparkle, IcUpload } from '../icons-extra';
import { btn, Empty, fill, money, num, PageHead, runsOutText, Screen, Sheet, Thumb, useTab, useToast } from '../ui';

const TABS = ['products', 'stock'] as const;
const FILTERS = ['all', 'missing', 'low', 'draft'] as const;
type Filter = (typeof FILTERS)[number];

const LOW = 5;

export function ProductsScreen() {
  const { c, lang } = useCopy(productsCopy);
  const { ask } = useDeskUi();
  const s = useDesk();
  const [tab, setTab] = useTab(TABS, 'products');
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [open, setOpen] = useState<string | null>(null);
  const [studio, setStudio] = useState(false);
  const [hand, setHand] = useState(false);
  const [csv, setCsv] = useState(false);
  const [toast, toastNode] = useToast();
  const products = productsOf(s);
  const per7 = useMemo(() => soldBy(ordersOf(s), 7), [s]);

  // ?product=p2 opens a product, ?add=photo opens the photo studio (links from Home and the assistant).
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const id = sp.get('product');
    if (id) setOpen(id);
    if (sp.get('add') === 'photo') setStudio(true);
  }, []);

  const counts: Record<Filter, number> = {
    all: products.length,
    missing: products.filter((p) => p.missing.length).length,
    low: products.filter((p) => p.stock <= LOW).length,
    draft: products.filter((p) => p.status === 'draft').length,
  };
  const shown = products.filter((p) => {
    if (filter === 'missing' && !p.missing.length) return false;
    if (filter === 'low' && p.stock > LOW) return false;
    if (filter === 'draft' && p.status !== 'draft') return false;
    const needle = q.trim().toLowerCase();
    return !needle || [p.name.en, p.name.fr, p.name.ar].some((n) => n.toLowerCase().includes(needle));
  });

  const addMenu = (
    <Popover
      label={c.add}
      panelClassName="w-[290px] p-1.5"
      button={() => (
        <span className={btn('primary')}>
          <IcPlus size={16} />
          {c.add}
        </span>
      )}
    >
      {(close) => (
        <div className="flex flex-col">
          {(
            [
              ['photo', IcCamera, c.addPhoto, c.addPhotoP, () => setStudio(true)],
              ['hand', IcPlus, c.addHand, null, () => setHand(true)],
              ['csv', IcUpload, c.addCsv, null, () => setCsv(true)],
            ] as const
          ).map(([k, Icon, label, sub, go]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                close();
                go();
              }}
              className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-start hover:bg-mist"
            >
              <Icon size={18} className={cn('mt-0.5', k === 'photo' ? 'text-brand' : 'text-slate')} />
              <span>
                <span className="block text-[14.5px] font-medium">{label}</span>
                {sub && <span className="block text-[13px] text-muted">{sub}</span>}
              </span>
            </button>
          ))}
        </div>
      )}
    </Popover>
  );

  return (
    <Screen>
      <PageHead
        title={c.title}
        actions={addMenu}
        tabs={[
          { id: 'products', label: c.tProducts, count: products.length },
          { id: 'stock', label: c.tStock },
        ]}
        tab={tab}
        onTab={(t) => setTab(t as (typeof TABS)[number])}
      />

      {tab === 'products' ? (
        <>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <label className="flex h-10 min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-edge bg-white px-3 sm:max-w-[320px]">
              <IcSearch size={16} className="text-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.searchPh} className="w-full bg-transparent text-[15px] outline-none" />
            </label>
            <div className="flex flex-wrap gap-1" role="group">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn('h-9 rounded-lg px-3 text-[14px]', filter === f ? 'bg-ink text-white' : 'text-slate hover:bg-mist hover:text-ink')}
                >
                  {{ all: c.fAll, missing: c.fMissing, low: c.fLow, draft: c.fDraft }[f]}
                  {f !== 'all' && <span className={cn('ms-1.5 tabular-nums', filter === f ? 'text-white/70' : 'text-muted')}>{counts[f]}</span>}
                </button>
              ))}
            </div>
            <div className="ms-auto flex rounded-lg p-0.5 shadow-[inset_0_0_0_1px_var(--color-line)]">
              {(['grid', 'list'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-label={v === 'grid' ? c.grid : c.list}
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={cn('grid size-8 place-items-center rounded-md', view === v ? 'bg-mist text-ink' : 'text-muted hover:text-ink')}
                >
                  {v === 'grid' ? <IcGrid size={16} /> : <IcList size={16} />}
                </button>
              ))}
            </div>
          </div>

          {filter === 'missing' && counts.missing > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-wash/60 px-4 py-3">
              <p className="text-[14.5px]">{fill(c.fixAll, { n: counts.missing })}</p>
              <button type="button" className={btn('ghost', 'sm')} onClick={() => ask(tr(aiCopy.sPhotos, lang))}>
                <IcSparkle size={15} />
                {c.fixAllBtn}
              </button>
            </div>
          )}

          {shown.length === 0 ? (
            <div className="mt-6">
              <Empty title={c.empty} />
            </div>
          ) : view === 'grid' ? (
            <ul className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(178px,1fr))] gap-x-4 gap-y-6">
              {shown.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => setOpen(p.id)} className="group block w-full text-start">
                    <span className="relative block aspect-[4/5] overflow-hidden rounded-xl" style={{ background: p.tint }}>
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.image} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" style={{ objectPosition: p.position }} />
                      ) : (
                        <span className="flex size-full flex-col items-center justify-center gap-2 text-muted">
                          <IcCamera size={22} />
                          <span className="text-[13px]">{c.mPhoto}</span>
                        </span>
                      )}
                      {p.status === 'draft' && <span className="absolute start-2 top-2 rounded-md bg-white/90 px-2 py-0.5 text-[12px]">{c.draft}</span>}
                    </span>
                    <span className="mt-2.5 block truncate text-[15px] font-medium">{p.name[lang]}</span>
                    <span className="mt-0.5 flex items-baseline justify-between gap-2 text-[14px]">
                      <span className="tabular-nums">{money(p.price, lang)}</span>
                      <StockText stock={p.stock} c={c} />
                    </span>
                    {p.missing.some((m) => m !== 'photo') && <MissingText p={p} c={c} skipPhoto />}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-5 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
              {shown.map((p) => (
                <li key={p.id} className="border-b border-line last:border-0">
                  <button type="button" onClick={() => setOpen(p.id)} className="flex w-full items-center gap-3 px-4 py-3 text-start hover:bg-paper">
                    <Thumb product={p} size={44} className="rounded-lg" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium">
                        {p.name[lang]}
                        {p.status === 'draft' && <span className="ms-2 text-[13px] font-normal text-muted">{c.draft}</span>}
                      </span>
                      {p.missing.length > 0 ? <MissingText p={p} c={c} /> : <span className="block text-[13px] text-muted">&nbsp;</span>}
                    </span>
                    <span className="w-28 text-end text-[14.5px] tabular-nums">{money(p.price, lang)}</span>
                    <span className="hidden w-28 text-end sm:block">
                      <StockText stock={p.stock} c={c} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <StockTab products={products} per7={per7} onOpen={setOpen} onSaved={() => toast(c.stockSaved)} />
      )}

      <ProductSheet id={open} onClose={() => setOpen(null)} onSaved={toast} />
      <PhotoStudio
        open={studio}
        onClose={() => setStudio(false)}
        onAdded={(id) => {
          setStudio(false);
          setTab('products');
          setFilter('all');
          toast(c.added);
          setTimeout(() => setOpen(id), 350);
        }}
      />
      <HandSheet
        open={hand}
        onClose={() => setHand(false)}
        onAdded={(id) => {
          setHand(false);
          toast(c.added);
          setOpen(id);
        }}
      />
      <CsvSheet open={csv} onClose={() => setCsv(false)} />
      {toastNode}
    </Screen>
  );
}

type C = typeof productsCopy extends infer T ? { [K in keyof T]: string } : never;

function StockText({ stock, c }: { stock: number; c: C }) {
  if (stock <= 0) return <span className="text-[13.5px] text-danger-strong">{c.out}</span>;
  if (stock <= LOW) return <span className="text-[13.5px] text-[#B45309]">{fill(c.left, { n: stock })}</span>;
  return <span className="text-[13.5px] text-muted">{fill(c.inStock, { n: stock })}</span>;
}

function MissingText({ p, c, skipPhoto }: { p: Product; c: C; skipPhoto?: boolean }) {
  const label = { photo: c.mPhoto, description: c.mDescription, translation: c.mTranslation };
  const list = p.missing.filter((m) => !skipPhoto || m !== 'photo');
  return <span className="mt-0.5 block truncate text-[13px] text-muted">{list.map((m) => label[m]).join(' · ')}</span>;
}

/** Stock, sorted by what runs out first. Changes collect in a bar and are saved together. */
function StockTab({ products, per7, onOpen, onSaved }: { products: Product[]; per7: Record<string, number>; onOpen: (id: string) => void; onSaved: () => void }) {
  const { c, lang } = useCopy(productsCopy);
  const [edits, setEdits] = useState<Record<string, number>>({});
  const daysLeft = (p: Product) => (p.stock <= 0 ? -1 : (per7[p.id] ?? 0) > 0 ? p.stock / ((per7[p.id] ?? 0) / 7) : Infinity);
  const rows = [...products].sort((a, b) => daysLeft(a) - daysLeft(b));
  const changed = Object.keys(edits).filter((id) => edits[id] !== products.find((p) => p.id === id)?.stock);
  const set = (id: string, v: number) => setEdits((e) => ({ ...e, [id]: Math.max(0, v) }));

  return (
    <div className="mt-5 pb-20">
      <p className="text-[14.5px] text-muted">{c.stockLede}</p>
      <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
        <table className="w-full text-[14.5px]">
          <thead>
            <tr className="border-b border-line text-start text-[13px] text-muted">
              <th className="px-4 py-2.5 text-start font-normal">{c.colProduct}</th>
              <th className="px-4 py-2.5 text-start font-normal">{c.colStock}</th>
              <th className="hidden px-4 py-2.5 text-end font-normal sm:table-cell">{c.colSold}</th>
              <th className="hidden px-4 py-2.5 text-start font-normal md:table-cell">{c.colRunsOut}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const v = edits[p.id] ?? p.stock;
              const d = daysLeft(p);
              return (
                <tr key={p.id} className={cn('border-b border-line last:border-0', v !== p.stock && 'bg-brand-wash/50')}>
                  <td className="px-4 py-2">
                    <button type="button" onClick={() => onOpen(p.id)} className="flex items-center gap-3 text-start hover:underline">
                      <Thumb product={p} size={36} className="rounded-md" />
                      <span className="line-clamp-1">{p.name[lang]}</span>
                    </button>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center">
                      <button type="button" aria-label={c.less} onClick={() => set(p.id, v - 1)} className="grid size-8 place-items-center rounded-md text-slate hover:bg-mist">
                        <IcMinus size={15} />
                      </button>
                      <input
                        type="number"
                        inputMode="numeric"
                        aria-label={`${c.colStock}: ${p.name[lang]}`}
                        value={v}
                        onChange={(e) => set(p.id, Number(e.target.value) || 0)}
                        className="h-8 w-14 rounded-md border border-edge text-center tabular-nums outline-none focus:border-brand"
                      />
                      <button type="button" aria-label={c.more} onClick={() => set(p.id, v + 1)} className="grid size-8 place-items-center rounded-md text-slate hover:bg-mist">
                        <IcPlus size={15} />
                      </button>
                    </div>
                  </td>
                  <td className="hidden px-4 py-2 text-end tabular-nums sm:table-cell">{num(per7[p.id] ?? 0, lang)}</td>
                  <td className={cn('hidden px-4 py-2 md:table-cell', d < 0 ? 'text-danger-strong' : d <= 7 ? 'text-[#B45309]' : 'text-muted')}>
                    {runsOutText(p.stock, per7[p.id] ?? 0, c)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {changed.length > 0 && (
        <div className="fixed inset-x-0 bottom-[76px] z-30 mx-auto flex w-[min(520px,calc(100%-32px))] items-center gap-3 rounded-xl bg-ink px-4 py-3 text-white shadow-float md:bottom-6 animate-[fade-in_.15s_ease-out_both]">
          <span className="me-auto text-[14.5px]">
            {fill(c.changes, { n: changed.length })}
          </span>
          <button type="button" className="h-9 rounded-lg px-3 text-[14px] text-white/80 hover:text-white" onClick={() => setEdits({})}>
            {c.close}
          </button>
          <button
            type="button"
            className="h-9 rounded-lg bg-white px-4 text-[14px] font-medium text-ink"
            onClick={() => {
              desk.setStocks(Object.fromEntries(changed.map((id) => [id, edits[id]!])));
              setEdits({});
              onSaved();
            }}
          >
            {c.save}
          </button>
        </div>
      )}
    </div>
  );
}

function HandSheet({ open, onClose, onAdded }: { open: boolean; onClose: () => void; onAdded: (id: string) => void }) {
  const { c } = useCopy(productsCopy);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  useEffect(() => {
    if (open) {
      setName('');
      setPrice('');
      setStock('');
    }
  }, [open]);
  const ok = name.trim() && Number(price) > 0;
  const input = 'h-11 w-full rounded-lg border border-edge bg-white px-3 text-[15px] outline-none focus:border-brand';
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={c.handT}
      footer={
        <button type="button" disabled={!ok} className={cn(btn('primary'), 'ms-auto disabled:opacity-40')} onClick={() => onAdded(desk.addProduct(name.trim(), Number(price), Number(stock) || 0))}>
          {c.putOnSale}
        </button>
      }
    >
      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13.5px] text-slate">{c.name}</span>
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder={c.namePh} className={input} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13.5px] text-slate">{c.price} (DZD)</span>
            <input type="number" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} className={cn(input, 'tabular-nums')} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13.5px] text-slate">{c.startStock}</span>
            <input type="number" inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} className={cn(input, 'tabular-nums')} />
          </label>
        </div>
      </div>
    </Sheet>
  );
}

function CsvSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { c } = useCopy(productsCopy);
  const [file, setFile] = useState<string | null>(null);
  useEffect(() => {
    if (open) setFile(null);
  }, [open]);
  const template = 'data:text/csv;charset=utf-8,' + encodeURIComponent('name,price,cost,stock,sizes,photo\nLinen tunic,4200,1900,12,S|M|L,https://\n');
  return (
    <Sheet open={open} onClose={onClose} title={c.csvT}>
      <div className="flex flex-col gap-5">
        <p className="text-[15px] text-slate">{c.csvP}</p>
        <a href={template} download="marsa-products.csv" className={cn(btn('ghost', 'sm'), 'self-start')}>
          {c.csvTemplate}
        </a>
        <label className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl border border-dashed border-edge bg-paper px-6 py-10 text-center hover:border-ink/40">
          <IcUpload size={22} className="text-slate" />
          <span className={btn('ghost', 'sm')}>{c.csvChoose}</span>
          <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)} />
        </label>
        {file && <p className="text-[14px] text-muted">{fill(c.csvDemo, { f: file })}</p>}
      </div>
    </Sheet>
  );
}
