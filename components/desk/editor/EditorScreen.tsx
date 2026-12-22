'use client';
// The store builder: sections on the left, the live storefront in the middle, settings
// on the right, and a prompt bar where MARSA makes the change and you keep or undo it.
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { tr, type Lang } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { editorCopy } from '@/content/desk/editor';
import { STORE_LOOKS } from '@/components/landing/data/store-demo';
import { SmartLink } from '@/components/ui/SmartLink';
import { deskStore, useDemo } from '@/lib/demo-store';
import { aiCopy } from '@/content/desk/assistant';
import { productIn } from '@/lib/desk/intent';
import { applyEdit, detectEdit, headlineIn, LIBRARY, newSectionId, type EditIntent, type PageId, type Section, type SectionType, type Site } from '@/lib/desk/site';
import { productById } from '@/lib/desk/data';
import { desk, landingPagesOf, limitsOf, productsOf, sectionsOf, siteOf, usageOf, useDesk } from '@/lib/desk/store';
import { BASE } from '../nav';
import { IcArrowDown, IcArrowUp, IcChevronBack, IcDesktop, IcEye, IcEyeOff, IcMobile, IcPlus, IcRedo, IcSend, IcSparkle, IcTablet, IcTrash, IcUndo } from '../icons-extra';
import { btn, fill, useHydrated, useToast } from '../ui';
import { StoreCanvas } from './StoreCanvas';

type Device = 'desktop' | 'tablet' | 'mobile';
const WIDTH: Record<Device, string> = {
  desktop: 'min(1120px, 100%)',
  tablet: '780px',
  mobile: '390px',
};
type TextKey = keyof Section['text'];
const FIELDS: Record<SectionType, { text: TextKey[]; product?: boolean }> = {
  announce: { text: ['title'] },
  hero: { text: ['kicker', 'title', 'button'], product: true },
  products: { text: ['title'] },
  trust: { text: [] },
  banner: { text: ['title', 'button'], product: true },
  faq: { text: ['title'] },
  reviews: { text: ['title'] },
  whatsapp: { text: ['title'] },
  reasons: { text: ['r1', 'r2', 'r3'] },
  buy: { text: ['button'], product: true },
  details: { text: [], product: true },
  related: { text: ['title'] },
};

type Ai = {
  state: 'idle' | 'busy' | 'done' | 'none' | 'nopage' | 'noreviews' | 'capped';
  intent?: EditIntent;
  product?: string;
};

/** The editor starts from the saved draft, so it waits for the browser's data. A new store gets a new editor. */
export function EditorScreen() {
  const ready = useHydrated();
  const { slug } = deskStore(useDemo());
  return ready ? <Editor key={slug} /> : <div className="h-dvh bg-canvas" />;
}

/** ?page=lp1 opens that page. */
const pageFromUrl = () => new URLSearchParams(window.location.search).get('page');

