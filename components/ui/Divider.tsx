/** A horizontal rule with a word in the middle ("or"). */
export function Divider({ label }: { label: string }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-3.5 py-0.5 text-sm text-muted">
      <span className="h-px flex-1 bg-line" />
      {label}
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
