import Image from 'next/image';
import { dirOf, formatMoney, type Lang } from '@/lib/i18n';
import { BagIcon, SearchIcon } from '@/components/icons';
import { BrowserFrame } from '@/components/ui/BrowserFrame';
import { STORE_UI, type StoreLook, type StoreTrade } from './data/store-demo';

/** A sample storefront that follows the trade, language and look picked next to it. */
export function StorePreview({ trade, look, lang }: { trade: StoreTrade; look: StoreLook; lang: Lang }) {
  const t = (o: Record<Lang, string>) => o[lang];
  return (
    <BrowserFrame
      className="border-chip shadow-[0_30px_70px_-40px_rgb(11_21_51/0.4)]"
      address={
        <span className="flex flex-1 justify-center">
          <span className="rounded-md bg-[#F1F3F9] px-3.5 py-1 text-[12.5px] text-muted">{trade.domain}</span>
        </span>
      }
    >
      <div
        dir={dirOf(lang)}
        lang={lang}
        className="leading-[1.45] transition-colors duration-300 ar:leading-[1.7]"
        style={{ background: look.bg, color: look.ink }}
      >
        <div
          className="px-3 py-[7px] text-center text-[12.5px]"
          style={{ background: look.announce, color: look.announceInk }}
        >
          {t(STORE_UI.announce)}
        </div>
        <div className="flex items-center justify-between gap-3 px-[clamp(14px,2vw,24px)] py-3.5">
          <span className="hidden gap-[18px] text-[13.5px] opacity-80 sm:flex">
            {STORE_UI.nav.map((n) => (
              <span key={n.en}>{t(n)}</span>
            ))}
          </span>
          <span className="text-[19px] font-semibold tracking-[0.02em]">{t(trade.name)}</span>
          <span aria-hidden="true" className="flex gap-3.5">
            <SearchIcon size={19} />
            <BagIcon size={19} />
          </span>
        </div>
        <div
          className="mx-[clamp(14px,2vw,24px)] flex min-h-[220px] items-stretch overflow-hidden rounded-xl"
          style={{ background: look.hero }}
        >
          <span className="flex flex-[1_1_58%] flex-col justify-center gap-2.5 p-[clamp(18px,2.6vw,34px)]">
            <span className="text-[12.5px] opacity-75">{t(trade.kicker)}</span>
            <span className="text-[clamp(20px,2.2vw,30px)] leading-[1.15] font-semibold">{t(trade.title)}</span>
            <span
              className="mt-1 self-start rounded-lg px-4 py-2 text-[13.5px] font-medium"
              style={{ background: look.button, color: look.buttonInk }}
            >
              {t(STORE_UI.shopNow)}
            </span>
          </span>
          <span className="relative min-h-[220px] flex-[0_0_42%]">
            <Image
              src={trade.hero}
              alt={t(trade.heroAlt)}
              fill
              sizes="(max-width: 960px) 40vw, 300px"
              className="object-cover"
              style={{ objectPosition: trade.heroPosition }}
            />
          </span>
        </div>
        <div className="px-[clamp(14px,2vw,24px)] pt-[22px] pb-[26px]">
          <div className="mb-3.5 flex items-baseline justify-between">
            <span className="text-base font-semibold">{t(STORE_UI.bestSellers)}</span>
            <span className="text-[12.5px] opacity-70">{t(STORE_UI.viewAll)}</span>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3">
            {trade.products.map((p, i) => (
              <div key={p.image} className="flex flex-col gap-2">
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-[10px]"
                  style={{ background: look.tiles[i] }}
                >
                  <Image
                    src={p.image}
                    alt={t(p.name)}
                    fill
                    sizes="(max-width: 600px) 45vw, 180px"
                    className="object-cover"
                    style={{ objectPosition: p.position }}
                  />
                </div>
                <span className="text-[13.5px]">{t(p.name)}</span>
                <span className="text-[13.5px] font-semibold">{formatMoney(p.price, lang)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
