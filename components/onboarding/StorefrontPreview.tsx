import { BagIcon, LockIcon, SearchIcon } from '@/components/icons';
import { BrowserFrame } from '@/components/ui/BrowserFrame';

interface StorefrontPreviewProps {
  storeName: string;
  slug: string;
  domain: string;
  copy: { codBar: string; nav1: string; nav2: string; welcome: string; shopNow: string; prodLater: string };
}

/** Live preview of the new, still empty store while the merchant types its name. */
export function StorefrontPreview({ storeName, slug, domain, copy }: StorefrontPreviewProps) {
  return (
    <BrowserFrame
      className="shadow-float"
      address={
        <span className="flex min-h-[30px] flex-1 items-center gap-2 overflow-hidden rounded-lg bg-mist px-3 text-[13.5px] whitespace-nowrap text-slate">
          <LockIcon size={12} className="text-muted" />
          <span>
            <b className="font-semibold text-ink">{slug}</b>
            {domain}
          </span>
        </span>
      }
    >
      <div className="bg-ink p-[9px] text-center text-[12.5px] text-white">{copy.codBar}</div>
      <div className="flex items-center justify-between gap-3 border-b border-mist px-5 py-[18px]">
        <span className="flex gap-4 text-[13px] text-muted">
          <span>{copy.nav1}</span>
          <span>{copy.nav2}</span>
        </span>
        <span className="max-w-[55%] truncate text-center text-xl font-semibold tracking-[-0.02em]">{storeName}</span>
        <span className="flex gap-3 text-ink" aria-hidden="true">
          <SearchIcon size={17} strokeWidth={1.7} />
          <BagIcon size={17} strokeWidth={1.7} />
        </span>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex h-[150px] flex-col justify-end gap-2 rounded-[10px] bg-linear-135 from-mist to-track p-[18px]">
          <span className="text-[22px] leading-[1.15] font-semibold tracking-[-0.02em] wrap-anywhere">
            {copy.welcome} {storeName}
          </span>
          <span className="self-start rounded-[7px] bg-ink px-3 py-[7px] text-[12.5px] text-white">{copy.shopNow}</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="aspect-[4/5] rounded-lg bg-[#F1F3F9]" />
          ))}
        </div>
        <span className="text-center text-[12.5px] text-faint">{copy.prodLater}</span>
      </div>
    </BrowserFrame>
  );
}
