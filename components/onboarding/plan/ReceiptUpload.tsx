import type { ChangeEvent } from 'react';
import { FileIcon, UploadIcon } from '@/components/icons';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import type { PlanCopy, Receipt } from './types';

const ACCEPT = 'image/*,application/pdf';
const FOCUS_RING = 'has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand';

const formatSize = (bytes: number) =>
  bytes > 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB';

/** Pick a screenshot of the transfer receipt, then show its thumbnail, name and size. */
export function ReceiptUpload({
  receipt,
  onFile,
  c,
}: {
  receipt: Receipt | null;
  onFile: (e: ChangeEvent<HTMLInputElement>) => void;
  c: PlanCopy;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14.5px] font-medium">{c.receipt}</span>
      {!receipt ? (
        <label
          className={cn(
            'flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border-[1.5px] border-dashed border-dash bg-paper px-5 py-[26px] text-center hover:border-brand hover:bg-brand-wash',
            FOCUS_RING,
          )}
        >
          <input type="file" accept={ACCEPT} onChange={onFile} className="sr-only" />
          <UploadIcon size={26} className="text-brand" />
          <span className="font-medium text-brand">{c.drop}</span>
          <span className="text-[13.5px] text-muted">{c.dropS}</span>
        </label>
      ) : (
        <div className="flex items-center gap-3.5 rounded-xl border border-success-edge bg-white px-3.5 py-3">
          {receipt.previewUrl ? (
            // A local object URL: next/image can't optimise it.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={receipt.previewUrl} alt="" className="size-[52px] flex-none rounded-lg object-cover" />
          ) : (
            <span className="grid size-[52px] flex-none place-items-center rounded-lg bg-mist text-brand">
              <FileIcon size={22} />
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col">
            <span dir="auto" className="truncate font-medium">
              {receipt.name}
            </span>
            <span className="text-[13.5px] text-muted">{formatSize(receipt.size)}</span>
          </span>
          <label
            className={cn(
              buttonStyles({ variant: 'ghost' }),
              'min-h-9 cursor-pointer rounded-lg px-3 text-sm',
              FOCUS_RING,
            )}
          >
            <input type="file" accept={ACCEPT} onChange={onFile} className="sr-only" />
            {c.change}
          </label>
        </div>
      )}
    </div>
  );
}
