import { cn } from '@/lib/cn';

/** Round initials badge for the signed-in person. */
export function Avatar({ initials, title, className }: { initials: string; title?: string; className?: string }) {
  return (
    <span
      title={title}
      className={cn(
        'grid size-9 place-items-center rounded-full bg-ink text-[13.5px] font-medium text-white',
        className,
      )}
    >
      {initials}
    </span>
  );
}
