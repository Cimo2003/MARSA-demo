'use client';
// The store as shoppers see it. The address says what to show: the home page, a product
// (?product=) or a landing page (?page=). Orders placed here land in the dashboard.
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { tr, type Lang } from '@/lib/i18n';
import { useCopy } from '@/lib/use-copy';
import { demo, deskStore } from '@/lib/demo-store';
import { shopCopy } from '@/content/desk/shop';
import { settingsCopy } from '@/content/desk/more';
import { STORE_LOOKS } from '@/components/landing/data/store-demo';
import { productById, totalOf } from '@/lib/desk/data';
import { desk, landingPagesOf, liveSiteOf, ordersOf, productsOf, sectionsOf, siteOf, useDesk } from '@/lib/desk/store';
import { SmartLink } from '@/components/ui/SmartLink';
import { StoreCanvas, type OrderForm } from '@/components/desk/editor/StoreCanvas';
import { IcCheck } from '@/components/desk/icons-extra';
import { btn, fill, money, useHydrated } from '@/components/desk/ui';

export function ShopScreen() {
  return useHydrated() ? <Shop /> : <div className="min-h-svh bg-white" />;
}

function Shop() {
  const { c, lang, demo: state } = useCopy(shopCopy);
  const params = useSearchParams();
  const s = useDesk();
  const slug = params.get('store');
  const store = deskStore(state);
  const [placed, setPlaced] = useState<{ id: string; name: string } | null>(null);

  // The link names a store: show that one.
  const other = !!slug && slug !== store.slug && state.stores.some((x) => x.slug === slug && x.status !== 'noplan');
  useEffect(() => {
    if (other) demo.openStore(slug!);
  }, [other, slug]);

  const live = liveSiteOf(s);
  const products = productsOf(s).filter((p) => p.status === 'active');
  const pageId = params.get('page');
  const productId = params.get('product');
  const landing = pageId ? landingPagesOf(s).find((p) => p.id === pageId && p.status === 'live') : undefined;
  const product = productId ? products.find((p) => p.id === productId) : undefined;
  const missing = (!!pageId && !landing) || (!!productId && !product);
  const open = !other && !missing && (!!landing || !!live);
  const here = landing?.id ?? product?.id ?? 'home';

  useEffect(() => {
    if (open) desk.visit(landing?.id);
    // Counted once per page opened, not on every change of the data.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, here]);
  const title = product ? `${product.name[lang]} · ${store.name}` : store.name;
  useEffect(() => {
    document.title = title;
  }, [title]);
  useEffect(() => {
    setPlaced(null);
    window.scrollTo(0, 0);
  }, [here]);

  if (other) return <div className="min-h-svh bg-white" />;

  const href = (to: { product?: string; lang?: Lang; here?: boolean }) => {
    const q = new URLSearchParams({ store: store.slug });
    if (to.here) {
      if (landing) q.set('page', landing.id);
      else if (product) q.set('product', product.id);
    } else if (to.product) q.set('product', to.product);
    return `/${to.lang ?? lang}/shop?${q}`;
  };

  if (!open) {
    const soon = !live && !missing;
    return <Message title={soon ? fill(c.soonT, { store: store.name }) : c.gone} text={soon ? c.soonP : undefined} href={soon ? '/editor' : href({})} action={soon ? c.soonA : c.toShop} />;
  }

  const site = live ?? siteOf(s);
  if (placed) return <Thanks {...placed} look={site.theme} storeName={store.name} back={href({})} />;

  const kind = landing ? 'landing' : product ? 'product' : 'home';
  const order = (o: OrderForm) => {
    const id = desk.placeOrder({ ...o, page: landing?.id });
    if (!id) return false;
    setPlaced({ id, name: o.name.trim() });
    window.scrollTo(0, 0);
    return true;
  };
  return (
    <div className="min-h-svh" style={{ background: STORE_LOOKS[site.theme]?.bg }}>
      <div className="mx-auto max-w-[1240px]">
        <StoreCanvas
          key={here}
          site={site}
          sections={sectionsOf(s, site, landing?.id ?? kind)}
          kind={kind}
          lang={lang}
          storeName={store.name}
          products={products}
          product={product?.id}
          shop={{ href, order }}
        />
      </div>
    </div>
  );
}

function Message({ title, text, href, action }: { title: string; text?: string; href: string; action: string }) {
  return (
    <main className="grid min-h-svh place-items-center bg-white px-6 text-center">
      <div>
        <h1 className="text-[clamp(1.5rem,1.2rem+1.4vw,2.2rem)] font-semibold tracking-[-0.02em]">{title}</h1>
        {text && <p className="mt-2 text-[16px] text-muted">{text}</p>}
        <SmartLink href={href} className={`${btn('ghost')} mt-6`}>
          {action}
        </SmartLink>
      </div>
    </main>
  );
}

/** After ordering: what was ordered, and the WhatsApp message the shopper answers. */
function Thanks({ id, name, look, storeName, back }: { id: string; name: string; look: number; storeName: string; back: string }) {
  const { c, lang } = useCopy(shopCopy);
  const s = useDesk();
  const o = ordersOf(s).find((x) => x.id === id);
  if (!o) return null;
  const theme = STORE_LOOKS[look] ?? STORE_LOOKS[0]!;
  const item = o.items[0]!;
  const total = money(totalOf(o), lang);
  const first = name.split(/\s+/)[0] ?? name;
  const message = fill(tr(settingsCopy.waText, lang).replace(/Atelier Lina|أتيليه لينا/, storeName), {
    name: first,
    order: id,
    items: `${item.qty} × ${productById(item.product).name[lang]}`,
    total,
  });
  const answer = o.status === 'cancelled' ? c.cancelled : o.status !== 'toConfirm' ? c.confirmed : null;
  return (
    <main className="min-h-svh px-5 py-[clamp(32px,8vh,96px)]" style={{ background: theme.bg, color: theme.ink }}>
      <div className="mx-auto max-w-[460px]">
        <p className="text-[19px] font-semibold">{storeName}</p>
        <h1 className="mt-8 text-[clamp(1.6rem,1.3rem+1.4vw,2.2rem)] leading-tight font-semibold tracking-[-0.02em]">{fill(c.thanksT, { name: first })}</h1>
        <p className="mt-2 text-[16.5px] leading-relaxed opacity-80">{fill(c.thanksP, { id, m: total })}</p>
        {o.wa === 'toCall' ? (
          <p className="mt-6 text-[16px]">{c.callNext}</p>
        ) : (
          <section className="mt-8">
            {!answer && <p className="text-[15px] font-medium">{c.waNext}</p>}
            <div className="mt-3 rounded-xl bg-[#EFE7DD] p-4 text-[#111B21]">
              <div className="rounded-lg rounded-ss-none bg-white p-3 text-[15px] leading-relaxed shadow-sm">
                {message}
                {!answer && (
                  <div className="mt-2.5 grid grid-cols-2 border-t border-line pt-1 text-[15px] font-medium text-[#1C7EC5]">
                    <button type="button" className="min-h-11 rounded-md hover:bg-paper" onClick={() => desk.answerWhatsApp(id, true)}>
                      {tr(settingsCopy.waConfirm, lang)}
                    </button>
                    <button type="button" className="min-h-11 rounded-md hover:bg-paper" onClick={() => desk.answerWhatsApp(id, false)}>
                      {tr(settingsCopy.waCancel, lang)}
                    </button>
                  </div>
                )}
              </div>
              <div aria-live="polite">
                {answer && (
                  <p className="ms-auto mt-2 flex w-fit items-center gap-2 rounded-lg rounded-se-none bg-[#D9FDD3] px-3 py-2 text-[15px] shadow-sm">
                    {o.status !== 'cancelled' && <IcCheck size={15} className="text-[#1F7A4D]" />}
                    {answer}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}
        <SmartLink href={back} className="mt-8 inline-block text-[15px] text-inherit underline underline-offset-4">
          {c.keep}
        </SmartLink>
      </div>
    </main>
  );
}
