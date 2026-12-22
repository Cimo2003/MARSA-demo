'use client';
// Store: the storefront at a glance with a way into the builder, the pages and looks,
// one-product landing pages with their numbers, and the domain and search settings.
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { aiCopy } from '@/content/desk/assistant';
import { editorCopy, storeCopy } from '@/content/desk/editor';
import { shellCopy } from '@/content/desk/shell';
import { STORE_LOOKS } from '@/components/landing/data/store-demo';
import { SmartLink } from '@/components/ui/SmartLink';
import { deskStore } from '@/lib/demo-store';
import { STORE_DOMAIN } from '@/lib/site';
import { productById } from '@/lib/desk/data';
import { desk, landingPagesOf, limitsOf, liveSiteOf, productsOf, sectionsOf, siteOf, usageOf, useDesk } from '@/lib/desk/store';
import { StoreCanvas } from '../editor/StoreCanvas';
import { useDeskUi } from '../DeskProvider';
import { IcCopy, IcExternal, IcSparkle } from '../icons-extra';
import { ago, btn, Empty, fill, num, PageHead, pct, Screen, Thumb, useNow, useTab, useToast } from '../ui';

const TABS = ['site', 'landing', 'domain'] as const;

export function StoreScreen() {
  const { c, lang, demo } = useCopy(storeCopy);
  const s = useDesk();
  const [tab, setTab] = useTab(TABS, 'site');
  const [toast, toastNode] = useToast();
  const store = deskStore(demo);
  const address = store.slug + STORE_DOMAIN;
  const editor = `/${lang}/editor`;

  return (
    <Screen>
      <PageHead
        title={c.title}
        actions={
          <SmartLink href={editor} className={btn('primary')}>
            {c.edit}
          </SmartLink>
        }
        tabs={[
          { id: 'site', label: c.tSite },
          { id: 'landing', label: c.tLanding, count: landingPagesOf(s).length },
          { id: 'domain', label: c.tDomain },
        ]}
        tab={tab}
        onTab={(t) => setTab(t as (typeof TABS)[number])}
      />
      {tab === 'site' && <SiteTab name={store.name} slug={store.slug} address={address} editor={editor} toast={toast} />}
      {tab === 'landing' && <LandingTab slug={store.slug} toast={toast} />}
      {tab === 'domain' && <DomainTab key={store.slug} name={store.name} address={address} />}
      {toastNode}
    </Screen>
  );
}

