import { cn } from '@/lib/cn';
import { ChevronNextIcon } from '@/components/icons';
import { SmartLink } from '@/components/ui/SmartLink';
import { StatusPill, type PillTone } from '@/components/ui/StatusPill';

export interface StoreCardProps {
  name: string;
  initials: string;
  tint: string;
  address: string;
  href: string;
  statusText: string;
  statusTone: PillTone;
  planName?: string;
  /** Shown instead of the plan name when the store has none. */
  pickPlanLabel?: string;
  lastOpenedLabel?: string;
  /** Runs when the card is followed (before navigation). */
  onOpen?: () => void;
}

/** One row of the store switcher. */
export function StoreCard({
  name,
  initials,
  tint,
  address,
  href,
  statusText,
  statusTone,
  planName,
  pickPlanLabel,
  lastOpenedLabel,
  onOpen,
}: StoreCardProps) {
  return (
    <SmartLink
      href={href}
      onClick={onOpen}
      className={cn(
        'group flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[14px] border border-line bg-white px-5 py-[18px] text-ink no-underline sm:flex-nowrap',
        'transition-[border-color,box-shadow] duration-150 hover:border-brand hover:shadow-[0_14px_30px_-18px_rgb(11_21_51/0.35)]',
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-12 flex-none place-items-center rounded-xl text-base font-semibold tracking-[0.02em] text-white"
        style={{ background: tint }}
      >
        {initials}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="flex flex-wrap items-center gap-2.5">
          <span className="text-lg font-semibold">{name}</span>
          {lastOpenedLabel && (
            <span className="rounded-md bg-mist px-2 py-0.5 text-[12.5px] text-muted">{lastOpenedLabel}</span>
          )}
        </span>
        <span dir="ltr" className="max-w-full self-start truncate text-sm text-muted">
          {address}
        </span>
      </span>
      <span className="order-3 flex w-full items-center justify-between gap-1.5 border-t border-mist pt-3 text-end sm:order-none sm:w-auto sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
        <StatusPill tone={statusTone} dot className="text-[13px] font-medium">
          {statusText}
        </StatusPill>
        {planName ? (
          <span className="text-[13.5px] text-muted">{planName}</span>
        ) : (
          pickPlanLabel && <span className="text-[13.5px] font-medium text-brand">{pickPlanLabel}</span>
        )}
      </span>
      <ChevronNextIcon size={18} className="hidden text-faint group-hover:text-brand sm:block" />
    </SmartLink>
  );
}