function Editor() {
  const { c, lang, demo } = useCopy(editorCopy);
  const s = useDesk();
  const store = deskStore(demo);
  const landings = landingPagesOf(s);
  const products = productsOf(s);
  const [site, setSite] = useState<Site>(() => siteOf(s));
  const [past, setPast] = useState<Site[]>([]);
  const [future, setFuture] = useState<Site[]>([]);
  const [page, setPage] = useState<PageId>(() => {
    const id = pageFromUrl();
    return id === 'product' || landings.some((p) => p.id === id) ? id! : 'home';
  });
  const [device, setDevice] = useState<Device>('desktop');
  const [plang, setPlang] = useState<Lang>(lang);
  const [selected, setSelected] = useState<string | null>(null);
  const [flash, setFlash] = useState<string[]>([]);
  const [tab, setTab] = useState<'section' | 'theme'>('section');
  const [sheet, setSheet] = useState<null | 'sections' | 'edit'>(null);
  const [library, setLibrary] = useState(false);
  const [ai, setAi] = useState<Ai>({ state: 'idle' });
  const [q, setQ] = useState('');
  const [focused, setFocused] = useState(false);
  const [toast, toastNode] = useToast();

  const commit = useCallback(
    (next: Site) => {
      setPast((p) => [...p.slice(-49), site]);
      setFuture([]);
      setSite(next);
      desk.saveSite(next);
    },
    [site],
  );
  const undo = useCallback(() => {
    const prev = past[past.length - 1];
    if (!prev) return;
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [site, ...f]);
    setSite(prev);
    desk.saveSite(prev);
  }, [past, site]);
  const redo = useCallback(() => {
    const next = future[0];
    if (!next) return;
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, site]);
    setSite(next);
    desk.saveSite(next);
  }, [future, site]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) (e.preventDefault(), undo());
      else if ((k === 'z' && e.shiftKey) || k === 'y') (e.preventDefault(), redo());
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  const sections = sectionsOf(s, site, page);
  const landing = page !== 'home' && page !== 'product';
  const sel = sections.find((x) => x.id === selected);
  const setSections = (list: Section[]) => commit({ ...site, pages: { ...site.pages, [page]: list } });
  const patch = (id: string, p: Partial<Section>) => setSections(sections.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const move = (id: string, d: -1 | 1) => {
    const i = sections.findIndex((x) => x.id === id);
    const j = i + d;
    if (j < 0 || j >= sections.length) return;
    const list = [...sections];
    [list[i], list[j]] = [list[j]!, list[i]!];
    setSections(list);
  };
  const add = (tpl: Omit<Section, 'id'>) => {
    const sec: Section = { ...tpl, id: newSectionId() };
    const at = sel ? sections.indexOf(sel) + 1 : sections.length;
    setSections([...sections.slice(0, at), sec, ...sections.slice(at)]);
    setLibrary(false);
    select(sec.id);
  };
  const select = (id: string) => {
    setSelected(id);
    setTab('section');
    requestAnimationFrame(() => document.querySelector(`[data-sec="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  };

  const askAi = (text: string) => {
    if (!text.trim() || ai.state === 'busy') return;
    if (usageOf(s).assistant >= limitsOf(s).assistant) return setAi({ state: 'capped' });
    setAi({ state: 'busy' });
    desk.spendTurn();
    setTimeout(() => {
      const headline = headlineIn(text);
      const banner = headline ? sections.find((x) => x.type === 'hero') : undefined;
      if (headline) {
        if (!banner) return setAi({ state: 'nopage' });
        const title = { ...(banner.text.title ?? { en: headline, fr: headline, ar: headline }), [plang]: headline };
        commit({ ...site, pages: { ...site.pages, [page]: sections.map((x) => (x.id === banner.id ? { ...x, hidden: false, text: { ...x.text, title } } : x)) } });
        setQ('');
        setFlash([banner.id]);
        select(banner.id);
        setAi({ state: 'done', intent: 'headline' });
        setTimeout(() => setFlash([]), 1700);
        return;
      }
      const named = productIn(text, products);
      let intent = detectEdit(text);
      // The caftan banner is written for the sample store; any other product gets its own.
      if (intent === 'none' && named) intent = 'heroAny';
      if (intent === 'hero' && !(s.sample && (!named || named.id === 'p2'))) intent = 'heroAny';
      if (intent === 'none') return setAi({ state: 'none' });
      if (intent === 'reviews' && !s.sample) return setAi({ state: 'noreviews' });
      const product = named ?? products.find((p) => p.image) ?? products[0];
      const res = applyEdit(site, page, sections, intent, product);
      if (!res) return setAi({ state: 'nopage' });
      commit(res.site);
      setQ('');
      setFlash(res.touched);
      if (res.touched[0]) select(res.touched[0]);
      else setTab('theme');
      setAi({ state: 'done', intent, product: product?.id });
      setTimeout(() => setFlash([]), 1700);
    }, 900);
  };

  const first = products.find((p) => p.image) ?? products[0];
  const tips = [s.sample ? c.ai1 : first ? fill(c.ai1p, { p: first.name[lang] }) : null, c.ai2, c.ai3].filter((x): x is string => !!x);
  const langName = { en: c.lEn, fr: c.lFr, ar: c.lAr }[plang];
  const name = (t: SectionType) => tr(editorCopy[`s_${t}` as keyof typeof editorCopy], lang);

  const sectionsPanel = (
    <div className="flex flex-col gap-1 p-3">
      <h2 className="px-2 pt-1 pb-2 text-[14px] font-semibold">{c.sections}</h2>
      <p className="px-2 py-2 text-[14px] text-muted">{c.header}</p>
      <ul className="flex flex-col gap-0.5">
        {sections.map((x, i) => (
          <li key={x.id}>
            <div className={cn('group flex items-center gap-1 rounded-lg pe-1', selected === x.id ? 'bg-brand-wash' : 'hover:bg-mist')}>
              <button
                type="button"
                onClick={() => (select(x.id), setSheet(null))}
                className={cn('min-w-0 flex-1 truncate px-2 py-2 text-start text-[14.5px]', x.hidden && 'text-muted line-through decoration-muted/50')}
              >
                {name(x.type)}
              </button>
              <span className={cn('items-center', selected === x.id ? 'flex' : 'hidden group-focus-within:flex group-hover:flex')}>
                <Icon label={c.up} onClick={() => move(x.id, -1)} disabled={i === 0}>
                  <IcArrowUp size={15} />
                </Icon>
                <Icon label={c.down} onClick={() => move(x.id, 1)} disabled={i === sections.length - 1}>
                  <IcArrowDown size={15} />
                </Icon>
              </span>
              <Icon label={x.hidden ? c.show : c.hide} onClick={() => patch(x.id, { hidden: !x.hidden })}>
                {x.hidden ? <IcEyeOff size={16} /> : <IcEye size={16} />}
              </Icon>
            </div>
          </li>
        ))}
      </ul>
      <p className="px-2 py-2 text-[14px] text-muted">{c.footer}</p>
      <button
        type="button"
        onClick={() => setLibrary((v) => !v)}
        aria-expanded={library}
        className="mt-1 flex items-center gap-2 rounded-lg px-2 py-2 text-[14.5px] font-medium text-brand hover:bg-brand-wash"
      >
        <IcPlus size={16} />
        {c.addSection}
      </button>
      {library && (
        <ul className="ms-2 flex flex-col border-s border-line ps-2 animate-[fade-in_.15s_ease-out_both]">
          {LIBRARY.filter((tpl) => s.sample || tpl.type !== 'reviews').map((tpl) => (
            <li key={tpl.type}>
              <button type="button" onClick={() => (add(tpl), setSheet(null))} className="w-full rounded-md px-2 py-1.5 text-start text-[14px] text-slate hover:bg-mist hover:text-ink">
                {name(tpl.type)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const editPanel = (
    <div className="flex flex-col">
      <div className="flex gap-5 border-b border-line px-4" role="tablist">
        {(['section', 'theme'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn('-mb-px border-b-2 py-3 text-[14.5px]', tab === t ? 'border-ink font-medium' : 'border-transparent text-muted hover:text-ink')}
          >
            {t === 'section' ? c.tSection : c.tTheme}
          </button>
        ))}
      </div>
      {tab === 'section' ? (
        sel ? (
          <div className="flex flex-col gap-4 p-4">
            <h2 className="text-[16px] font-semibold">{name(sel.type)}</h2>
            {FIELDS[sel.type].text.length > 0 && <p className="text-[13px] text-muted">{c.editingIn.replace('{l}', langName)}</p>}
            {FIELDS[sel.type].text.map((k) => (
              <label key={k} className="flex flex-col gap-1.5">
                <span className="text-[13.5px] text-slate">
                  {
                    {
                      kicker: c.fKicker,
                      title: c.fTitle,
                      body: c.fBody,
                      button: c.fButton,
                      r1: c.fR1,
                      r2: c.fR2,
                      r3: c.fR3,
                    }[k]
                  }
                </span>
                {k === 'title' && sel.type !== 'announce' ? (
                  <textarea
                    rows={2}
                    dir={plang === 'ar' ? 'rtl' : 'ltr'}
                    value={(sel.text[k]?.[plang] ?? '').replaceAll('{store}', store.name)}
                    onChange={(e) =>
                      patch(sel.id, {
                        text: {
                          ...sel.text,
                          [k]: {
                            ...(sel.text[k] ?? { en: '', fr: '', ar: '' }),
                            [plang]: e.target.value,
                          },
                        },
                      })
                    }
                    className="resize-none rounded-lg border border-edge px-3 py-2 text-[14.5px] outline-none focus:border-brand"
                  />
                ) : (
                  <input
                    dir={plang === 'ar' ? 'rtl' : 'ltr'}
                    value={(sel.text[k]?.[plang] ?? '').replaceAll('{store}', store.name)}
                    onChange={(e) =>
                      patch(sel.id, {
                        text: {
                          ...sel.text,
                          [k]: {
                            ...(sel.text[k] ?? { en: '', fr: '', ar: '' }),
                            [plang]: e.target.value,
                          },
                        },
                      })
                    }
                    className="h-10 rounded-lg border border-edge px-3 text-[14.5px] outline-none focus:border-brand"
                  />
                )}
              </label>
            ))}
            {FIELDS[sel.type].product && (
              <label className="flex flex-col gap-1.5">
                <span className="text-[13.5px] text-slate">{c.fProduct}</span>
                <select
                  value={sel.product ?? ''}
                  onChange={(e) => patch(sel.id, { product: e.target.value, image: undefined })}
                  className="h-10 rounded-lg border border-edge bg-white px-2.5 text-[14.5px] outline-none focus:border-brand"
                >
                  {!sel.product && <option value="" />}
                  {products
                    .filter((p) => p.status === 'active')
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name[lang]}
                      </option>
                    ))}
                </select>
              </label>
            )}
            <div className="flex flex-wrap gap-2 border-t border-line pt-4">
              <button type="button" className={btn('ghost', 'sm')} onClick={() => patch(sel.id, { hidden: !sel.hidden })}>
                {sel.hidden ? <IcEye size={15} /> : <IcEyeOff size={15} />}
                {sel.hidden ? c.show : c.hide}
              </button>
              <button
                type="button"
                className={cn(btn('quiet', 'sm'), 'text-danger-strong')}
                onClick={() => {
                  setSections(sections.filter((x) => x.id !== sel.id));
                  setSelected(null);
                }}
              >
                <IcTrash size={15} />
                {c.remove}
              </button>
            </div>
          </div>
        ) : (
          <p className="p-4 text-[14.5px] text-muted">{c.pick}</p>
        )
      ) : (
        <div className="flex flex-col gap-6 p-4">
          <div>
            <h3 className="mb-2.5 text-[14px] text-slate">{c.looks}</h3>
            <div className="grid grid-cols-3 gap-2">
              {STORE_LOOKS.map((l, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={site.theme === i}
                  onClick={() => commit({ ...site, theme: i })}
                  className={cn(
                    'rounded-xl p-1.5 text-start',
                    site.theme === i ? 'shadow-[0_0_0_2px_var(--color-ink)]' : 'shadow-[0_0_0_1px_var(--color-line)] hover:shadow-[0_0_0_1px_var(--color-edge)]',
                  )}
                >
                  <span className="block overflow-hidden rounded-lg" style={{ background: l.bg }}>
                    <span className="block h-2" style={{ background: l.announce }} />
                    <span className="m-1.5 block h-7 rounded" style={{ background: l.hero }} />
                    <span className="mx-1.5 mb-1.5 block h-2.5 w-8 rounded-sm" style={{ background: l.button }} />
                  </span>
                  <span className="mt-1 block px-0.5 text-[13px]">{tr(l.label, lang)}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-2.5 text-[14px] text-slate">{c.corners}</h3>
            <div className="grid grid-cols-3 gap-2">
              {(['sharp', 'soft', 'round'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={site.radius === r}
                  onClick={() => commit({ ...site, radius: r })}
                  className={cn('flex flex-col items-center gap-1.5 rounded-xl py-2.5 text-[13px]', site.radius === r ? 'shadow-[0_0_0_2px_var(--color-ink)]' : 'shadow-[0_0_0_1px_var(--color-line)]')}
                >
                  <span className="block h-5 w-9 border-2 border-ink/70" style={{ borderRadius: { sharp: 2, soft: 6, round: 12 }[r] }} />
                  {c[r]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-dvh flex-col bg-canvas">
      {/* top bar */}
      <header className="flex h-14 flex-none items-center gap-2 border-b border-line bg-white px-2 sm:px-3">
        <SmartLink href={`${BASE}/store`} className="flex h-9 items-center gap-1 rounded-lg px-2 text-[14px] text-slate no-underline hover:bg-mist hover:text-ink">
          <IcChevronBack size={16} className="rtl:-scale-x-100" />
          <span className="max-sm:hidden">{c.back}</span>
        </SmartLink>
        <select
          value={page}
          onChange={(e) => {
            setPage(e.target.value as PageId);
            setSelected(null);
          }}
          aria-label={c.sections}
          className="h-9 w-auto min-w-0 max-w-[150px] shrink max-sm:max-w-[118px] rounded-lg border border-line bg-white px-2 text-[14.5px] font-medium outline-none hover:border-edge"
        >
          <optgroup label={c.gPages}>
            <option value="home">{c.pHome}</option>
            <option value="product">{c.pProduct}</option>
          </optgroup>
          {landings.length > 0 && (
            <optgroup label={c.gLanding}>
              {landings.map((lp) => (
                <option key={lp.id} value={lp.id}>
                  {lp.title ? lp.title[lang] : productById(lp.product).name[lang]}
                </option>
              ))}
            </optgroup>
          )}
        </select>
        <div className="mx-auto flex items-center gap-2">
          <Seg className="max-md:hidden">
            {(
              [
                ['desktop', IcDesktop, c.desktop],
                ['tablet', IcTablet, c.tablet],
                ['mobile', IcMobile, c.mobile],
              ] as const
            ).map(([d, I, label]) => (
              <button
                key={d}
                type="button"
                aria-label={label}
                aria-pressed={device === d}
                onClick={() => setDevice(d)}
                className={cn('grid size-8 place-items-center rounded-md', device === d ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink')}
              >
                <I size={16} />
              </button>
            ))}
          </Seg>
          <Seg label={c.previewLang}>
            {(['en', 'ar', 'fr'] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={plang === l}
                onClick={() => setPlang(l)}
                className={cn('h-8 min-w-8 rounded-md px-1.5 text-[13px]', plang === l ? 'bg-white font-medium text-ink shadow-sm' : 'text-muted hover:text-ink')}
              >
                {l === 'ar' ? 'ع' : l.toUpperCase()}
              </button>
            ))}
          </Seg>
        </div>
        <div className="flex items-center gap-1">
          <span className="flex max-sm:hidden">
            <Icon label={c.undo} onClick={undo} disabled={!past.length}>
              <IcUndo size={17} />
            </Icon>
            <Icon label={c.redo} onClick={redo} disabled={!future.length}>
              <IcRedo size={17} />
            </Icon>
          </span>
          <span className="mx-2 hidden text-[13px] text-muted xl:block">{s.siteDraft || (!s.sample && !s.live) ? c.saved : c.live}</span>
          <button
            type="button"
            disabled={!s.siteDraft && (s.sample || !!s.live)}
            onClick={() => {
              desk.publishStore(site);
              toast(c.published);
            }}
            className={cn(btn('primary'), 'disabled:opacity-40')}
          >
            {c.publish}
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[250px] flex-none overflow-y-auto border-e border-line bg-white lg:block">{sectionsPanel}</aside>

        <main className="relative min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto px-3 pt-5 pb-40 transition-[width] duration-300" style={{ width: WIDTH[device], maxWidth: '100%' }}>
            <div className={cn('overflow-hidden bg-white shadow-[0_0_0_1px_var(--color-line),0_20px_50px_-30px_rgb(11_21_51/0.35)]', device === 'mobile' ? 'rounded-[28px]' : 'rounded-xl')}>
              <StoreCanvas
                site={site}
                sections={sections}
                kind={landing ? 'landing' : page === 'product' ? 'product' : 'home'}
                storeName={store.name}
                lang={plang}
                products={products}
                selected={selected}
                flash={flash}
                onSelect={(id) => select(id)}
              />
            </div>
          </div>

          {/* prompt bar */}
          <div className="pointer-events-none sticky bottom-0 z-10 px-3 pb-[calc(env(safe-area-inset-bottom)+76px)] lg:pb-5">
            <div className="pointer-events-auto mx-auto w-[min(640px,100%)]">
              {ai.state !== 'idle' && ai.state !== 'busy' && (
                <div className="mb-2 rounded-xl bg-white p-3 text-[14px] shadow-[0_0_0_1px_var(--color-line),0_12px_30px_-18px_rgb(11_21_51/0.4)] animate-[fade-in_.15s_ease-out_both]">
                  <p className="flex gap-2">
                    <IcSparkle size={15} className="mt-0.5 flex-none text-brand" />
                    {ai.state === 'done'
                      ? fill(tr(editorCopy[`aiDone_${ai.intent}` as keyof typeof editorCopy], lang), { p: productById(ai.product ?? '').name[lang] })
                      : ai.state === 'nopage'
                        ? c.aiNoPage
                        : ai.state === 'noreviews'
                          ? c.aiNoReviews
                          : ai.state === 'capped'
                            ? fill(tr(aiCopy.rCapped, lang), { n: limitsOf(s).assistant })
                            : c.aiNone}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2 ps-6">
                    {ai.state === 'done' ? (
                      <>
                        <button type="button" className={btn('primary', 'sm')} onClick={() => setAi({ state: 'idle' })}>
                          {c.keep}
                        </button>
                        <button
                          type="button"
                          className={btn('ghost', 'sm')}
                          onClick={() => {
                            undo();
                            setAi({ state: 'idle' });
                          }}
                        >
                          <IcUndo size={15} />
                          {c.undo}
                        </button>
                      </>
                    ) : (
                      tips.map((x) => (
                        <button
                          key={x}
                          type="button"
                          onClick={() => askAi(x)}
                          className="rounded-full px-3 py-1.5 text-[13px] shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1px_var(--color-edge)]"
                        >
                          {x}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
              {ai.state === 'idle' && !q && focused && (
                <div className="mb-2 flex flex-wrap justify-center gap-1.5 max-sm:hidden">
                  {tips.map((x) => (
                    <button
                      key={x}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => askAi(x)}
                      className="rounded-full bg-white/90 px-3 py-1.5 text-[13px] text-slate shadow-[0_0_0_1px_var(--color-line)] backdrop-blur hover:text-ink"
                    >
                      {x}
                    </button>
                  ))}
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askAi(q);
                }}
                className="flex items-center gap-2 rounded-2xl bg-ink p-1.5 ps-4 text-white shadow-[0_18px_40px_-18px_rgb(11_21_51/0.6)]"
              >
                <IcSparkle size={17} className={cn('flex-none text-[#9DB0FF]', ai.state === 'busy' && 'animate-pulse')} />
                <input
                  value={ai.state === 'busy' ? c.aiWorking : q}
                  readOnly={ai.state === 'busy'}
                  onChange={(e) => setQ(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  title={c.turns}
                  placeholder={c.aiPh}
                  aria-label={c.aiPh}
                  className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-white/55"
                />
                <button
                  type="submit"
                  aria-label={c.send}
                  disabled={!q.trim() || ai.state === 'busy'}
                  className="grid size-9 flex-none place-items-center rounded-xl bg-white text-ink disabled:opacity-40"
                >
                  <IcSend size={16} className="rtl:-scale-x-100" />
                </button>
              </form>
            </div>
          </div>
        </main>

        <aside className="hidden w-[300px] flex-none overflow-y-auto border-s border-line bg-white lg:block">{editPanel}</aside>
      </div>

      {/* phones and tablets: panels open as sheets from a bottom bar */}
      <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        {(['sections', 'edit'] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-expanded={sheet === k}
            onClick={() => setSheet((v) => (v === k ? null : k))}
            className={cn('h-14 flex-1 text-[14.5px]', sheet === k ? 'font-semibold text-ink' : 'text-slate')}
          >
            {k === 'sections' ? c.sections : sel ? name(sel.type) : c.tTheme}
          </button>
        ))}
      </nav>
      {sheet && (
        <div className="fixed inset-0 z-30 lg:hidden" onClick={() => setSheet(null)}>
          <div className="absolute inset-0 bg-ink/25" />
          <div
            className="absolute inset-x-0 bottom-14 max-h-[65dvh] overflow-y-auto rounded-t-2xl bg-white pb-[env(safe-area-inset-bottom)] animate-[fade-in_.15s_ease-out_both]"
            onClick={(e) => e.stopPropagation()}
          >
            {sheet === 'sections' ? sectionsPanel : editPanel}
          </div>
        </div>
      )}
      {toastNode}
    </div>
  );
}

function Seg({ children, label, className }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cn('flex rounded-lg bg-mist p-0.5', className)}>
      {children}
    </div>
  );
}

function Icon({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-8 place-items-center rounded-md text-slate hover:bg-mist hover:text-ink disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  );
}