function SiteTab({ name, slug, address, editor, toast }: { name: string; slug: string; address: string; editor: string; toast: (m: string) => void }) {
  const { c, lang } = useCopy(storeCopy);
  const s = useDesk();
  const now = useNow();
  const site = siteOf(s);
  const live = !!liveSiteOf(s);
  const published = s.storePublishedAt ?? -2 * 24 * 60;
  const rows = c.pageRows.split('|');
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / 1180));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div>
        <SmartLink href={editor} className="group block overflow-hidden rounded-xl shadow-[0_0_0_1px_var(--color-line)] no-underline">
          <div ref={box} className="relative h-[300px] overflow-hidden bg-white" aria-hidden="true" inert>
            <div className="pointer-events-none absolute start-0 top-0 origin-top-left rtl:origin-top-right" style={{ width: 1180, transform: `scale(${k})` }}>
              <StoreCanvas site={site} sections={sectionsOf(s, site, 'home')} storeName={name} lang={lang} products={productsOf(s)} />
            </div>
          </div>
        </SmartLink>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-[15.5px] font-medium">
              <span className={cn('size-2 rounded-full', !live ? 'bg-track' : s.siteDraft ? 'bg-[#E59A1A]' : 'bg-success')} />
              {address}
            </p>
            <p className="mt-0.5 text-[13.5px] text-muted">{!live ? c.notLive : s.siteDraft ? c.draftWaiting : fill(c.liveSince, { t: ago(published, lang, now).toLowerCase() })}</p>
          </div>
          <div className="flex gap-2">
            {(s.siteDraft || !live) && (
              <button
                type="button"
                className={btn('ghost')}
                onClick={() => {
                  desk.publishStore();
                  toast(tr(editorCopy.published, lang));
                }}
              >
                {c.publishNow}
              </button>
            )}
            {live && (
              <a href={`/${lang}/shop?store=${slug}`} target="_blank" rel="noreferrer" className={btn('quiet')}>
                {tr(shellCopy.viewStore, lang)}
                <IcExternal size={15} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <section>
          <h2 className="text-[16px] font-semibold">{c.pages}</h2>
          <ul className="mt-2">
            {rows.map((r, i) => (
              <li key={r} className="flex items-center justify-between border-b border-line py-2.5 last:border-0">
                <span className="text-[15px]">{r}</span>
                <SmartLink href={i ? `${editor}?page=product` : editor} className="text-[14px] font-medium text-brand no-underline hover:underline">
                  {c.editPage}
                </SmartLink>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-[16px] font-semibold">{c.look}</h2>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {STORE_LOOKS.map((l, i) => (
              <div key={i} className={cn('rounded-xl p-2', site.theme === i ? 'shadow-[0_0_0_2px_var(--color-ink)]' : 'shadow-[0_0_0_1px_var(--color-line)]')}>
                <span className="block overflow-hidden rounded-lg" style={{ background: l.bg }} aria-hidden="true">
                  <span className="block h-2.5" style={{ background: l.announce }} />
                  <span className="m-2 block h-10 rounded" style={{ background: l.hero }} />
                  <span className="mx-2 mb-2 block h-3 w-10 rounded-sm" style={{ background: l.button }} />
                </span>
                <span className="mt-2 flex items-center justify-between px-0.5 text-[13.5px]">
                  {tr(l.label, lang)}
                  {site.theme === i ? (
                    <span className="text-muted">{c.current}</span>
                  ) : (
                    <button type="button" className="font-medium text-brand hover:underline" onClick={() => desk.saveSite({ ...site, theme: i })}>
                      {c.useLook}
                    </button>
                  )}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function LandingTab({ slug, toast }: { slug: string; toast: (m: string) => void }) {
  const { c, lang } = useCopy(storeCopy);
  const { ask } = useDeskUi();
  const s = useDesk();
  const pages = landingPagesOf(s);
  const limit = limitsOf(s).landingPages;
  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[60ch] text-[15px] text-slate">{c.lpLede}</p>
        <button type="button" className={btn('ghost')} onClick={() => ask(tr(aiCopy.sLandingAny, lang))}>
          <IcSparkle size={16} />
          {c.lpNew}
        </button>
      </div>
      {!pages.length && (
        <div className="mt-5">
          <Empty title={c.lpNone} text={c.lpNoneP} />
        </div>
      )}
      <ul className={cn('mt-5 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]', !pages.length && 'hidden')}>
        {pages.map((lp) => {
          const p = productById(lp.product);
          const live = lp.status === 'live';
          const link = `/${lang}/shop?store=${slug}&page=${lp.id}`;
          return (
            <li key={lp.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line px-4 py-3.5 last:border-0">
              <span className="flex min-w-[240px] flex-1 items-center gap-3">
                <Thumb product={p} size={48} className="rounded-lg" />
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-medium">{lp.title ? lp.title[lang] : p.name[lang]}</span>
                  <span className={cn('block text-[13px]', live ? 'text-success' : 'text-muted')}>{live ? c.lpLive : c.lpDraft}</span>
                </span>
              </span>
              {lp.visits > 0 ? (
                <dl className="flex gap-6 text-[14px]">
                  <Metric label={c.lpVisits} value={num(lp.visits, lang)} />
                  <Metric label={c.lpOrders} value={num(lp.orders, lang)} />
                  <Metric label={c.lpRate} value={pct(lp.orders / lp.visits, lang, 1)} />
                </dl>
              ) : (
                <span className="text-[13.5px] text-muted">{c.lpNew0}</span>
              )}
              <span className="flex items-center gap-1">
                <SmartLink href={`/${lang}/editor?page=${lp.id}`} className={btn('ghost', 'sm')}>
                  {c.lpEdit}
                </SmartLink>
                {live && (
                  <a href={link} target="_blank" rel="noreferrer" aria-label={c.lpView} title={c.lpView} className="grid size-9 place-items-center rounded-lg text-slate hover:bg-mist hover:text-ink">
                    <IcExternal size={16} />
                  </a>
                )}
                <button
                  type="button"
                  aria-label={c.copyLink}
                  title={c.copyLink}
                  className="grid size-9 place-items-center rounded-lg text-slate hover:bg-mist hover:text-ink"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.origin + link).catch(() => {});
                    toast(c.copied);
                  }}
                >
                  <IcCopy size={16} />
                </button>
                <button type="button" className={btn(live ? 'quiet' : 'ghost', 'sm')} onClick={() => desk.setLanding(lp.id, live ? 'draft' : 'live')}>
                  {live ? c.unpublish : c.goLive}
                </button>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[13.5px] text-muted">{limit === null ? fill(c.lpUsageAny, { n: usageOf(s).landingPages }) : fill(c.lpUsage, { n: usageOf(s).landingPages, m: limit })}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[64px]">
      <dt className="text-[12.5px] text-muted">{label}</dt>
      <dd className="font-medium tabular-nums">{value}</dd>
    </div>
  );
}

function DomainTab({ name, address }: { name: string; address: string }) {
  const { c: base, lang } = useCopy(storeCopy);
  const s = useDesk();
  const list = productsOf(s)
    .slice(0, 3)
    .map((p) => p.name[lang])
    .join(lang === 'ar' ? '، ' : ', ');
  // The sample store has its own text; any other gets one from its name and products.
  const c = s.sample
    ? base
    : {
        ...base,
        seoTitleV: fill(base.seoTitleAny, { store: name }),
        seoDescV: fill(base.seoDescAny, { list: list || name }),
        domainPh: `${address.split('.')[0]!.replace(/-/g, '')}.dz`,
      };
  const [domain, setDomain] = useState('');
  const [checking, setChecking] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const input = 'h-11 w-full rounded-lg border border-edge bg-white px-3 text-[15px] outline-none focus:border-brand';
  const shownTitle = title || c.seoTitleV;
  const shownDesc = desc || c.seoDescV;
  return (
    <div className="mt-6 grid max-w-[980px] gap-10 lg:grid-cols-2">
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="text-[16px] font-semibold">{c.yourAddress}</h2>
          <p className="mt-2 flex items-center justify-between rounded-lg bg-paper px-3.5 py-3 text-[15px] shadow-[inset_0_0_0_1px_var(--color-line)]">
            <span dir="ltr">{address}</span>
            <span className="text-[13px] text-muted">{c.included}</span>
          </p>
        </div>
        <div>
          <h2 className="text-[16px] font-semibold">{c.ownDomain}</h2>
          <p className="mt-1 text-[14px] text-muted">{fill(c.ownDomainP, { n: limitsOf(s).domains })}</p>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (domain.includes('.')) setChecking(true);
            }}
          >
            <input dir="ltr" value={domain} onChange={(e) => (setDomain(e.target.value.trim().toLowerCase()), setChecking(false))} placeholder={c.domainPh} className={input} />
            <button type="submit" className={btn('ghost')}>
              {c.check}
            </button>
          </form>
          {checking && (
            <div className="mt-3 overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--color-line)] animate-[fade-in_.15s_ease-out_both]">
              <table dir="ltr" className="w-full text-[13.5px]">
                <thead className="bg-paper text-muted">
                  <tr>
                    <th className="px-3 py-2 text-left font-normal">Type</th>
                    <th className="px-3 py-2 text-left font-normal">Name</th>
                    <th className="px-3 py-2 text-left font-normal">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-line font-mono">
                    <td className="px-3 py-2">CNAME</td>
                    <td className="px-3 py-2">www</td>
                    <td className="px-3 py-2">stores{STORE_DOMAIN}</td>
                  </tr>
                </tbody>
              </table>
              <p className="flex items-center gap-2 border-t border-line px-3 py-2.5 text-[13.5px] text-slate">
                <span className="size-2 animate-pulse rounded-full bg-[#E59A1A]" />
                {c.checking}
              </p>
            </div>
          )}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold">{c.seo}</h2>
          <button
            type="button"
            className="flex items-center gap-1.5 text-[14px] font-medium text-brand hover:underline"
            onClick={() => {
              setTitle(c.seoTitleV);
              setDesc(c.seoDescV);
            }}
          >
            <IcSparkle size={14} />
            {c.seoAi}
          </button>
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="text-[13.5px] text-slate">{c.seoTitle}</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={shownTitle} className={input} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-[13.5px] text-slate">{c.seoDesc}</span>
          <textarea
            rows={3}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder={shownDesc}
            className="resize-none rounded-lg border border-edge bg-white px-3 py-2.5 text-[15px] outline-none focus:border-brand"
          />
        </label>
        <div>
          <p className="mb-2 text-[13.5px] text-slate">{c.googlePreview}</p>
          <div className="rounded-lg bg-white p-4 shadow-[0_0_0_1px_var(--color-line)]">
            <p className="text-[13px] text-[#4D5156]" dir="ltr">
              https://{address}
            </p>
            <p className="mt-0.5 text-[18px] leading-snug text-[#1A0DAB]">{shownTitle}</p>
            <p className="mt-1 line-clamp-2 text-[14px] text-[#4D5156]">{shownDesc}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
