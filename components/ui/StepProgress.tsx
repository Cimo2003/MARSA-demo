/** "Step 1 of 2 · Your store" with a segmented bar under it. */
export function StepProgress({
  label,
  name,
  step,
  total,
}: {
  label: string;
  name: string;
  step: number;
  total: number;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between text-[14.5px]">
        <span className="text-muted">{label}</span>
        <span className="font-medium">{name}</span>
      </div>
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-1 rounded-sm ${i < step ? 'bg-brand' : 'bg-track'}`} />
        ))}
      </div>
    </div>
  );
}
