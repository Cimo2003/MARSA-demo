import type { PasswordScore } from '@/lib/validation';

const BAR_COLOR: Record<PasswordScore, string> = {
  0: 'bg-track',
  1: 'bg-[#E5484D]',
  2: 'bg-[#F5A524]',
  3: 'bg-brand',
};

/** Three bars that fill up as the password gets stronger, with a word next to them. */
export function PasswordStrength({ score, label }: { score: PasswordScore; label: string }) {
  return (
    <span className="flex items-center gap-2.5 text-[13.5px] font-normal text-muted">
      <span className="grid grid-cols-[repeat(3,28px)] gap-1" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-1 rounded-sm ${n <= score ? BAR_COLOR[score] : 'bg-track'}`} />
        ))}
      </span>
      {label}
    </span>
  );
}
