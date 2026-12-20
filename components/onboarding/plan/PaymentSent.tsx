import { cn } from '@/lib/cn';
import { ROUTES } from '@/lib/site';
import { CheckIcon, ChevronNextIcon } from '@/components/icons';
import { Button, ButtonLink } from '@/components/ui/Button';
import { SuccessPanel, SuccessText } from '@/components/ui/SuccessPanel';
import type { PlanCopy } from './types';

type StepState = 'done' | 'current' | 'next';

function Step({ state, label, note }: { state: StepState; label: string; note?: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-mist py-3 last:border-b-0">
      <span
        className={cn(
          'grid size-6 flex-none place-items-center rounded-full',
          state === 'done' && 'bg-brand text-white',
          state === 'current' && 'border-2 border-brand',
          state === 'next' && 'border-2 border-edge',
        )}
      >
        {state === 'done' && <CheckIcon size={13} strokeWidth={3} />}
        {state === 'current' && <span className="size-2 animate-soft-pulse rounded-full bg-brand" />}
      </span>
      <span className={cn('flex-1', state === 'next' && 'text-muted')}>{label}</span>
      {note && <span className={cn('text-sm', state === 'done' ? 'text-success' : 'text-warning')}>{note}</span>}
    </div>
  );
}

/** After the receipt is sent: what happens next while the team checks the transfer. */
export function PaymentSent({ onSendAnother, c }: { onSendAnother: () => void; c: PlanCopy }) {
  return (
    <SuccessPanel
      headingLevel={1}
      title={c.h1Done}
      className="max-w-[480px] gap-5 [&>h1]:text-[clamp(30px,2.8vw,40px)]"
      actions={
        <>
          <ButtonLink href={ROUTES.stores}>
            {c.toDash}
            <ChevronNextIcon size={16} />
          </ButtonLink>
          <Button variant="ghost" className="px-5" onClick={onSendAnother}>
            {c.wrongFile}
          </Button>
        </>
      }
    >
      <SuccessText>{c.doneP}</SuccessText>
      <div className="flex flex-col">
        <Step state="done" label={c.stSent} note={c.done} />
        <Step state="current" label={c.stCheck} note={c.waiting} />
        <Step state="next" label={c.stOn} />
      </div>
    </SuccessPanel>
  );
}
